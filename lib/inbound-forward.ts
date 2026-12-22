import { Resend } from 'resend';
import PostalMime from 'postal-mime';

// Forwards mail received at Resend (support@filemayor.com) to a personal
// inbox. Unlike the SDK's passthrough forward, it keeps the original sender
// as Reply-To so hitting "Reply" answers the customer, not support@ itself.

let _client: Resend | null = null;
function client(): Resend {
  if (!_client) _client = new Resend(process.env.RESEND_API_KEY ?? '');
  return _client;
}

export const FORWARD_FROM_ADDRESS = process.env.FORWARD_FROM ?? 'support@filemayor.com';

export function forwardTargets(): string[] {
  return (process.env.FORWARD_TO ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    // Never forward back into our own domain: that would loop.
    .filter((s) => !/@filemayor\.com$/i.test(s));
}

export type ForwardResult = { id: string; ok: boolean; sentId?: string; error?: string };

/** Display name for the From line: "Jane Doe via FileMayor". */
function viaName(name: string | undefined, address: string): string {
  const who = (name || address).replace(/["<>\r\n]/g, '').slice(0, 80);
  return `${who} via FileMayor`;
}

export async function forwardReceivedEmail(emailId: string): Promise<ForwardResult> {
  const to = forwardTargets();
  if (to.length === 0) return { id: emailId, ok: false, error: 'FORWARD_TO is not set' };

  const { data: email, error } = await client().emails.receiving.get(emailId);
  if (error || !email) return { id: emailId, ok: false, error: error?.message ?? 'email not found' };
  if (!email.raw?.download_url) return { id: emailId, ok: false, error: 'raw content unavailable' };

  const rawRes = await fetch(email.raw.download_url, { cache: 'no-store' });
  if (!rawRes.ok) return { id: emailId, ok: false, error: `raw download ${rawRes.status}` };
  const parsed = await PostalMime.parse(await rawRes.text(), { attachmentEncoding: 'base64' });

  const sender = parsed.from?.address || email.from;
  const replyTo = (email.reply_to && email.reply_to.length ? email.reply_to : [sender]).filter(Boolean);

  const attachments = parsed.attachments.map((a) => ({
    filename: a.filename || 'attachment',
    content: String(a.content),
    content_type: a.mimeType,
    content_id: a.contentId ? a.contentId.replace(/^<|>$/g, '') : undefined,
  }));

  const subject = parsed.subject || email.subject || '(no subject)';
  const sent = await client().emails.send(
    {
      from: `${viaName(parsed.from?.name, sender)} <${FORWARD_FROM_ADDRESS}>`,
      to,
      replyTo,
      subject,
      text: parsed.text || (parsed.html ? undefined : '(empty message)'),
      html: parsed.html || undefined,
      attachments: attachments.length ? attachments : undefined,
      headers: { 'X-FileMayor-Forwarded-For': (email.to ?? []).join(', ') },
    } as Parameters<Resend['emails']['send']>[0],
    // Webhook retries and backlog re-runs must not deliver twice.
    { idempotencyKey: `fwd-${emailId}` },
  );
  if (sent.error) return { id: emailId, ok: false, error: sent.error.message };
  return { id: emailId, ok: true, sentId: sent.data?.id };
}

/** All received email IDs, oldest first. */
export async function listReceivedIds(max = 500): Promise<string[]> {
  const ids: string[] = [];
  let after: string | undefined;
  while (ids.length < max) {
    const { data, error } = await client().emails.receiving.list(after ? { limit: 100, after } : { limit: 100 });
    if (error || !data) throw new Error(error?.message ?? 'list failed');
    for (const e of data.data) ids.push(e.id);
    if (!data.has_more || data.data.length === 0) break;
    after = data.data[data.data.length - 1].id;
  }
  return ids.reverse();
}

export function verifyWebhook(payload: string, headers: Headers) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  if (!secret) throw new Error('RESEND_WEBHOOK_SECRET is not set');
  return client().webhooks.verify({
    payload,
    headers: {
      id: headers.get('svix-id') ?? '',
      timestamp: headers.get('svix-timestamp') ?? '',
      signature: headers.get('svix-signature') ?? '',
    },
    webhookSecret: secret,
  });
}
