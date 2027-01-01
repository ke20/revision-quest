import { describe, expect, it } from "vitest";
import { assistantApiUrl, claudeCodeCommand, claudeDesktopConfig } from "../../src/assistant";

const TOKEN = "rq_at_" + "a".repeat(43);

describe("assistant configuration", () => {
  it("builds the API address from the site origin", () => {
    expect(assistantApiUrl("https://revisionquest.fr")).toBe("https://revisionquest.fr/api");
    expect(assistantApiUrl("http://localhost:4173/")).toBe("http://localhost:4173/api");
  });

  it("writes the Claude Desktop block", () => {
    expect(JSON.parse(claudeDesktopConfig("https://revisionquest.fr/api", TOKEN))).toEqual({
      mcpServers: {
        "revision-quest": {
          command: "node",
          args: ["<chemin>/revision-quest/mcp/src/index.ts"],
          env: { RQ_API_URL: "https://revisionquest.fr/api", RQ_TOKEN: TOKEN },
        },
      },
    });
  });

  it("writes the Claude Code command", () => {
    expect(claudeCodeCommand("https://revisionquest.fr/api", TOKEN)).toBe(
      `claude mcp add revision-quest --env RQ_API_URL=https://revisionquest.fr/api --env RQ_TOKEN=${TOKEN} -- node "<chemin>/revision-quest/mcp/src/index.ts"`,
    );
  });
});
