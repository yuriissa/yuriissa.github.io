import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const pages = ["index.html", "projects-hub.html", "articles.html", "projects.html", "designs.html", "archive.html", "gallery.html"];
const contents = Object.fromEntries(pages.map((file) => [file, read(file)]));

assert.ok(contents["archive.html"].includes('id="archive-content"') && contents["archive.html"].includes("data-public-archive"));
assert.doesNotMatch(contents["archive.html"], /data-public-gallery|data-public-designs/);
assert.ok(contents["gallery.html"].includes('id="gallery-content"') && contents["gallery.html"].includes("data-public-gallery"));

assert.match(contents["projects-hub.html"], /Personal Projects[\s\S]*My Designs[\s\S]*Articles &amp; Insights/);
assert.match(contents["projects-hub.html"], /href="projects\.html">VIEW PROJECTS/);
assert.match(contents["projects-hub.html"], /href="designs\.html">VIEW DESIGNS/);
assert.match(contents["projects-hub.html"], /href="articles\.html">VIEW ARTICLES/);
assert.ok(contents["projects-hub.html"].includes('class="page-home-link" href="/#home">HOME'));
assert.ok(contents["projects-hub.html"].includes('id="project-categories"'));
for (const file of ["projects.html","designs.html","articles.html"]) {
  assert.ok(contents[file].includes('class="page-home-link" href="/#home">HOME'));
  assert.ok(contents[file].includes('href="/projects-hub.html#project-categories'));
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
assert.ok(contents["index.html"].includes('<a href="/projects-hub.html#project-categories">'));

for (const file of pages) {
  const page = contents[file];
  const navStart = page.indexOf('<nav class="nav"');
  const navEnd = page.indexOf('</nav>', navStart);
  const nav = navStart >= 0 && navEnd >= 0 ? page.slice(navStart, navEnd + 6) : "";
  const archiveHref = file === "index.html"
    ? 'href="https://yuriissa.github.io/archive.html#archive-content"'
    : 'href="/archive.html#archive-content"';
  const galleryHref = file === "index.html"
    ? 'href="https://yuriissa.github.io/gallery.html#gallery-content"'
    : 'href="/gallery.html#gallery-content"';
  for (const [href, label] of [
    ['href="/#home"', "Home"],
    ['href="/projects-hub.html#project-categories"', "Projects"],
    [galleryHref, "Gallery"],
    ['href="/visitors.html"', "Visitors"],
    ['href="/#contact"', "Contact"]
  ]) {
    assert.ok(nav.includes(href), file + " " + label + " must use the expected destination");
    assert.ok(nav.includes('class="nav-label">' + label + '</span>'), file + " must include " + label);
  }
}

const siteContent = read("content.js");
assert.match(siteContent, /navigationTargets: \["#home", "projects-hub\.html#project-categories", "https:\/\/yuriissa\.github\.io\/gallery\.html#gallery-content", "visitors\.html", "#contact"\]/, "central content must use Visitors in place of Archive while retaining Gallery");
assert.doesNotMatch(siteContent, /A personal world of ideas \.\.\.|Imagination Without Limits\./);
assert.match(siteContent, /description: "A personal world of ideas<br>Imagination Without Limits",/);
assert.match(contents["index.html"], /<p>A personal world of ideas<br>Imagination Without Limits<\/p>/);
assert.match(contents["index.html"], /Personal Projects[\s\S]*My Designs[\s\S]*Articles &amp; Insights/);
assert.match(contents["index.html"], /VIEW PROJECTS ↗[\s\S]*VIEW DESIGNS ↗[\s\S]*VIEW ARTICLES ↗/);

assert.doesNotMatch(contents["index.html"], /data-public-archive|data-public-gallery/);
assert.doesNotMatch(contents["index.html"], /id="archive"|id="gallery"/);

for (const file of pages) {
  assert.match(contents[file], /name="yuriissa-api-base"/, file + " must keep the public API base");
  const expectedGalleryLink = file === "index.html"
    ? 'href="https://yuriissa.github.io/gallery.html#gallery-content"'
    : 'href="/gallery.html#gallery-content"';
  assert.ok(contents[file].includes(expectedGalleryLink), file + " must link directly to the Gallery images");
  for (const [, target] of contents[file].matchAll(/href="([^"#?]+\.html)(?:[?#][^"]*)?"/g)) {
    if (target.startsWith("https://yuriissa.github.io/")) {
      const pathname = new URL(target).pathname.slice(1);
      assert.ok(existsSync(new URL("../" + pathname, import.meta.url)), file + " links to missing page " + target);
    } else {
      assert.ok(existsSync(new URL("../" + target, import.meta.url)), file + " links to missing page " + target);
    }
  }
}

const language = read("language.js");
assert.match(language, /path === "archive\.html"/);
assert.match(language, /path === "gallery\.html"/);
assert.match(language, /path === "visitors\.html"/);
assert.match(language, /visitors: \{/);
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

// Published projects may populate only the dedicated Personal Projects page, never the Projects category hub.
assert.ok(contents["projects.html"].includes('data-public-projects'), "Personal Projects page must expose its dedicated content host");
assert.ok(contents["projects-hub.html"].includes('id="project-categories"'), "Projects hub must preserve the three category cards");
assert.ok(!contents["projects-hub.html"].includes('data-public-projects'), "Projects hub must not be a published-projects content host");

// Homepage Archive and Gallery links must use explicit full URLs and a capturing navigation fallback.
assert.match(contents["index.html"], /href="\/archive\.html#archive-content"/, "Archive remains accessible from the homepage feature card");
assert.match(contents["index.html"], /href="https:\/\/yuriissa\.github\.io\/gallery\.html#gallery-content" data-force-page-navigation/);
assert.match(contents["index.html"], /href="\/visitors\.html" data-force-page-navigation/);
const visitorsPage = read("visitors.html");
assert.match(read("about.html"), /name="yuriissa-api-base"/, "About page must participate in first-party visitor counting");
assert.match(visitorsPage, /id="visitorChart"/);
assert.match(visitorsPage, /id="onlineValue"/);
assert.match(visitorsPage, /id="monthPrev"/);
assert.match(visitorsPage, /href="\/visitors.html"/);
assert.match(contents["index.html"], /addEventListener\('click',[\s\S]*?data-force-page-navigation[\s\S]*?window\.location\.assign\(link\.href\)/);


// Footer social links must include the user's Google Play profile on every page
// that already renders the shared social icon row.
for (const file of ["index.html","archive.html","article.html","articles.html","designs.html","gallery.html","projects-hub.html","projects.html"]) {
  const page = read(file);
  assert.match(page, /class="social-link social-google-play" href="https:\/\/my\.play\/Yuriissa"/, `${file} must link to the Google Play profile`);
}

// Homepage Gallery illustration must use continuous mountain silhouettes and a coherent lake foreground.
const galleryStart = contents["index.html"].indexOf('<a class="feature green" href="/gallery.html#gallery-content">');
const galleryEnd = contents["index.html"].indexOf("</a>", galleryStart);
const galleryCard = galleryStart >= 0 && galleryEnd >= 0 ? contents["index.html"].slice(galleryStart, galleryEnd) : "";
assert.ok(galleryCard, "Homepage Gallery card must remain present");
assert.match(galleryCard, /id="galleryFar"/, "Gallery scene must include the far mountain range");
assert.match(galleryCard, /id="galleryNear"/, "Gallery scene must include the foreground mountain range");
assert.match(galleryCard, /id="galleryWater"/, "Gallery scene must include a coherent lake foreground");
assert.match(galleryCard, /galleryReflection/, "Gallery lake must have a subtle reflection");
assert.doesNotMatch(galleryCard, /M28 70 L47 59 L64 70|M267 67 L284 56 L302 67/, "Remove detached triangular side marks from the Gallery scene");
assert.doesNotMatch(galleryCard, /galleryValley/, "Remove the unexplained colored patch from the old Gallery scene");

const visitorsMap = read("visitors-map.js");
assert.match(visitorsPage, /class="visitor-map-section"/);
assert.match(visitorsPage, /id="visitorWorldMap"/);
assert.match(visitorsPage, /id="visitorCountryList"/);
assert.match(visitorsMap, /@svg-maps\/world/);
assert.match(visitorsMap, /yuriissa:analytics-data/);
assert.match(visitorsMap, /data-country/);

const visitorCardStyles = read("style.css");
assert.match(visitorCardStyles, /\.visitor-stat-card\{[\s\S]*?--visitor-card-neon:linear-gradient\(125deg,#ff7b1c 0%,#6df116 100%\)/, "visitor cards must share the orange/green neon frame");
assert.match(visitorCardStyles, /\.visitor-stat-card:before\{[\s\S]*?background:linear-gradient\(125deg,#ff7b1c 0%,#6df116 100%\)/, "each visitor card border must use both neon colors");
assert.match(visitorCardStyles, /\.visitor-stat-icon\{[\s\S]*?linear-gradient\(125deg,#ff7b1c 0%,#6df116 100%\) border-box/, "visitor card icons must use the matching dual-color frame");
assert.doesNotMatch(visitorCardStyles, /\.visitor-stat-card:nth-child\([1-4]\)\{--visitor-card-neon:/, "visitor cards must not retain any alternating single-color frame definitions");


// On narrow phones, keep the four homepage illustration windows at the SVG viewBox ratio.
// This prevents preserveAspectRatio="xMidYMid slice" from cropping suns and shifting scene details.
assert.match(read("style.css"), /@media\(max-width:480px\)\{[\s\S]*?\.feature-grid \.feature\{height:auto;min-height:188px\}[\s\S]*?\.feature-grid \.feature-visual\{height:auto;aspect-ratio:320 \/ 88\}[\s\S]*?\.feature-grid \.feature-visual svg\{height:100%;width:100%\}/);
