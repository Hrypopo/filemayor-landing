import type { Metadata } from 'next';
import { Guide } from '@/components/Guide';

export const metadata: Metadata = {
  title: "File by written instructions",
  description: "A standard operating procedure (SOP) describes what belongs where. FileMayor uses an AI classifier to suggest moves. The commands below target the 4.3.3 release candidate.",
  alternates: { canonical: '/docs/sop' },
};

export default function Page() {
  return (
    <Guide
      label="Filing guide"
      title={String(metadata.title)}
      intro={String(metadata.description)}
      topics={[
        ["Write a short SOP", "Put the document outside the folder you want to sort. Specify relative destinations and what to leave alone. Save this example as rules.txt.", "Move PDF invoices to Finance/Invoices/.\nKeep the original filename.\nLeave ambiguous files in place."],
        ["Check the data flow", "Filing sends the extracted SOP text and file metadata to the configured classifier. Enabling --read-contents may also send document excerpts. Review your provider settings and permissions before using private records."],
        ["Preview the batch", "Check each proposed path, skipped file, warning and confidence score. The preview saves a plan ID. An interrupted classification can leave some files unclassified.", "filemayor file ./Inbox --sop ./rules.txt --json"],
        ["Approve selected items", "Use the plan ID from your review. The CLI applies preselected items by default. --all includes low-confidence moves. Preview again after editing the SOP or changing files.", "filemayor file ./Inbox --sop ./rules.txt --apply --plan PLAN_ID"],
        ["Verify the results", "Save the returned session ID. If a move fails, check the completed entries before retrying.", "filemayor undo --list\nfilemayor undo --session SESSION_ID --dry-run"],
      ]}
    />
  );
}
