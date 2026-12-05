import { SITE_URL } from "../urls.js";

const PRODUCT = "Formspark";
const SKILL_URL = `${SITE_URL}/skills/formspark/SKILL.md`;

export function agentPrompt(title, markdownUrl) {
  return [
    `Read the ${PRODUCT} docs page "${title}": ${markdownUrl}`,
    `The ${PRODUCT} agent skill is at ${SKILL_URL}.`,
    "Use them to make this change in my project, on the stack it already uses. Ask me for keys or IDs rather than inventing them.",
  ].join("\n");
}
