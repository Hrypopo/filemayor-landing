import type { Metadata } from 'next';
import { Guide } from '@/components/Guide';

export const metadata: Metadata = {
  title: "Before moving files",
  description: "Start with a backup and one test folder. Review source and destination paths, then check the result of each operation. These safeguards describe the 4.3.3 release candidate.",
  alternates: { canonical: '/docs/security' },
};

export default function Page() {
  return (
    <Guide
      label="Safety and recovery"
      title={String(metadata.title)}
      intro={String(metadata.description)}
      topics={[
        ["What a preview does", "PARA, AI and SOP previews can save metadata, paths and SOP snippets under your home directory. A preview leaves the files being organized in place. Older CLI versions have different dry-run behavior. Check the version before you start.", "filemayor --version"],
        ["Review scope", "A reviewed move plan belongs to one folder. The engine checks the selected root, source identity and resolved paths again before moving. A changed source or expired plan requires a fresh review. A batch can partially succeed. Avoid simultaneous edits, syncing or competing jobs."],
        ["Recovery journal", "The local journal records move intent before execution and completion afterward. An interrupted operation can be recovered when the destination matches the recorded original. Cross-volume copies, damaged journals, changes to a file or missing trash can prevent restoration.", "~/.filemayor-master-journal.ndjson"],
        ["Restore a session", "Check the session list and preview one ID first. A new file in the original location may cause the restored copy to receive a different name. Review errors and verify the restored files before removing backups.", "filemayor undo --list\nfilemayor undo --session SESSION_ID --dry-run\nfilemayor undo --session SESSION_ID"],
        ["Private data", "Protect the home directory and its backups. Plan records, journal paths and the local license file can contain sensitive information. Optional AI can send filenames, paths, instructions and enabled excerpts. The CLI has a separate usage ping.", "FILEMAYOR_AI=off\nFILEMAYOR_NO_TELEMETRY=1"],
        ["Connected clients", "MCP tools can change files with your operating system permissions. Configure the client to require approval for writes. Tool output can be sent to the client’s model provider. Use a limited account or a separate test environment for unfamiliar workflows."],
        ["Report problems", "Contact hloninchefu@gmail.com with your version, operating system and a reproduction using synthetic files. Remove credentials and private paths from logs."],
      ]}
    />
  );
}
