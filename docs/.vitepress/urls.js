const MARKDOWN_EXTENSION = /\.md$/;

export const SITE_URL = "https://documentation.formspark.io";

// The site path a page's source builds to. cleanUrls is off, so a page is
// served at its .html file and a directory index at the directory itself.
export function pagePath(relativePath) {
  if (relativePath === "index.md" || relativePath.endsWith("/index.md")) {
    return `/${relativePath.slice(0, -"index.md".length)}`;
  }
  return `/${relativePath.replace(MARKDOWN_EXTENSION, ".html")}`;
}

export const pageUrl = (relativePath) => SITE_URL + pagePath(relativePath);

// The site path a sidebar link points at, since sidebar links leave out the
// .html suffix that VitePress adds when it renders them.
export const linkPath = (link) => (link.endsWith("/") ? link : `${link}.html`);

// The site path of a page's Markdown copy: its source path, so a directory
// index is its index.md. Characters a URL path cannot hold as they are, such
// as braces, are percent-encoded.
export const markdownPath = (relativePath) => encodeURI(`/${relativePath}`);

export const markdownUrl = (relativePath) =>
  SITE_URL + markdownPath(relativePath);

export const ogImagePath = (relativePath) =>
  `/og/${relativePath.replace(MARKDOWN_EXTENSION, ".png")}`;
