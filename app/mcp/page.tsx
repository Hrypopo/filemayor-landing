import type { Metadata } from 'next';
import { Guide } from '@/components/Guide';

export const metadata: Metadata = {
  title: "Use FileMayor with an AI client",
  description: "The MCP server runs locally over standard input and output. It can read directories, move files and send items to trash. Keep write approvals enabled in your client.",
  alternates: { canonical: '/mcp' },
};

export default function Page() {
  return (
    <Guide
      label="Model Context Protocol"
      title={String(metadata.title)}
      intro={String(metadata.description)}
      topics={[
        ["Check the package", "Earlier npm builds can fail at startup. The following examples target 4.3.3 once published. Confirm the version is available and the audit returns JSON before configuring your client. The audit describes the server configuration. It does not test file recovery.", "npm view filemayor-mcp@4.3.3 version\nnpx -y filemayor-mcp@4.3.3 --audit"],
        ["Connect over stdio", "Use this entry in a compatible MCP client after the startup check succeeds. The CLI package also offers filemayor mcp. Start with a test folder.", "{\n  \"mcpServers\": {\n    \"filemayor\": {\n      \"command\": \"npx\",\n      \"args\": [\n        \"-y\",\n        \"filemayor-mcp@4.3.3\"\n      ]\n    }\n  }\n}"],
        ["Start read-only", "Ask for filemayor_scan or filemayor_explain. File paths and results are visible to the calling client and may reach its model provider. The separate filemayor_plan tool needs a configured provider key.", "Scan my test folder and list suggested moves. Wait for my approval."],
        ["Review writes", "Use filemayor_para to plan locally. For direct moves call filemayor_apply with an absolute path, moves containing src and dst, and dryRun set to true. Review the preview. Submit the returned planId only after approval. A direct write can run without a preview if the caller requests it."],
        ["Restore a batch", "Use filemayor_history and filemayor_rollback with the matching sessionId. The running server tracks its own sessions. For earlier sessions use the CLI journal under the same account.", "filemayor undo --list\nfilemayor undo --session SESSION_ID"],
      ]}
    />
  );
}
