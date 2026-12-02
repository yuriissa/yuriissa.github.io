/* Yuri Issa bilingual text layer — preserves the original layout. */
(function(){
  const path = location.pathname.split("/").pop() || "index.html";
  const page = path === "about.html" ? "about" : path === "article.html" ? "article" : path === "projects-hub.html" ? "projectsHub" : path === "projects.html" ? "projects" : path === "designs.html" ? "designs" : path === "articles.html" ? "articles" : path === "archive.html" ? "archive" : path === "gallery.html" ? "gallery" : path === "visitors.html" ? "visitors" : "index";
  const navArabic = ["الرئيسية","المشاريع","المعرض","الزوار","تواصل"];
  const translations = {
    about: {
      ".bio-head h1":{html:"Welcome to My World <span>YURI ISSA</span>"},
      ".bio-tagline":"Knowledge, Exploration, and a World Without Limits",
      "#bio-intro-title":"Who Am I?",
      ".bio-intro-card p:nth-child(1)":"Welcome to my personal website.",
      ".bio-intro-card p:nth-child(2)":"I am Ali Issa (YURI ISSA), based in Syria, with a passion for knowledge, exploration, and discovering new and different worlds.",
      ".bio-intro-card p:nth-child(3)":"Since childhood, I have loved reading, learning, and collecting cultural and scientific information. I have always been curious about discovering new things and exploring different ideas and experiences. To this day, the love of knowledge and exploration remains an essential part of my interests.",
      ".bio-intro-card p:nth-child(4)":"I enjoy discovering the world around me, whether through reading and learning, real-life experiences and adventures, or digital worlds. I believe every new experience can offer a different perspective on life and broaden the way we think.",
      "#bio-interests-title":"My Hobbies & Interests",
      ".bio-interest:nth-child(1) h3":"Culture & Knowledge",
      ".bio-interest:nth-child(1) p":"I love reading, learning, and discovering cultural and scientific information, as well as exploring ideas and experiences that enrich knowledge and open new horizons for thought. Research and learning bring me endless enjoyment; to me, knowledge is a continuous journey with no fixed limits.",
      ".bio-interest:nth-child(2) h3":"Adventure & Exploration",
      ".bio-interest:nth-child(2) p":"I enjoy swimming and diving, and I find a special pleasure in the sea and its world full of mysteries. There are always new worlds worth exploring and experiences that give us a sense of adventure and a deeper connection with nature.",
      ".bio-interest:nth-child(3) h3":"Technology & Digital Worlds",
      ".bio-interest:nth-child(3) p":"I am passionate about video games and interested in technology and the digital world. I enjoy discovering everything new in this field and see digital worlds as a vast space for creativity, experimentation, and exploring ever-evolving ideas and technologies.",
      ".bio-interest:nth-child(4) h3":"Cinema, TV Series & Anime",
      ".bio-interest:nth-child(4) p":"I enjoy watching international films and TV series, and I am interested in anime and the diverse stories, distinctive characters, and imaginative worlds it offers. I appreciate works with deep ideas, compelling events, and stories that leave a lasting impression.",
      "#bio-vision-title":"My Passion & Outlook on Life",
      ".bio-vision p:nth-child(1)":"I believe the world is full of things worth discovering, and that curiosity and a love of learning make life more exciting and enjoyable.",
      ".bio-vision p:nth-child(2)":"I love staying curious, learning continuously, and never stopping my journey of discovery. The world is far wider than the boundaries of what we know, and life becomes more exciting when we look at it through the eyes of a seeker and explorer.",
      ".bio-vision p:nth-child(3)":"I love technology and knowledge, and enjoy following ideas and experiences that broaden my horizons and introduce me to different worlds.",
      "#bio-name-title":"The Story Behind the Name",
      ".bio-identity .bio-copy p:nth-child(1)":"YURI ISSA is the nickname I chose as my personal identity on the internet. It holds a special meaning for me and is connected to memories and interests from my childhood.",
      ".bio-identity .bio-copy p:nth-child(2)":"This name has been with me for many years and has become a part of my digital identity, one I am proud of and use to express my personality and interests in the virtual world.",
      ".bio-closing h2":"Welcome to My World",
      ".bio-closing p:nth-of-type(1)":"I am happy to have you as part of this little world that carries my name and interests, bringing together a love of knowledge and culture with a spirit of adventure and a passion for technology and exploration.",
      ".bio-closing p:nth-of-type(2)":"Where knowledge meets imagination, culture meets adventure, and technology meets the joy of discovery.",
      ".bio-back":"BACK TO HOME"
    },
    index: {
      ".public-feed-section .kicker":"06 / أحدث المنشورات",
      "#latestPostsHeading":"أحدث المنشورات",
      ".latest-post-links a:nth-child(1)":"عرض المقالات",
      ".latest-post-links a:nth-child(2)":"عرض المشاريع",
      ".eyebrow":"مرحبًا بكم في موقع يوري عيسى",
      ".hero-copy p":"مساحة شخصية للأفكار والإبداع والتكنولوجيا والمشروعات.",
      ".hero-copy .glow-btn":"اكتشف المزيد",
      ".section-heading h2":"استكشف عالمي",
      ".section-heading .view-all":"عرض الكل",
      ".feature:nth-child(1) h3":"نبذة عني",
      ".feature:nth-child(1) p":"قصتي وخلفيتي.",
      ".feature:nth-child(2) h3":"المشاريع",
      ".feature:nth-child(2) p":"أعمالي وإبداعاتي.",
      ".feature:nth-child(3) h3":"الأرشيف",
      ".feature:nth-child(3) p":"صور وذكريات ولحظات بصرية.",
      ".feature:nth-child(4) h3":"المعرض",
      ".feature:nth-child(4) p":"الصور والمحتوى المرئي.",
      ".values .value:nth-child(1) > span:last-child":{html:"الأمان<br>والثقة"},
      ".values .value:nth-child(2) > span:last-child":{html:"الابتكار<br>والإبداع"},
      ".values .value:nth-child(3) > span:last-child":{html:"التكنولوجيا<br>والتقدم"},
      ".values .value:nth-child(4) > span:last-child":{html:"المعرفة<br>والمشاركة"},
      "#about .kicker":"نبذة عني",
      "#about h2":"لمحة عني",
      ".about-copy p":"الفضول هو ما يقود الطريق. هذه مساحتي الشخصية لأعرّف بنفسي، وأجمع ما أبدعه، وأشارك الأفكار والتجارب التي ترسم رحلتي.",
      ".about-copy .about-more":"اعرف المزيد ↗",
      ".feature:nth-child(1) .num":"من أنا؟",
      ".feature:nth-child(2) .num":"ما أبدعه",
      ".feature:nth-child(3) .num":"لحظات من الزمن",
      ".feature:nth-child(4) .num":"عالم بصري",
      "#projects .kicker":"المشاريع",
      "#projects h2":"المشاريع والإبداعات",
      "#projects > p":"مجموعة من المشاريع والأعمال الإبداعية.",
      "#projects .info-card:nth-child(1) h3":"مشاريعي الشخصية",
      "#projects .info-card:nth-child(1) p":"مجموعة من المشاريع الشخصية والأعمال الإبداعية.",
      "#projects .info-card:nth-child(1) a":"عرض المشاريع",
      "#projects .info-card:nth-child(2) h3":"تصميماتي",
      "#projects .info-card:nth-child(2) p":"إبداعات بصرية وتصميمات وأفكار فنية.",
      "#projects .info-card:nth-child(2) a":"عرض التصميمات",
      "#projects .info-card:nth-child(3) h3":"مقالات وأفكار",
      "#projects .info-card:nth-child(3) p":"أفكار ومعارف وموضوعات تستحق المشاركة.",
      "#projects .info-card:nth-child(3) a":"عرض المقالات",
      "#archive .kicker":"03 / الأرشيف",
      "#archive h2":"أرشيفي البصري",
      "#archive > p":"مجموعة من الصور والذكريات واللحظات البصرية التي تستحق الاحتفاظ بها.",
      "#archive .view-all":"عرض الأرشيف كاملًا",
      "#gallery .kicker":"04 / المعرض",
      "#gallery h2":"المعرض",
      "#gallery > p":"مجموعة من الصور واللحظات البصرية المختارة.",
      "#gallery .view-all":"عرض المعرض كاملًا",
      "#contact .kicker":"التواصل",
      "#contact h2":"لنتواصل",
      "#contact > p":"كل فكرة تبدأ من مكان ما. شكرًا لزيارتك موقع يوري عيسى.",
      ".contact-links .contact-link:nth-child(1)":"فيسبوك",
      ".contact-links .contact-link:nth-child(2)":"واتساب",
      ".contact-links .contact-link:nth-child(3)":"تيليغرام",
      ".contact-links .contact-link:nth-child(4)":"وي تشات"
    },
    visitors: {
      ".visitors-kicker":"YURI ISSA · إحصاءات الزوار",
      ".visitors-hero h1":{html:"إحصاءات <span>الزوار</span>"},
      ".visitors-intro":"نظرة مباشرة على حركة الزوار في عالمي الرقمي.",
      "#onlineLabelText":"الموجودون الآن",
      "#todayLabel":"زوار اليوم",
      "#monthLabel":"زوار هذا الشهر",
      "#viewsLabel":"مشاهدات هذا الشهر",
      "#monthlyTitle":"سجل الزيارات الشهري",
      "#emptyDaily":"لا توجد زيارات مسجلة لهذا الشهر بعد.",
      "#visitorsTableHeading":"اليوم",
      "#visitorsTableCount":"الزوار",
      "#visitorsTableViews":"المشاهدات",
      "#analyticsStatus":"جارٍ تحميل الإحصاءات الحقيقية…",
      "#previousMonth":"الشهر السابق",
      "#nextMonth":"الشهر التالي",
      "#visitorsFooter":"جميع الأرقام تُعرض بصورة إجمالية مع احترام خصوصية الزوار.",
      "#visitorMapKicker":"انتشار عالمي · إحصاءات البلدان",
      "#visitorMapTitle":"زوارنا حول العالم"
    },
    article: {
      ".nav a:nth-child(1) .nav-label":"الرئيسية",
      ".nav a:nth-child(2) .nav-label":"المشاريع",
      ".nav a:nth-child(3) .nav-label":"المقالات"
    },
    projectsHub: {
      ".page-intro .kicker":"02 / المشاريع",
      ".page-intro h1":"المشاريع والإبداعات",
      ".page-intro p":"استكشف مشاريعي الشخصية وتصميماتي ومقالاتي.",
      ".page-intro .page-home-link":"العودة إلى الرئيسية",
      ".project-hub-content .page-home-link":"الرئيسية",
      ".project-category-grid .info-card:nth-child(1) h3":"مشاريعي الشخصية",
      ".project-category-grid .info-card:nth-child(1) p":"مجموعة من المشاريع الشخصية والأعمال الإبداعية.",
      ".project-category-grid .info-card:nth-child(1) a":"عرض المشاريع",
      ".project-category-grid .info-card:nth-child(2) h3":"تصميماتي",
      ".project-category-grid .info-card:nth-child(2) p":"إبداعات بصرية وتصميمات وأفكار فنية.",
      ".project-category-grid .info-card:nth-child(2) a":"عرض التصميمات",
      ".project-category-grid .info-card:nth-child(3) h3":"مقالات وأفكار",
      ".project-category-grid .info-card:nth-child(3) p":"أفكار ومعارف وموضوعات تستحق المشاركة.",
      ".project-category-grid .info-card:nth-child(3) a":"عرض المقالات"
    },
    projects: {
      ".page-intro .kicker":"02 / المشاريع",
      ".page-intro .page-home-link":"العودة إلى الرئيسية",
      ".page-intro h1":"مشاريعي الشخصية",
      ".page-intro p":"مجموعة من المشاريع الرقمية والأدوات العملية والتجارب الإبداعية.",
      ".page-content .info-card h3":"WorkTime",
      ".page-content .info-card p":"مشروع لتسجيل ساعات العمل والساعات الإضافية، صُمم لتسهيل إدارة سجلات الوقت.",
      ".page-content .info-card a":"عرض المشروع",
      ".page-note":"ستُضاف المزيد من المشاريع والتجارب إلى هذه المجموعة بمرور الوقت."
    },
    designs: {
      ".page-intro .kicker":"03 / التصميمات",
      ".page-intro .page-home-link":"العودة إلى الرئيسية",
      ".page-intro h1":"تصميماتي",
      ".page-intro p":"إبداعات بصرية وتصميمات وشعارات وواجهات وأفكار فنية.",
      ".page-note":"يجري إعداد هذا القسم. ستظهر هنا التصميمات والأعمال المرئية عند إضافتها."
    },
    articles: {
      ".page-intro .kicker":"04 / المقالات",
      ".page-intro .page-home-link":"العودة إلى الرئيسية",
      ".page-intro h1":"مقالات وأفكار",
      ".page-intro p":"أفكار ومعارف واكتشافات مفيدة وموضوعات تستحق المشاركة.",
      ".page-note":"ستتوسع مجموعة القراءة تدريجيًا، مع عرض كل مقال في صفحة قراءة مستقلة."
    },
    archive: {
      ".page-intro .kicker":"03 / الأرشيف",
      ".page-intro h1":"أرشيفي البصري",
      ".page-intro p":"مجموعة من الصور والذكريات واللحظات البصرية التي تستحق الاحتفاظ بها.",
      ".page-content h2":"الأرشيف العام"
    },
    gallery: {
      ".page-intro .kicker":"04 / المعرض",
      ".page-intro h1":"معرض الصور",
      ".page-intro p":"مساحة لعرض الصور المختارة والأعمال المرئية المنشورة.",
      ".page-content h2":"المعرض العام",
      ".page-content .view-all":"استكشف التصميمات المنشورة"
    }
  };
  const map = translations[page] || {};
  const arabicTranslations = {
    about: {
      ".bio-kicker":"نبذة عني",
      ".bio-back":"العودة إلى الرئيسية"
    }
  };
  const original = new Map();
  const selectors = new Set([...Object.keys(map),...Object.keys(arabicTranslations[page] || {}),".nav-label",".lang-current",".hero h1",".hero h1 span",".site-footer > div:first-child"]);
  selectors.forEach(sel=>document.querySelectorAll(sel).forEach((el,i)=>original.set(el,el.innerHTML)));
  const setLeading=(el,value)=>{
    const node=[...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE);
    if(node) node.textContent=value+" ";
  };
  function apply(lang){
    original.forEach((html,el)=>{el.innerHTML=html;el.classList.remove("arabic-copy");el.removeAttribute("dir");});
    const arabic=lang==="ar";
    document.documentElement.lang=arabic?"ar":"en";
    /* Switch the whole site direction with the selected language. */
    document.documentElement.dir=arabic?"rtl":"ltr";
    document.documentElement.classList.toggle("lang-ar",arabic);
    document.querySelectorAll(".nav-label").forEach((el,i)=>{if(arabic)el.textContent=navArabic[i];});
    const current=document.querySelector(".lang-current");
    if(current)current.textContent=arabic?"AR":"EN";
    if(arabic && page!=="about"){
      Object.entries(map).forEach(([sel,value])=>{
        document.querySelectorAll(sel).forEach(el=>{
          if(value && typeof value==="object" && value.html!==undefined)el.innerHTML=value.html;
          else if(sel===".hero-copy .glow-btn" || sel===".section-heading .view-all" || sel.includes(".contact-link") || sel.includes(" a")) {
            const node=[...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE && n.textContent.trim());
            if(node)node.textContent=" "+value+" ";
            else el.textContent=value;
          } else el.textContent=value;
          if(!sel.includes(".glow-btn") && !sel.includes(".view-all") && !sel.includes(".contact-link"))el.classList.add("arabic-copy");
        });
      });
      if(page==="index"){
        const h=document.querySelector(".hero h1");
        if(h){setLeading(h,"مرحبًا، أنا");h.classList.add("arabic-copy");const name=h.querySelector("span");if(name)name.textContent="علي عيسى";}
      }
      const foot=document.querySelector(".site-footer > div:first-child");
      if(foot){
        const nodes=[...foot.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE);
        if(nodes.length)nodes[nodes.length-1].textContent=" © 2026 · جميع الحقوق محفوظة";
      }
    }
    if(arabic && page==="about"){
      Object.entries(arabicTranslations.about).forEach(([sel,value])=>{
        document.querySelectorAll(sel).forEach(el=>{el.textContent=value;});
      });
    }
    if(page==="about" && !arabic){
      Object.entries(map).forEach(([sel,value])=>{
        document.querySelectorAll(sel).forEach(el=>{
          if(value && typeof value==="object" && value.html!==undefined)el.innerHTML=value.html;
          else el.textContent=value;
        });
      });
    }
    document.querySelectorAll(".language-menu button").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.language===lang)));
    const toggle=document.querySelector(".lang");
    if(toggle)toggle.setAttribute("aria-expanded","false");
    const menu=document.querySelector(".language-menu");
    if(menu)menu.hidden=true;
    window.dispatchEvent(new CustomEvent("yuriissa:languagechange",{detail:{lang}}));
  }
  let saved="en";
  try{saved=localStorage.getItem("yuri-issa-language")||"en";}catch(e){}
  apply(saved==="ar"?"ar":"en");
  const toggle=document.querySelector(".lang");
  const menu=document.querySelector(".language-menu");
  if(toggle && menu){
    toggle.addEventListener("click",()=>{
      menu.hidden=!menu.hidden;
      toggle.setAttribute("aria-expanded",String(!menu.hidden));
    });
    menu.querySelectorAll("[data-language]").forEach(btn=>btn.addEventListener("click",()=>{
      const lang=btn.dataset.language;
      try{localStorage.setItem("yuri-issa-language",lang);}catch(e){}
      apply(lang);
    }));
    document.addEventListener("click",event=>{
      if(!event.target.closest(".lang-wrap")){
        menu.hidden=true;
        toggle.setAttribute("aria-expanded","false");
      }
    });
  }
})();

/* Privacy-conscious first-party visitor counter for the public site. */
(() => {
  const apiBase = document.querySelector('meta[name="yuriissa-api-base"]')?.content;
  if (!apiBase) return;
  let visitorId = "";
  try {
    visitorId = localStorage.getItem("yuriissa-visitor-id") || "";
    if (!/^[a-f0-9-]{16,64}$/i.test(visitorId)) {
      visitorId = crypto.randomUUID();
      localStorage.setItem("yuriissa-visitor-id", visitorId);
    }
  } catch (error) {
    try {
      visitorId = sessionStorage.getItem("yuriissa-visitor-id") || "";
      if (!/^[a-f0-9-]{16,64}$/i.test(visitorId)) {
        visitorId = crypto.randomUUID();
        sessionStorage.setItem("yuriissa-visitor-id", visitorId);
      }
    } catch (storageError) { return; }
  }
  const send = (event, keepalive = false) => {
    fetch(apiBase.replace(/\/$/, "") + "/api/public/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, event }),
      keepalive,
      credentials: "omit"
    }).catch(() => {}).finally(() => {
      if (event === "visit") window.dispatchEvent(new Event("yuriissa:tracking-ready"));
    });
  };
  send("visit");
  const heartbeat = window.setInterval(() => send("heartbeat"), 30000);
  window.addEventListener("pagehide", () => {
    window.clearInterval(heartbeat);
    send("heartbeat", true);
  }, { once: true });
})();
