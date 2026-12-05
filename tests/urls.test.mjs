import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  linkPath,
  markdownPath,
  markdownUrl,
  ogImagePath,
  pagePath,
} from "../docs/.vitepress/urls.js";

describe("pagePath", () => {
  it("serves a page at its .html file", () => {
    assert.equal(
      pagePath("setup/spam-protection.md"),
      "/setup/spam-protection.html",
    );
  });

  it("serves a directory index at the directory", () => {
    assert.equal(pagePath("index.md"), "/");
    assert.equal(pagePath("setup/index.md"), "/setup/");
  });

  it("keeps a page whose name ends in index as a page", () => {
    assert.equal(pagePath("setup/reindex.md"), "/setup/reindex.html");
  });
});

describe("linkPath", () => {
  it("adds the .html suffix VitePress renders", () => {
    assert.equal(
      linkPath("/setup/spam-protection"),
      "/setup/spam-protection.html",
    );
  });

  it("keeps a directory link as it is", () => {
    assert.equal(linkPath("/setup/"), "/setup/");
    assert.equal(linkPath("/"), "/");
  });
});

describe("markdownPath", () => {
  it("serves a copy at its source path", () => {
    assert.equal(
      markdownPath("setup/spam-protection.md"),
      "/setup/spam-protection.md",
    );
  });

  it("serves a directory index's copy at its index.md", () => {
    assert.equal(markdownPath("index.md"), "/index.md");
    assert.equal(markdownPath("setup/index.md"), "/setup/index.md");
  });

  it("percent-encodes characters a URL path cannot hold", () => {
    assert.equal(markdownPath("api/{id} form.md"), "/api/%7Bid%7D%20form.md");
  });
});

describe("markdownUrl", () => {
  it("addresses a copy at its source path", () => {
    assert.equal(
      markdownUrl("setup/index.md"),
      "https://documentation.formspark.io/setup/index.md",
    );
  });
});

describe("ogImagePath", () => {
  it("names the image after the page's source", () => {
    assert.equal(ogImagePath("index.md"), "/og/index.png");
    assert.equal(ogImagePath("api/errors.md"), "/og/api/errors.png");
  });
});
