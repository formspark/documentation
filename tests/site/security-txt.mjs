import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PUBLIC_DIR } from "../../docs/.vitepress/pages.js";
import { DIST } from "./built.js";

// RFC 9116: the build must ship the file VitePress copies from docs/public, so
// researchers reach a contact without guessing. Move Expires before it lapses.
describe("built security.txt", () => {
  const text = readFileSync(join(DIST, ".well-known", "security.txt"), "utf8");

  it("names a contact and the canonical URL", () => {
    assert.match(text, /^Contact: mailto:support@formspark\.io$/m);
    assert.match(
      text,
      /^Canonical: https:\/\/documentation\.formspark\.io\/\.well-known\/security\.txt$/m,
    );
  });

  it("has not expired", () => {
    const expires = text.match(/^Expires: (.+)$/m)?.[1];
    assert.ok(expires && Date.parse(expires) > Date.now(), expires);
  });

  it("declares the language used for reports", () => {
    assert.match(text, /^Preferred-Languages: en$/m);
  });

  it("ships the complete public contact file", () => {
    const source = readFileSync(
      join(PUBLIC_DIR, ".well-known", "security.txt"),
      "utf8",
    );
    assert.equal(text, source);
    assert.ok(text.endsWith("\n"));
  });
});
