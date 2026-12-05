import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { agentPrompt } from "../docs/.vitepress/theme/doc-actions.js";

describe("agentPrompt", () => {
  it("names the page, its Markdown copy and the skill", () => {
    assert.equal(
      agentPrompt(
        "Spam protection",
        "https://documentation.formspark.io/setup/spam-protection.md",
      ),
      [
        'Read the Formspark docs page "Spam protection": https://documentation.formspark.io/setup/spam-protection.md',
        "The Formspark agent skill is at https://documentation.formspark.io/skills/formspark/SKILL.md.",
        "Use them to make this change in my project, on the stack it already uses. Ask me for keys or IDs rather than inventing them.",
      ].join("\n"),
    );
  });
});
