import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const pages = ["index.html", "projects-hub.html", "articles.html", "projects.html", "designs.html", "archive.html", "gallery.html"];
const contents = Object.fromEntries(pages.map((file) => [file, read(file)]));

assert.match(contents["archive.html"], /data-public-archive/);
assert.doesNotMatch(contents["archive.html"], /data-public-gallery|data-public-designs/);
assert.match(contents["gallery.html"], /data-public-gallery/);

assert.match(contents["projects-hub.html"], /<h1>Projects &amp; creations<\/h1>/);
assert.match(contents["projects-hub.html"], /Personal Projects[\s\S]*My Designs[\s\S]*Articles &amp; Insights/);
assert.match(contents["projects-hub.html"], /href="projects\.html">VIEW PROJECTS/);
assert.match(contents["projects-hub.html"], /href="designs\.html">VIEW DESIGNS/);
assert.match(contents["projects-hub.html"], /href="articles\.html">VIEW ARTICLES/);
assert.match(contents["projects-hub.html"], /class="page-home-link" href="index\.html#home">HOME/);
assert.match(contents["projects-hub.html"], /<a class="active" href="projects-hub\.html">[\s\S]*<span class="nav-label">Projects<\/span>/);
for (const file of ["projects.html","designs.html","articles.html"]) {
  assert.match(contents[file], /class="page-home-link" href="index\.html#home">HOME/);
  assert.match(contents[file], /href="projects-hub\.html"/);
}

assert.doesNotMatch(contents["gallery.html"], /data-public-archive|data-public-designs/);
assert.match(contents["designs.html"], /data-public-designs/);
assert.doesNotMatch(contents["designs.html"], /data-public-gallery/);
assert.doesNotMatch(contents["index.html"], /data-public-feed="all"|id="latest-posts"|LATEST POSTS|Latest posts/);
assert.match(contents["index.html"], /id="projects"/);
assert.ok(contents["index.html"].includes('<div class="kicker">ABOUT</div>'));
assert.ok(contents["index.html"].includes('<div class="kicker">PROJECTS</div>'));
assert.ok(contents["index.html"].includes('<div class="kicker">CONTACT</div>'));
assert.ok(read("style.css").includes(".content-section .kicker::before"));
assert.match(contents["index.html"], /<a href="projects-hub\.html">[\s\S]*?<span class="nav-label">Projects<\/span>/);

for (const file of pages) {
  const nav = contents[file].match(/<nav class="nav"[^>]*>[\\s\\S]*?<\\/nav>/)?.[0] ?? "";
  assert.match(nav, /href="\\/#home"[\\s\\S]*?<span class="nav-label">Home<\\/span>/, file + " Home must open the homepage");
  assert.match(nav, /href="\\/projects-hub\\.html"[\\s\\S]*?<span class="nav-label">Projects<\\/span>/, file + " Projects must open the category hub");
  assert.match(nav, /href="\\/archive\\.html"[\\s\\S]*?<span class="nav-label">Archive<\\/span>/, file + " Archive must open its page");
  assert.match(nav, /href="\\/gallery\\.html"[\\s\\S]*?<span class="nav-label">Gallery<\\/span>/, file + " Gallery must open its page");
  assert.match(nav, /href="\\/#contact"[\\s\\S]*?<span class="nav-label">Contact<\\/span>/, file + " Contact must scroll to the homepage contact section");
}

const siteContent = read("content.js");
assert.doesNotMatch(siteContent, /A personal world of ideas \.\.\.|Imagination Without Limits\./);
assert.match(siteContent, /description: "A personal world of ideas<br>Imagination Without Limits",/);
assert.match(contents["index.html"], /<p>A personal world of ideas<br>Imagination Without Limits<\/p>/);
assert.match(contents["index.html"], /Personal Projects[\s\S]*My Designs[\s\S]*Articles &amp; Insights/);
assert.match(contents["index.html"], /VIEW PROJECTS ↗[\s\S]*VIEW DESIGNS ↗[\s\S]*VIEW ARTICLES ↗/);

assert.doesNotMatch(contents["index.html"], /data-public-archive|data-public-gallery/);
assert.doesNotMatch(contents["index.html"], /id="archive"|id="gallery"/);

for (const file of pages) {
  assert.match(contents[file], /name="yuriissa-api-base"/, file + " must keep the public API base");
  assert.match(contents[file], /href="archive\.html"/, file + " must link to the standalone Archive");
  assert.match(contents[file], /href="gallery\.html"/, file + " must link to the standalone Gallery");
  for (const [, target] of contents[file].matchAll(/href="([^"#?]+\.html)(?:[?#][^"]*)?"/g)) {
    assert.ok(existsSync(new URL("../" + target, import.meta.url)), file + " links to missing page " + target);
  }
}

const language = read("language.js");
assert.match(language, /path === "archive\.html"/);
assert.match(language, /path === "gallery\.html"/);
assert.match(language, /archive: \{/);
assert.match(language, /gallery: \{/);

const publicContent = read("public-content.js");
assert.match(publicContent, /async function loadArchive\(/);
assert.match(publicContent, /async function loadGallery\(/);
assert.match(publicContent, /get\("\/archive"\)/);
assert.match(publicContent, /get\("\/gallery"\)/);
assert.match(publicContent, /repeat\(5,minmax\(0,1fr\)\)/);
assert.match(publicContent, /public-image-viewer/);
assert.match(publicContent, /viewer\.showModal\(\)/);

console.log("Public page structure, navigation, translations, and collection bindings are valid.");
