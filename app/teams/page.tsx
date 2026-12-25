import type { Metadata } from 'next';
import { Guide } from '@/components/Guide';

export const metadata: Metadata = {
  title: "Agree on a filing workflow",
  description: "Use a test copy to review shared naming rules and handoffs before applying changes to a team directory.",
  alternates: { canonical: '/teams' },
};

export default function Page() {
  return (
    <Guide
      label="FileMayor for teams"
      title={String(metadata.title)}
      intro={String(metadata.description)}
      topics={[
        ["Start with inventory", "Collect a local file list and agree which folders are in scope. A JSON inventory can contain private names and paths. Restrict access to it.", "filemayor scan ./Inbox --json"],
        ["Choose a workflow", "Use deterministic PARA planning or share a written SOP. AI filing can send instructions, metadata and optional excerpts to a provider. Check your data handling requirements before enabling it."],
        ["Assign one operator", "Pause concurrent changes during a batch. Keep backups and record the operator, session ID and result in your existing change process. The undo journal lives on the operator’s machine and offers limited recovery."],
        ["Check access and licensing", "Use your existing access controls and audit system. For questions about licensing, batch limits or your workflow, contact hloninchefu@gmail.com."],
      ]}
    />
  );
}
