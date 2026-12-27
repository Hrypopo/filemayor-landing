import type { Metadata } from 'next';
import { Guide } from '@/components/Guide';

export const metadata: Metadata = {
  title: "FileMayor CLI reference",
  description: "Check your version first. The plan IDs and confirmation rules below apply to the 4.3.3 release candidate. On earlier versions, use a disposable copy and avoid write commands, even with --dry-run.",
  alternates: { canonical: '/docs/cli' },
};

export default function Page() {
  return (
    <Guide
      label="Command line"
      title={String(metadata.title)}
      intro={String(metadata.description)}
      topics={[
        ["Start with a copy", "Use Node.js 20.20.0 or newer. Substitute an existing folder for ./Inbox and replace PLAN_ID and SESSION_ID with the values you reviewed. The npm default may still be an earlier release.", "filemayor --version\nfilemayor --help\nfilemayor info --json"],
        ["Read a folder", "Scan lists files. Analyze reports storage and clutter. Explain runs local diagnostics. Duplicates checks file contents locally. JSON output is available for these commands.", "filemayor scan ./Inbox --json\nfilemayor analyze ./Inbox --json\nfilemayor explain ./Inbox --json\nfilemayor duplicates ./Inbox --json"],
        ["Plan locally", "PARA proposes Projects, Areas, Resources and Archives using file metadata. Both text and JSON previews save a plan for up to two hours. Use --archive-after with a positive month count.", "filemayor para ./Inbox --archive-after 12 --json"],
        ["Ask AI", "Cure sends a prompt and sampled folder metadata to your configured provider or the hosted service. Review coverage before assuming every file was considered. Add --para for AI-assisted PARA.", "filemayor cure ./Inbox --prompt \"Group invoices by year\" --json"],
        ["Review and apply", "Check the full paths. Use the ID from the matching preview. Applying consumes the approval. Large or sensitive batches may require --yes. Changed sources can fail individually. Check the session and results.", "filemayor apply --plan PLAN_ID --dry-run\nfilemayor apply --plan PLAN_ID --json"],
        ["File by SOP", "The classifier reads your SOP. --read-contents optionally includes excerpts. Reuse the same folder, SOP and plan ID to apply the preselected items. Adding --all here includes low-confidence suggestions.", "filemayor file ./Inbox --sop ./rules.txt --json\nfilemayor file ./Inbox --sop ./rules.txt --apply --plan PLAN_ID"],
        ["Organize, clean and dedupe", "These commands preview by default in 4.3.3. Adding --yes runs a fresh scan and changes files. --dry-run takes priority. Clean and dedupe move items to FileMayor trash, which can still occupy disk space.", "filemayor organize ./Inbox --dry-run\nfilemayor clean ./Inbox --dry-run\nfilemayor dedupe ./Inbox --dry-run"],
        ["Undo one session", "The default undo targets the latest eligible session across folders. Prefer an explicit ID. The global --all option with --yes attempts every eligible session, including other workspaces. Check conflicts and missing files.", "filemayor undo --list --json\nfilemayor undo --session SESSION_ID --dry-run\nfilemayor undo --session SESSION_ID"],
        ["Configuration and watch", "Init writes configuration in the current directory. Adding --para also creates the four folders. Watch stays active until stopped. Test automation on a copy first. License status reports the local tier.", "filemayor init --para\nfilemayor watch ./Inbox\nfilemayor license status"],
        ["MCP and scripting", "The MCP command starts a stdio server. Use --audit to print its configuration and exit. For data commands capture stdout separately from stderr. Exit 0 means the command completed, 1 indicates an error or partial work, 2 covers usage errors and 3 covers blocked requests. Inspect counts and warnings too.", "filemayor mcp --audit"],
      ]}
    />
  );
}
