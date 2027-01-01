import { describe, expect, it } from "vitest";
import { assistantApiUrl, authorizationHeader, claudeCodeCommand, claudeDesktopConfig, isLocalHost, mcpServerUrl } from "../../src/assistant";

const TOKEN = "rq_at_" + "a".repeat(43);

describe("assistant configuration", () => {
  it("gives the online server address and the header that carries the token", () => {
    expect(mcpServerUrl("https://app.revisionquest.fr")).toBe("https://app.revisionquest.fr/mcp");
    expect(mcpServerUrl("http://localhost:4173/")).toBe("http://localhost:4173/mcp");
    expect(authorizationHeader(TOKEN)).toBe("Bearer " + TOKEN);
  });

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

  it("accepts the local certificate only on a development host", () => {
    expect(isLocalHost("revision-quest.localhost")).toBe(true);
    expect(isLocalHost("127.0.0.1")).toBe(false);
    expect(isLocalHost("revisionquest.fr")).toBe(false);
    expect(isLocalHost("localhost.example.org")).toBe(false);
    const url = "https://revision-quest.localhost/api";
    expect(JSON.parse(claudeDesktopConfig(url, TOKEN, true)).mcpServers["revision-quest"].env).toEqual({ RQ_API_URL: url, RQ_TOKEN: TOKEN, NODE_TLS_REJECT_UNAUTHORIZED: "0" });
    expect(claudeCodeCommand(url, TOKEN, true)).toBe(
      `claude mcp add revision-quest --env RQ_API_URL=${url} --env RQ_TOKEN=${TOKEN} --env NODE_TLS_REJECT_UNAUTHORIZED=0 -- node "<chemin>/revision-quest/mcp/src/index.ts"`,
    );
    expect(claudeDesktopConfig(url, TOKEN)).not.toContain("NODE_TLS_REJECT_UNAUTHORIZED");
  });
});
