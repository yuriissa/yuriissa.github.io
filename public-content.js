/* YURI ISSA public content integration.
   Reads only published posts and explicitly public gallery images from the admin Worker.
   No admin credentials or write operations are used on the public website. */
(() => {
  "use strict";

  const API_BASE = (document.querySelector('meta[name="yuriissa-api-base"]')?.content || "").trim().replace(/\/$/, "");
  const API = API_BASE ? API_BASE + "/api/public" : "";
  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = String(value);
    return node;
  };
  const safeImage = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "ik.imagekit.io" ? url.href : "";
    } catch (_) { return ""; }
  };
  const dateLabel = (value) => {
    const date = new Date(Number(value) * 1000);
    return Number.isFinite(date.getTime()) ? date.toLocaleDateString(document.documentElement.lang === "ar" ? "ar" : "en") : "";
  };
  const get = async (path) => {
    if (!API) throw new Error("Public API base URL is not configured");
    const response = await fetch(API + path, { method: "GET", headers: { Accept: "application/json" }, mode: "cors", credentials: "omit" });
    if (!response.ok) throw new Error("Public content unavailable");
    return response.json();
  };

  function postCard(post) {
    const card = make("article", "info-card");
    const title = make("h3", "", post.title || (post.type === "article" ? "Article" : post.type === "design" ? "Design" : "Project"));
    const summary = make("p", "", post.summary || "");
    card.append(title, summary);
    if (post.image_url) {
      const src = safeImage(post.image_url);
      if (src) {
        const image = make("img", "public-content-image");
        image.src = src;
        image.alt = post.image_alt || post.title || "";
        image.loading = "lazy";
        image.decoding = "async";
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", (image.alt || "Open image") + " — open full size");
        card.append(image);
      }
    }
    const meta = make("p", "public-content-meta", dateLabel(post.published_at));
    card.append(meta);
    const link = make("a", "view-all", document.documentElement.lang === "ar" ? "اقرأ المزيد" : "READ MORE");
    link.href = "article.html?id=" + encodeURIComponent(post.id);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Read " + (post.title || "published post"));
    card.append(link);
    return card;
  }

  let homeFeedRequest = 0;
  async function loadHomeFeed() {
    const host = document.querySelector('[data-public-feed="all"]');
    if (!host) return;
    const request = ++homeFeedRequest;
    const isArabic = document.documentElement.lang === "ar";
    try {
      const data = await get("/posts");
      if (request !== homeFeedRequest) return;
      const posts = (data.posts || []).filter(post =>
        post && typeof post === "object" &&
        typeof post.id === "string" && /^[A-Za-z0-9-]{16,64}$/.test(post.id) &&
        (post.type === "article" || post.type === "project" || post.type === "design")
      );
      const limit = Math.max(1, Math.min(12, Number(host.dataset.limit) || 6));
      if (!posts.length) {
        host.replaceChildren(make("p", "page-note", isArabic ? "لا توجد منشورات منشورة حتى الآن." : "No published posts are available yet."));
        return;
      }
      const grid = make("div", "cards public-post-grid");
      posts.slice(0, limit).forEach(post => grid.append(postCard(post)));
      host.replaceChildren(grid);
    } catch (_) {
      if (request !== homeFeedRequest) return;
      host.replaceChildren(make("p", "page-note", isArabic ? "تعذّر تحميل المحتوى حاليًا. يرجى المحاولة لاحقًا." : "Published content could not be loaded right now. Please try again later."));
    }
  }

  async function loadProjects() {
    const host = document.querySelector("#projects .cards");
    if (!host) return;
    try {
      const data = await get("/posts");
      const projects = (data.posts || []).filter(post => post.type === "project");
      if (!projects.length) return;
      // Preserve the site's existing hand-authored project cards and add
      // published admin projects without duplicating matching titles.
      const existingTitles = new Set(
        [...host.querySelectorAll(".info-card h3")]
          .map(node => node.textContent.trim().toLocaleLowerCase())
      );
      const additions = projects.filter(post =>
        !existingTitles.has(String(post.title || "").trim().toLocaleLowerCase())
      );
      host.append(...additions.map(postCard));
    } catch (_) { /* Keep the existing static site content as a graceful fallback. */ }
  }

  async function loadArticles() {
    const articles = document.querySelector("#published-articles");
    if (!articles) return;
    try {
      const data = await get("/posts");
      const posts = (data.posts || []).filter(post => post.type === "article");
      const host = articles.querySelector(".cards");
      if (host && posts.length) host.replaceChildren(...posts.map(postCard));
      if (posts.length) articles.hidden = false;
    } catch (_) { /* Optional content must not break the main site. */ }
  }

  async function loadArticlesPage() {
    const host = document.querySelector("[data-public-articles]");
    if (!host) return;
    const isArabic = document.documentElement.lang === "ar";
    try {
      const data = await get("/posts");
      const articles = (data.posts || []).filter(post =>
        post && typeof post === "object" &&
        typeof post.id === "string" && /^[A-Za-z0-9-]{16,64}$/.test(post.id) &&
        post.type === "article"
      );
      if (!articles.length) {
        host.replaceChildren(make("p", "page-note", isArabic ? "لا توجد مقالات منشورة حتى الآن." : "No published articles are available yet."));
        return;
      }
      host.replaceChildren(...articles.map(postCard));
    } catch (_) {
      host.replaceChildren(make("p", "page-note", isArabic ? "تعذّر تحميل المقالات حاليًا. يرجى المحاولة لاحقًا." : "Published articles could not be loaded right now. Please try again later."));
    }
  }

  async function loadProjectPage() {
    const host = document.querySelector(".page-content .cards");
    if (!host) return;
    try {
      const data = await get("/posts");
      const projects = (data.posts || []).filter(post => post.type === "project");
      if (!projects.length) return;
      host.replaceChildren(...projects.map(postCard));
      const note = document.querySelector(".page-content .page-note");
      if (note) note.textContent = "Projects published through the YURI ISSA administration panel.";
    } catch (_) { /* Leave the existing page intact when the API is unavailable. */ }
  }

  async function loadDesignsPage() {
    const host = document.querySelector("[data-public-designs]");
    if (!host) return;
    const isArabic = document.documentElement.lang === "ar";
    try {
      const data = await get("/posts");
      const designs = (data.posts || []).filter(post =>
        post && typeof post === "object" &&
        typeof post.id === "string" && /^[A-Za-z0-9-]{16,64}$/.test(post.id) &&
        post.type === "design"
      );
      if (!designs.length) {
        host.replaceChildren(make("p", "page-note", isArabic ? "لا توجد تصاميم منشورة حتى الآن." : "No published designs are available yet."));
        return;
      }
      host.replaceChildren(...designs.map(postCard));
    } catch (_) {
      host.replaceChildren(make("p", "page-note", isArabic ? "تعذّر تحميل التصاميم حاليًا. يرجى المحاولة لاحقًا." : "Published designs could not be loaded right now. Please try again later."));
    }
  }

  async function loadGallery() {
    const section = document.querySelector("#gallery");
    const pageHost = document.querySelector("[data-public-gallery]");
    if (!section && !pageHost) return;
    try {
      const data = await get("/gallery");
      const images = (data.images || []).filter(item => item && typeof item === "object");
      if (pageHost) {
        if (!images.length) {
          pageHost.replaceChildren(make("p", "page-note", document.documentElement.lang === "ar" ? "لا توجد صور منشورة في المعرض حتى الآن." : "No public gallery images are available yet."));
        } else {
          const pageGrid = make("div", "public-gallery-grid");
          for (const item of images) {
            const src = safeImage(item.image_url);
            if (!src) continue;
            const figure = make("figure", "public-gallery-item");
            const image = make("img");
            image.src = src;
            image.alt = item.alt_text || item.filename || "";
            image.loading = "lazy";
            image.decoding = "async";
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", (image.alt || "Open image") + " — open full size");
            figure.append(image);
            if (item.alt_text) figure.append(make("figcaption", "", item.alt_text));
            pageGrid.append(figure);
          }
          pageHost.replaceChildren(pageGrid);
        }
      }
      if (!section || !images.length) return;
      let grid = section.querySelector(".public-gallery-grid");
      if (!grid) {
        grid = make("div", "public-gallery-grid");
        section.append(grid);
      }
      grid.replaceChildren();
      for (const item of images) {
        const src = safeImage(item.image_url);
        if (!src) continue;
        const figure = make("figure", "public-gallery-item");
        const image = make("img");
        image.src = src;
        image.alt = item.alt_text || item.filename || "";
        image.loading = "lazy";
        image.decoding = "async";
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", (image.alt || "Open image") + " — open full size");
        figure.append(image);
        if (item.alt_text) figure.append(make("figcaption", "", item.alt_text));
        grid.append(figure);
      }
    } catch (_) {
      if (pageHost) pageHost.replaceChildren(make("p", "page-note", document.documentElement.lang === "ar" ? "تعذّر تحميل المعرض حاليًا. يرجى المحاولة لاحقًا." : "The public gallery could not be loaded right now. Please try again later."));
    }
  }


  async function loadArchive() {
    const host = document.querySelector("[data-public-archive]");
    if (!host) return;
    const isArabic = document.documentElement.lang === "ar";
    try {
      const data = await get("/archive");
      const images = (data.images || []).filter(item => item && typeof item === "object");
      if (!images.length) {
        host.replaceChildren(make("p", "page-note", isArabic ? "لا توجد صور منشورة في الأرشيف حتى الآن." : "No public archive images are available yet."));
        return;
      }
      const grid = make("div", "public-gallery-grid");
      for (const item of images) {
        const src = safeImage(item.image_url);
        if (!src) continue;
        const figure = make("figure", "public-gallery-item");
        const image = make("img");
        image.src = src;
        image.alt = item.alt_text || item.filename || "";
        image.loading = "lazy";
        image.decoding = "async";
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", (image.alt || "Open image") + " — open full size");
        figure.append(image);
        if (item.alt_text) figure.append(make("figcaption", "", item.alt_text));
        grid.append(figure);
      }
      if (!grid.children.length) {
        host.replaceChildren(make("p", "page-note", isArabic ? "لا توجد صور صالحة للعرض في الأرشيف." : "No displayable archive images are available yet."));
      } else {
        host.replaceChildren(grid);
      }
    } catch (_) {
      host.replaceChildren(make("p", "page-note", isArabic ? "تعذّر تحميل الأرشيف حاليًا. يرجى المحاولة لاحقًا." : "The public archive could not be loaded right now. Please try again later."));
    }
  }

  async function loadArticlePage() {
    const id = new URLSearchParams(location.search).get("id");
    const host = document.querySelector("[data-public-article]");
    if (!host || !id || !/^[A-Za-z0-9-]{16,64}$/.test(id)) return;
    try {
      const data = await get("/posts/" + encodeURIComponent(id));
      const post = data.post;
      if (!post) throw new Error("Unavailable");
      document.title = (post.title || "YURI ISSA") + " — YURI ISSA";
      host.replaceChildren(make("div", "kicker", post.type === "article" ? "PUBLISHED ARTICLE" : post.type === "design" ? "PUBLISHED DESIGN" : "PUBLISHED PROJECT"));
      host.append(make("h1", "", post.title || ""));
      if (post.image_url) {
        const src = safeImage(post.image_url);
        if (src) {
          const image = make("img", "public-content-image");
          image.src = src;
          image.alt = post.image_alt || post.title || "";
          host.append(image);
        }
      }
      host.append(make("p", "public-content-meta", dateLabel(post.published_at)));
      host.append(make("div", "public-article-body", post.body || post.summary || ""));
    } catch (_) {
      host.replaceChildren(make("p", "", "This published item is unavailable."));
    }
  }

  function addStyles() {
    if (document.getElementById("public-content-styles")) return;
    const style = make("style");
    style.id = "public-content-styles";
    style.textContent = ".public-content-image{display:block;width:100%;max-height:230px;object-fit:cover;border-radius:10px;margin-top:14px;cursor:zoom-in}.public-thumb-image{aspect-ratio:4/3;max-height:none;object-fit:cover}.public-content-meta{font-size:12px;opacity:.7;margin-top:12px}.public-article-body{white-space:pre-wrap;line-height:1.9;margin-top:24px;overflow-wrap:anywhere}.public-gallery-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:24px}.public-gallery-item{margin:0;min-width:0}.public-gallery-item img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;cursor:zoom-in}.public-gallery-item figcaption{font-size:12px;opacity:.75;margin-top:7px}.public-post-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.public-post-grid .info-card{padding:14px}.public-post-grid .info-card h3{font-size:14px;overflow-wrap:anywhere}.public-post-grid .info-card p{font-size:12px}.public-image-viewer{width:min(94vw,1200px);max-width:94vw;max-height:94vh;padding:14px;border:1px solid #394654;border-radius:14px;background:#05090e;color:#fff}.public-image-viewer::backdrop{background:rgba(0,0,0,.9)}.public-image-viewer img{display:block;max-width:100%;max-height:82vh;width:auto;height:auto;margin:auto;object-fit:contain}.public-image-viewer figcaption{color:#dce2ea;text-align:center;font-size:13px;margin-top:10px}.public-image-viewer button{display:block;margin:0 0 12px auto;border:1px solid #55616e;border-radius:8px;padding:7px 14px;background:#111b25;color:#fff;cursor:pointer}@media(max-width:1100px){.public-gallery-grid,.public-post-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:760px){.public-gallery-grid,.public-post-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.public-post-grid .info-card{padding:11px}}@media(max-width:480px){.public-gallery-grid,.public-post-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}";
    const viewer = make("dialog", "public-image-viewer");
    const close = make("button", "", document.documentElement.lang === "ar" ? "إغلاق" : "CLOSE");
    close.type = "button";
    close.setAttribute("aria-label", document.documentElement.lang === "ar" ? "إغلاق الصورة" : "Close image");
    const fullImage = make("img");
    const caption = make("figcaption");
    viewer.append(close, fullImage, caption);
    document.body.append(viewer);
    close.addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
    const openImage = image => {
      fullImage.src = image.currentSrc || image.src;
      fullImage.alt = image.alt || "";
      caption.textContent = image.alt || "";
      if (typeof viewer.showModal === "function") viewer.showModal();
      else window.open(fullImage.src, "_blank", "noopener");
    };
    document.addEventListener("click", event => {
      const image = event.target.closest(".public-content-image, .public-gallery-item img");
      if (image) openImage(image);
    });
    document.addEventListener("keydown", event => {
      const image = event.target.closest && event.target.closest(".public-content-image, .public-gallery-item img");
      if (image && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openImage(image);
      }
    });

    document.head.append(style);
  }

  addStyles();
  loadHomeFeed();
  const homeLanguageObserver = new MutationObserver(() => { loadHomeFeed(); loadArticlesPage(); });
  homeLanguageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  loadProjects();
  loadArticles();
  loadProjectPage();
  loadArticlesPage();
  loadDesignsPage();
  loadGallery();
  loadArchive();
  loadArticlePage();
})();
