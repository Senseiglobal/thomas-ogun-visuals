/* ==========================================================================
   Thomas Ogun Visual - Main JavaScript
   Handles navigation, sticky header state, reveal animations and filters.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const nav = document.querySelector(".nav");
  const themeStorageKey = "thomasOgunVisualsTheme";

  const ensureBrandMarks = () => {
    document.querySelectorAll("a.brand").forEach(brand => {
      if (brand.querySelector(".brand-mark")) return;

      const mark = document.createElement("span");
      mark.className = "brand-mark";
      mark.setAttribute("aria-hidden", "true");
      brand.prepend(mark);
    });
  };

  const initSiteLoader = () => {
    try {
      if (sessionStorage.getItem("tov-loader-shown")) return;

      const loader = document.createElement("div");
      loader.className = "site-loader";
      loader.setAttribute("aria-hidden", "true");
      loader.innerHTML = '<span class="site-loader__mark"></span>';
      document.body.prepend(loader);
      sessionStorage.setItem("tov-loader-shown", "1");

      let dismissed = false;
      const dismiss = () => {
        if (dismissed) return;
        dismissed = true;
        loader.classList.add("is-hidden");
        window.setTimeout(() => loader.remove(), 260);
      };

      if (document.readyState === "complete") {
        window.setTimeout(dismiss, 420);
      } else {
        window.addEventListener("load", () => window.setTimeout(dismiss, 420), { once: true });
      }

      window.setTimeout(dismiss, 1800);
    } catch (error) {
      // The loader must never prevent access to the site.
    }
  };

  const configureNewsletterForms = () => {
    document.querySelectorAll("form.newsletter").forEach(form => {
      form.action = "https://buttondown.com/api/emails/embed-subscribe/thomasogunvisuals";
      form.method = "post";
      form.target = "_blank";

      const email = form.querySelector('input[type="email"]');
      if (email) {
        email.name = "email";
        email.required = true;
        email.autocomplete = "email";
      }

      if (!form.querySelector('input[name="embed"]')) {
        const embed = document.createElement("input");
        embed.type = "hidden";
        embed.name = "embed";
        embed.value = "1";
        form.appendChild(embed);
      }
    });
  };

  const configurePrimaryNavigation = () => {
    if (!navMenu) return;

    const currentFile = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const workPages = new Set([
      "portfolio.html",
      "album-campaign-direction.html",
      "creative-direction.html",
      "editorial-design-gallery.html",
      "traditional-pencil-art.html",
      "cinematography.html"
    ]);
    const exhibitionPages = new Set(["exhibition.html", "exhibition-catalogue.html"]);
    const explorePages = new Set(["auramanager.html", "professional-practice.html", "press.html", "artwork-licensing.html", "service-inquiry.html"]);
    const currentAttribute = isCurrent => isCurrent ? ' aria-current="page"' : "";

    navMenu.innerHTML = `
      <li><a href="index.html"${currentAttribute(currentFile === "index.html")}>Home</a></li>
      <li><a href="about.html"${currentAttribute(currentFile === "about.html")}>About</a></li>
      <li><a href="portfolio.html"${workPages.has(currentFile) ? ' class="is-section-current"' : ""}${currentAttribute(currentFile === "portfolio.html")}>Selected Work</a></li>
      <li><a href="exhibition.html"${exhibitionPages.has(currentFile) ? ' class="is-section-current"' : ""}${currentAttribute(currentFile === "exhibition.html")}>Exhibition</a></li>
      <li class="nav-more-item">
        <details class="nav-dropdown">
          <summary${explorePages.has(currentFile) ? ' class="is-section-current"' : ""}>Explore</summary>
          <ul class="nav-dropdown-menu">
            <li><a href="creative-technology.html">Creative Technology</a></li>
            <li><a href="filmsensepro.html"${currentAttribute(currentFile === "filmsensepro.html")}>FilmSense Pro</a></li>
            <li><a href="niger-delta-universe.html">Niger Delta Universe</a></li>
            <li><a href="illustration-and-book-design.html">Illustration and book design</a></li>
            <li><a href="education.html">Education</a></li>
            <li><a href="service-inquiry.html"${currentAttribute(currentFile === "service-inquiry.html")}>Services &amp; Inquiry</a></li>
            <li><a href="professional-practice.html"${currentAttribute(currentFile === "professional-practice.html")}>Professional Practice</a></li>
            <li><a href="press.html"${currentAttribute(currentFile === "press.html")}>Press &amp; Curators</a></li>
            <li><a href="artwork-licensing.html"${currentAttribute(currentFile === "artwork-licensing.html")}>Artwork Shop</a></li>
          </ul>
        </details>
      </li>
      <li><a href="contact.html"${currentAttribute(currentFile === "contact.html")}>Contact</a></li>
    `;

    document.addEventListener("click", event => {
      document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => {
        if (!dropdown.contains(event.target)) {
          dropdown.removeAttribute("open");
        }
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        document.querySelectorAll(".nav-dropdown[open]").forEach(dropdown => dropdown.removeAttribute("open"));
      }
    });
  };

  const addStudioLinksToFooters = () => {
    document.querySelectorAll(".site-footer").forEach(footer => {
      const navigateHeading = Array.from(footer.querySelectorAll("h2")).find(heading => heading.textContent.trim() === "Navigate");
      const list = navigateHeading?.nextElementSibling;
      if (!list) return;

      let licensingItem = list.querySelector('a[href="artwork-licensing.html"]')?.closest("li");
      const contactItem = list.querySelector('a[href="contact.html"]')?.closest("li");

      const artworkShortcut = footer.querySelector('a[href="#shop-artworks"], a[href="artwork-licensing.html#shop-artworks"]');

      if (artworkShortcut) {
        licensingItem?.remove();
        licensingItem = null;
      } else if (licensingItem) {
        licensingItem.querySelector("a").textContent = "Artwork Shop";
      } else {
        licensingItem = document.createElement("li");
        licensingItem.innerHTML = '<a href="artwork-licensing.html">Artwork Shop</a>';
        list.insertBefore(licensingItem, contactItem || null);
      }

      if (!list.querySelector('a[href="press.html"]')) {
        const pressItem = document.createElement("li");
        pressItem.innerHTML = '<a href="press.html">Press &amp; Curators</a>';
        list.insertBefore(pressItem, licensingItem || contactItem || null);
      }

      if (!list.querySelector('a[href="service-inquiry.html"]')) {
        const servicesItem = document.createElement("li");
        servicesItem.innerHTML = '<a href="service-inquiry.html">Services &amp; Inquiry</a>';
        list.insertBefore(servicesItem, contactItem || null);
      }
    });
  };

  configurePrimaryNavigation();
  addStudioLinksToFooters();
  ensureBrandMarks();
  // Navigation is immediate; the hero supplies the entrance motion.
  if (typeof navigator.vibrate === "function" && matchMedia("(pointer: coarse)").matches) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "haptic-preference";
    toggle.textContent = "Touch feedback";
    let enabled = false;
    try { enabled = localStorage.getItem("studio-touch-feedback") === "on"; } catch {}
    toggle.setAttribute("aria-pressed", String(enabled));
    document.querySelector(".site-footer")?.append(toggle);
    const pulse = () => { if (enabled && !matchMedia("(prefers-reduced-motion: reduce)").matches) navigator.vibrate(10); };
    toggle.addEventListener("click", () => {
      enabled = !enabled;
      toggle.setAttribute("aria-pressed", String(enabled));
      try { localStorage.setItem("studio-touch-feedback", enabled ? "on" : "off"); } catch {}
      pulse();
    });
    document.addEventListener("click", e => {
      if (e.isTrusted && e.target.closest(".nav-toggle,.nav-dropdown summary,.nav-menu a,a.work-card,[data-theme-toggle]")) pulse();
    });
    document.addEventListener("studio:submitted", pulse);
  }
  configureNewsletterForms();

  const getStoredTheme = () => {
    try {
      return localStorage.getItem(themeStorageKey) || "dark";
    } catch (error) {
      return "dark";
    }
  };

  const applyTheme = theme => {
    const cleanTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cleanTheme);
    document.querySelectorAll("[data-theme-toggle]").forEach(button => {
      const isDark = cleanTheme === "dark";
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      button.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
    });
  };

  applyTheme(getStoredTheme());

  const siteSearchItems = [
    {title:"Thomas Ogun Visuals",url:"index.html",text:"Studio homepage and selected projects."},
    {title:"Niger Delta Universe",url:"niger-delta-universe.html",text:"Original story world and setting for Echoes of Existence."},
    {title:"Album Campaign Direction",url:"album-campaign-direction.html",text:"Vorstar’s OMO campaign, music video and visual identity."},
    {title:"Traditional Pencil Art",url:"traditional-pencil-art.html",text:"Graphite drawings and observational studies."},
    {title:"Editorial Design Gallery",url:"editorial-design-gallery.html",text:"Artist identities, illustration and album artwork."},
    {title:"HARD LIFE",url:"creative-direction.html#hard-life",text:"Remote creative direction for K. FLOW. Music video in development."},
    {title:"Creative Technology",url:"creative-technology.html",text:"FilmSense Pro, creative planning tools and game development."},
    {"title":"Aura Manager","url":"portfolio.html#aura-manager","text":"Creative workspace for ideas, briefs and drafts. Currently under maintenance."},
    {"title":"Echoes of Existence","url":"echoes-of-existence.html","text":"Original African mythological fantasy written and directed by Thomas Ogun."},
    {"title":"From Prompt to Cinema","url":"education.html","text":"Student practice workbook, shot continuity, directing, sound and editing."},
    {"title":"Prehistoric Survival Game","url":"prehistoric-survival-game.html","text":"Interactive project in pre-production."},
    {"title":"The Gods Eyes","url":"the-gods-eyes.html","text":"Art and augmented reality."},
    {"title":"The Ancestral Being","url":"the-ancestral-being.html","text":"Art and augmented reality."},
    {"title":"Illustration and Book Design","url":"illustration-and-book-design.html","text":"Publishing and character design."},
    {
      title: "Selected Work",
      url: "portfolio.html",
      text: "Visual art, AR installations, cinematography, creative direction and portraits."
    },
    {
      title: "Identity & Spirituality",
      url: "exhibition.html",
      text: "Exhibition overview, physical artworks, AR experiences, catalogue and process documentation."
    },
    {
      title: "Identity and Spirituality Catalogue",
      url: "exhibition-catalogue.html",
      text: "Museum-style catalogue with chapters, artwork entries, AR documentation, curatorial essay and checklist."
    },
    {
      title: "Artwork Shop",
      url: "artwork-licensing.html",
      text: "Artwork previews, USD prices, secure collector and commercial licence checkout, plus both downloadable AR experiences."
    },
    {
      title: "FilmSense Pro",
      url: "filmsensepro.html",
      text: "Thomas Ogun’s original AI filmmaking system for cinematic direction, treatment development and shot planning."
    },
    {
      title: "Cinematography",
      url: "cinematography.html",
      text: "Camera-led music film and campaign work connecting Nigeria and South Africa."
    },
    {
      title: "Creative Direction",
      url: "creative-direction.html",
      text: "Campaigns, album artwork, brand identity, music projects and visual strategy."
    },
    {
      title: "Professional Practice",
      url: "professional-practice.html",
      text: "Archive, publications, press, collaborations, technical research and documentation."
    },
    {
      title: "Press & Curatorial Information",
      url: "press.html",
      text: "Critic and curator overview, selected projects, artist CV, exhibition catalogue, credits and review enquiries."
    },
    {
      title: "About",
      url: "about.html",
      text: "Creative journey from music production and Beat234 to drawing, film and augmented reality."
    },
    {
      title: "Contact",
      url: "contact.html",
      text: "Email, phone, location, social links and collaboration enquiries."
    },
    {
      title: "Services & Project Inquiry",
      url: "service-inquiry.html",
      text: "Creative services, indicative project ranges and the studio project brief."
    }
  ];

  const conciergeReplies = [
    {keys:["unreleased","spoiler","screenplay download","full screenplay","private documents","recommendation letters"],reply:"Only the approved film description and public excerpt are available here. The production archive and private records are not shared.",url:"echoes-of-existence.html",cta:"View the public film page"},
    {keys:["creative journey","creative background","career","beat234","music production","artistic foundations"],reply:"Thomas founded Beat234.com in 2015 to connect producers with artists. Drawing and illustration underpin his visual work; music, film editing and augmented reality bring timing and movement into it.",url:"about.html",cta:"Read the artist’s story"},
    {keys:["hard life","K. FLOW","remote direction"],reply:"HARD LIFE is a music video in development for K. FLOW. Thomas is shaping the treatment and visual direction remotely between Nigeria and the United Kingdom.",url:"creative-direction.html#hard-life",cta:"View HARD LIFE"},
    {keys:["game development","prehistoric","survival game"],reply:"The Prehistoric Survival Game is in pre-production. The current work focuses on its world, visual direction and interactive storytelling.",url:"prehistoric-survival-game.html",cta:"Explore the game concept"},
    {keys:["christmas story","book design","book interiors","character design"],reply:"Thomas illustrated Tonyola Eke’s A Christmas Story. His illustration portfolio also includes nonfiction book interiors and character design.",url:"illustration-and-book-design.html",cta:"See the illustrations"},
    {keys:["filmsense pro","film sense pro","filmsensepro","directing system"],reply:"Thomas Ogun created and developed FilmSense Pro to plan treatments and shots. He used it on Echoes of Existence. His From Prompt to Cinema masterclass explores shot development and sequencing.",url:"filmsensepro.html",cta:"Explore FilmSense Pro"},
    {keys:["aura","aura manager"],reply:"Aura Manager is a creative planning workspace for ideas, briefs and drafts. It is currently under maintenance.",url:"portfolio.html#aura-manager",cta:"View portfolio note"},
    {keys:["selected work","project priorities","featured projects","current projects"],reply:"Start with Echoes of Existence and FilmSense Pro, then explore Traditional Pencil Art, Album Campaign Direction and Editorial Identity System.",url:"portfolio.html",cta:"Browse selected work"},
    {keys:["echoes","echoes of existence"],reply:"Thomas Ogun created the story and characters and wrote and directs this independent African mythological fantasy. The film explores compassion, sacrifice and identity. Scenes 1 and 2 are complete.",url:"echoes-of-existence.html",cta:"View the film"},
    {keys:["niger delta universe","original intellectual property"],reply:"The Niger Delta Universe is Thomas Ogun’s original story world. Echoes of Existence is a film within it.",url:"niger-delta-universe.html",cta:"Explore the universe"},
    {keys:["masterclass","education","from prompt to cinema","workbook"],reply:"Thomas developed From Prompt to Cinema from his directing practice. Its workbook teaches visual continuity, camera choices and editing with off-screen sound. The exercises are for private study.",url:"education.html",cta:"Explore education"},
    {
      keys: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      reply: "Hello. I am the automated studio concierge. I can help you explore Thomas Ogun's work, understand services and licensing, or find the right enquiry route.",
      url: "portfolio.html",
      cta: "Explore Selected Work"
    },
    {
      keys: ["exhibition", "identity", "spirituality", "installation", "augmented reality", "ar work"],
      reply: "Identity & Spirituality is the best starting point. It brings together the physical artworks, AR experiences, catalogue, installation records and the ideas behind the exhibition.",
      url: "exhibition.html",
      cta: "Open Exhibition"
    },
    {
      keys: ["filmmaking experience","on-set","on set","from concept to camera","production experience","visual storytelling","post-production","traditional filmmaking"],
      reply: "Thomas Ogun develops treatments and visual identities, directs performances, coordinates production and refines the final edit. His work in cinematography and music video production informs his approach to AI-powered cinema.",
      url: "creative-direction.html#concept-to-camera", cta: "See the on-set photographs"
    },
    {
      keys: ["video", "film", "cinema", "cinematography", "music"],
      reply: "The Album Campaign Direction case study follows a music release through creative leadership, cinematography, editing and cross-country production.",
      url: "album-campaign-direction.html",
      cta: "View Film Case Study"
    },
    {
      keys: ["critic", "curator", "press", "review", "interview", "cv"],
      reply: "The Press and Curatorial Information page presents the artist overview, selected projects, verified credits, CV, catalogue and direct review contacts in one concise route.",
      url: "press.html",
      cta: "Open Press Page"
    },
    {
      keys: ["archive", "documentation", "publication", "research"],
      reply: "Professional Practice collects exhibition documentation, process notes, publications and technical research.",
      url: "professional-practice.html",
      cta: "Open Practice"
    },
    {
      keys: ["consultation", "calendly", "schedule", "session", "strategy call"],
      reply: "The Creative Strategy Consultation is a confirmed 60-minute session. Submit the short brief, complete the secure Stripe payment, and Stripe will take you to Calendly to choose your time.",
      url: "service-inquiry.html#focused-session",
      cta: "View 60-Minute Consultation"
    },
    {
      keys: ["license", "licence", "licensing", "permission", "buy art", "purchase artwork", "download", "commercial use", "personal use"],
      reply: "The Artwork Shop keeps every artwork, price and purchase option together. Personal collector files and commercial licences have separate secure checkout buttons, and both AR experiences can be downloaded from the same page.",
      url: "artwork-licensing.html",
      cta: "Open Artwork Shop"
    },
    {
      keys: ["pencil", "graphite", "traditional art", "sketch", "drawing"],
      reply: "The Traditional Pencil Art gallery presents graphite studies rooted in observation, spirituality and identity. It is a useful view of the handmade foundation behind the wider digital practice.",
      url: "traditional-pencil-art.html",
      cta: "Open Pencil Art Gallery"
    },
    {
      keys: ["editorial", "illustration", "album art", "cover design", "brand design"],
      reply: "The editorial gallery brings together illustration, campaign systems, album artwork and brand-focused design. It shows how one visual idea is adapted across formats without losing its character.",
      url: "editorial-design-gallery.html",
      cta: "Open Editorial Gallery"
    },
    {
      keys: ["turnaround", "deadline", "rush", "weekend", "deposit", "process", "how it works"],
      reply: "Standard projects usually take 5 to 10 business days. The studio reviews briefs within 24 to 48 hours, and approved work is secured with a signed agreement and 50% deposit. Rush or weekend delivery carries a 25% premium.",
      url: "service-inquiry.html#project-brief",
      cta: "Review the Project Process"
    },
    {
      keys: ["price", "pricing", "budget", "quote", "cost", "service", "project", "commission", "hire", "collaborate", "book"],
      reply: "The Services & Inquiry page shows indicative USD ranges for film, creative direction, illustration, content systems, AR prototypes and the 60-minute strategy consultation. A short brief helps the studio recommend the right scope.",
      url: "service-inquiry.html",
      cta: "Start Project Inquiry"
    },
    {
      keys: ["contact", "email", "phone", "whatsapp", "location"],
      reply: "You can reach the studio through the contact page. Project briefs are best submitted through Services & Inquiry so the team receives your goals, budget and timing together.",
      url: "contact.html",
      cta: "Contact the Studio"
    },
    {
      keys: ["thank", "thanks", "helpful", "great"],
      reply: "You are welcome. Ask another question whenever you are ready, or use the portfolio to continue exploring the work.",
      url: "portfolio.html",
      cta: "Continue to Portfolio"
    }
  ];

  const iconSearch = `
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <circle cx="11" cy="11" r="7"></circle>
      <path d="m20 20-3.5-3.5"></path>
    </svg>`;

  const iconSpark = `
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"></path>
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"></path>
    </svg>`;

  const iconTheme = `
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <circle class="theme-icon-sun" cx="12" cy="12" r="4"></circle>
      <path class="theme-icon-sun" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
      <path class="theme-icon-moon" d="M20 14.6A7.8 7.8 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"></path>
    </svg>`;

  /* Site-wide search and assistant shell. Replace the local replies with an AI API later. */
  const createConciergeTools = () => {
    if (!nav || document.querySelector("[data-search-toggle]")) return;

    const navActions = document.createElement("div");
    navActions.className = "nav-actions";
    navActions.innerHTML = `
      <button class="icon-button" type="button" aria-label="Search site" data-search-toggle>${iconSearch}</button>
      <button class="icon-button theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false" data-theme-toggle>${iconTheme}</button>
      <a class="header-cta" href="service-inquiry.html"><span>Work With Me</span></a>
    `;
    nav.appendChild(navActions);
    applyTheme(document.documentElement.getAttribute("data-theme") || getStoredTheme());

    navActions.querySelectorAll("[data-theme-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        try {
          localStorage.setItem(themeStorageKey, nextTheme);
        } catch (error) {
          /* Theme still changes for the current visit if localStorage is unavailable. */
        }
      });
    });

    const searchDialog = document.createElement("section");
    searchDialog.className = "search-panel";
    searchDialog.setAttribute("aria-label", "Site search");
    searchDialog.setAttribute("aria-hidden", "true");
    searchDialog.setAttribute("data-search-panel", "");
    searchDialog.innerHTML = `
      <div class="tool-backdrop" data-search-close></div>
      <div class="search-card" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <button class="tool-close" type="button" aria-label="Close search" data-search-close>&times;</button>
        <p class="eyebrow">Search</p>
        <h2 id="search-title">Find a page or project</h2>
        <label class="sr-only" for="site-search-input">Search the portfolio</label>
          <input id="site-search-input" type="search" placeholder="Try FilmSense Pro, exhibition or cinematography" data-search-input>
        <div class="search-results" data-search-results></div>
      </div>
    `;
    document.body.appendChild(searchDialog);

    const conciergePanel = document.createElement("section");
    conciergePanel.className = "concierge-panel";
    conciergePanel.setAttribute("aria-label", "Ask Concierge assistant");
    conciergePanel.setAttribute("aria-hidden", "true");
    conciergePanel.setAttribute("data-concierge-panel", "");
    conciergePanel.innerHTML = `
      <div class="tool-backdrop" data-concierge-close></div>
      <div class="concierge-card" role="dialog" aria-modal="true" aria-labelledby="concierge-title">
        <button class="tool-close" type="button" aria-label="Close concierge" data-concierge-close>&times;</button>
        <div class="concierge-header">
          <span class="assistant-mark">${iconSpark}</span>
          <div>
            <p class="eyebrow">Studio Concierge</p>
            <h2 id="concierge-title">Ask me anything</h2>
          </div>
        </div>
        <div class="assistant-thread" data-assistant-thread>
          <div class="assistant-message assistant-message-bot">Hello. I am the automated studio concierge. Tell me what you are looking for and I will guide you to the most useful work, service or booking route.</div>
        </div>
        <div class="quick-prompts" aria-label="Suggested questions">
          <button type="button" data-prompt="Show me the exhibition">Exhibition</button>
          <button type="button" data-prompt="What services are available?">Services</button>
          <button type="button" data-prompt="How do I book the 60-minute consultation?">Book a Consultation</button>
          <button type="button" data-prompt="How do I buy or license an artwork?">Artwork Shop</button>
        </div>
        <form class="assistant-form" data-assistant-form>
          <label class="sr-only" for="assistant-input">Ask the concierge</label>
          <input id="assistant-input" type="text" placeholder="Ask about Thomas Ogun Visuals..." data-assistant-input>
          <button class="btn btn-primary" type="submit">Ask</button>
        </form>
      </div>
    `;
    document.body.appendChild(conciergePanel);

    const floatingButton = document.createElement("button");
    floatingButton.className = "floating-concierge";
    floatingButton.title = "Ask Concierge";
    floatingButton.type = "button";
    floatingButton.setAttribute("data-concierge-open", "");
    floatingButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H5l-3 2 1.2-6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M7 10h9M7 14h6"/></svg><span>Ask Concierge</span>';
    floatingButton.setAttribute("aria-label","Open studio concierge");
    floatingButton.setAttribute("aria-haspopup","dialog");
    const dock=document.createElement("div"), minimise=document.createElement("button");
    dock.className="concierge-dock";minimise.type="button";minimise.textContent="×";
    minimise.setAttribute("aria-label","Minimise concierge launcher");dock.append(floatingButton,minimise);document.body.append(dock);
    const compact=()=>{dock.classList.add("compact");try{sessionStorage.setItem("studioCompact","1")}catch{}};
    try{if(sessionStorage.getItem("studioCompact")==="1")compact()}catch{}
    minimise.onclick=()=>{compact();floatingButton.focus()};
    let start=null,ignoreClick=false;
    dock.addEventListener("pointerdown",e=>{start=[e.clientX,e.clientY];ignoreClick=false});
    dock.addEventListener("pointercancel",()=>{start=null});
    dock.addEventListener("pointerup",e=>{
      if(!start)return;
      const dx=Math.abs(e.clientX-start[0]),dy=Math.abs(e.clientY-start[1]);start=null;
      if(dx>28&&dx>dy){compact();ignoreClick=true}
      else if(e.pointerType==="touch"&&dx<10&&dy<10&&floatingButton.contains(e.target)){
        floatingButton.focus({preventScroll:true});floatingButton.click();ignoreClick=true;
        setTimeout(()=>{ignoreClick=false},350);
      }
    });
    dock.addEventListener("click",e=>{if(ignoreClick){ignoreClick=false;e.preventDefault();e.stopImmediatePropagation()}},true);

    const searchInput = searchDialog.querySelector("[data-search-input]");
    const searchResults = searchDialog.querySelector("[data-search-results]");
    const assistantThread = conciergePanel.querySelector("[data-assistant-thread]");
    const assistantInput = conciergePanel.querySelector("[data-assistant-input]");
    const assistantForm = conciergePanel.querySelector("[data-assistant-form]");

    const openers = new WeakMap();
    for (const panel of [searchDialog, conciergePanel]) {
      panel.inert = true;
      panel.addEventListener("keydown", event => {
        if (event.key !== "Tab") return;
        const controls = Array.from(panel.querySelectorAll("a[href],button:not(:disabled),input,textarea")).filter(el => el.getClientRects().length);
        const first = controls[0], last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {event.preventDefault();last?.focus();}
        if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first?.focus();}
      });
    }
    const setPanelState = (panel, isOpen) => {
      if(panel===conciergePanel&&!isOpen&&!panel.inert)compact();
      if (isOpen && panel.inert) openers.set(panel, document.activeElement);
      if (!isOpen && panel.contains(document.activeElement)) openers.get(panel)?.focus();
      panel.inert = !isOpen;
      panel.classList.toggle("open", isOpen);
      panel.setAttribute("aria-hidden", String(!isOpen));
      document.body.classList.toggle("tool-open", Boolean(document.querySelector(".search-panel.open, .concierge-panel.open")));
    };

    const featuredRoutes=["echoes-of-existence.html","filmsensepro.html","traditional-pencil-art.html","album-campaign-direction.html","editorial-design-gallery.html"];
    const priority=url=>featuredRoutes.includes(url)?featuredRoutes.indexOf(url):url==="portfolio.html#aura-manager"?7:6;
    const orderedSearch=[...siteSearchItems].sort((a,b)=>priority(a.url)-priority(b.url));
    const renderSearchResults = query => {
      const cleanQuery = query.trim().toLowerCase().replace(/filmsensepro/g,"filmsense pro");
      const results = cleanQuery
        ? orderedSearch.filter(item => `${item.title} ${item.text}`.toLowerCase().includes(cleanQuery))
        : orderedSearch.slice(0, 5);

      searchResults.innerHTML = results.length
        ? results.map(item => `
            <a href="${item.url}">
              <strong>${item.title}</strong>
              <span>${item.text}</span>
            </a>
          `).join("")
        : `<p>No exact result yet. Try exhibition, Aura Manager, AR, cinema or contact.</p>`;
    };

    const addAssistantMessage = (text, type = "bot", action) => {
      const message = document.createElement("div");
      message.className = `assistant-message assistant-message-${type}`;
      message.textContent = text;
      if (action) {
        const link = document.createElement("a");
        link.className = "assistant-link";
        link.href = action.url;
        link.textContent = action.cta;
        message.appendChild(link);
      }
      assistantThread.appendChild(message);
      assistantThread.scrollTop = assistantThread.scrollHeight;
    };

    const answerConcierge = prompt => {
      const cleanPrompt = prompt.trim();
      if (!cleanPrompt) return;

      addAssistantMessage(cleanPrompt, "user");
      const normalise = text => text.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
      const lowerPrompt = " " + normalise(cleanPrompt) + " ";
      const rankedMatches = conciergeReplies
        .map(item => ({
          item,
          score: item.keys.reduce((total, key) => total + (lowerPrompt.includes(" "+normalise(key)+" ") ? key.length : 0), 0)
        }))
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score);
      const match = rankedMatches[0]?.item || null;
      const pageMatch = siteSearchItems.filter(item=>lowerPrompt.includes(" "+normalise(item.title)+" ")).sort((a,b)=>b.title.length-a.title.length)[0];
      if (match) {
        addAssistantMessage(match.reply, "bot", { url: match.url, cta: match.cta });
      } else if(pageMatch){
        addAssistantMessage(pageMatch.text,"bot",{url:pageMatch.url,cta:pageMatch.title});
      } else {
        addAssistantMessage(
          "I don’t have that detail in the portfolio. You can browse the work by project or contact the studio.",
          "bot",
          { url: "portfolio.html", cta: "Open Portfolio" }
        );
      }
    };

    renderSearchResults("");

    document.querySelectorAll("[data-search-toggle]").forEach(button => {
      button.addEventListener("click", () => {
        setPanelState(searchDialog, true);
        setPanelState(conciergePanel, false);
        searchInput.focus();
      });
    });

    document.querySelectorAll("[data-concierge-open]").forEach(button => {
      button.addEventListener("click", () => {
        setPanelState(conciergePanel, true);
        setPanelState(searchDialog, false);
        assistantInput.focus();
      });
    });

    document.querySelectorAll("[data-search-close]").forEach(button => {
      button.addEventListener("click", () => setPanelState(searchDialog, false));
    });

    document.querySelectorAll("[data-concierge-close]").forEach(button => {
      button.addEventListener("click", () => setPanelState(conciergePanel, false));
    });

    searchInput.addEventListener("input", event => renderSearchResults(event.target.value));

    conciergePanel.querySelectorAll("[data-prompt]").forEach(button => {
      button.addEventListener("click", () => answerConcierge(button.dataset.prompt));
    });

    assistantForm.addEventListener("submit", event => {
      event.preventDefault();
      answerConcierge(assistantInput.value);
      assistantInput.value = "";
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        setPanelState(searchDialog, false);
        setPanelState(conciergePanel, false);
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPanelState(searchDialog, true);
        setPanelState(conciergePanel, false);
        searchInput.focus();
      }
    });
  };

  createConciergeTools();

  /* Submit exhibition registrations without leaving the page. */
  const exhibitionRegisterForm = document.querySelector("[data-exhibition-register]");
  if (exhibitionRegisterForm) {
    const emailInput = exhibitionRegisterForm.querySelector('input[type="email"]');
    const submitButton = exhibitionRegisterForm.querySelector('button[type="submit"]');
    const statusMessage = exhibitionRegisterForm.querySelector("[data-register-status]");
    const defaultButtonLabel = submitButton?.textContent || "Register Interest";

    exhibitionRegisterForm.addEventListener("submit", async event => {
      event.preventDefault();

      if (!emailInput || !emailInput.checkValidity()) {
        emailInput?.reportValidity();
        return;
      }

      if (statusMessage) {
        statusMessage.textContent = "Sending your registration...";
        statusMessage.classList.add("is-active");
        statusMessage.classList.remove("is-success", "is-error");
      }
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/contact@thomasogunvisuals.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            email: emailInput.value.trim(),
            message: "Please add this visitor to the list for future exhibitions, previews and catalogue releases.",
            _subject: "Future Exhibition Updates Registration",
            _url: "https://thomasogunvisuals.com/exhibition.html",
            _captcha: "false",
            _honey: exhibitionRegisterForm.querySelector('[name="_honey"]')?.value || ""
          })
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || String(result.success) !== "true") {
          throw new Error(result.message || "Registration could not be sent.");
        }

        document.dispatchEvent(new Event("studio:submitted"));
        exhibitionRegisterForm.reset();
        if (statusMessage) {
          statusMessage.textContent = "Thank you. Your registration has been sent successfully. Please check your inbox for future exhibition updates.";
          statusMessage.classList.remove("is-active", "is-error");
          statusMessage.classList.add("is-success");
        }
        if (submitButton) submitButton.textContent = "Registered";
      } catch (error) {
        if (statusMessage) {
          statusMessage.textContent = "We could not send your registration. Please try again or email contact@thomasogunvisuals.com.";
          statusMessage.classList.remove("is-active", "is-success");
          statusMessage.classList.add("is-error");
        }
        if (submitButton) submitButton.textContent = "Try Again";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          if (submitButton.textContent === "Sending...") submitButton.textContent = defaultButtonLabel;
        }
      }
    });
  }

  /* Submit general contact enquiries without sending visitors away from the site. */
  const generalContactForm = document.querySelector("[data-general-contact]");
  if (generalContactForm) {
    const submitButton = generalContactForm.querySelector('button[type="submit"]');
    const statusMessage = generalContactForm.querySelector("[data-contact-status]");
    const defaultButtonLabel = submitButton?.textContent || "Send Enquiry";

    generalContactForm.addEventListener("submit", async event => {
      event.preventDefault();

      if (!generalContactForm.checkValidity()) {
        generalContactForm.reportValidity();
        return;
      }

      const formData = new FormData(generalContactForm);
      if (formData.get("_honey")) return;

      if (statusMessage) {
        statusMessage.textContent = "Sending your enquiry...";
        statusMessage.classList.remove("is-error", "is-success");
        statusMessage.classList.add("is-sending");
      }
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const response = await fetch("https://formsubmit.co/ajax/contact@thomasogunvisuals.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: formData.get("name"),
            email: formData.get("email"),
            project_type: formData.get("project"),
            message: formData.get("message"),
            _subject: `General Enquiry | ${formData.get("project")} | ${formData.get("name")}`,
            _template: "table",
            _captcha: "false",
            _url: "https://thomasogunvisuals.com/contact.html",
            _autoresponse: "Thank you for contacting Thomas Ogun Visuals. Your message has been received. We review enquiries Monday to Friday and will reply within 24 to 48 hours. For a detailed commission, you can also complete the Project Inquiry and Creative Brief on our website."
          })
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || String(result.success) !== "true") {
          throw new Error(result.message || "The enquiry could not be sent.");
        }

        generalContactForm.reset();
        if (statusMessage) {
          statusMessage.textContent = "Thank you. Your enquiry has been sent successfully. We will reply within 24 to 48 hours.";
          statusMessage.classList.remove("is-sending", "is-error");
          statusMessage.classList.add("is-success");
        }
        document.dispatchEvent(new Event("studio:submitted"));
        if (submitButton) submitButton.textContent = "Message Sent";
      } catch (error) {
        if (statusMessage) {
          statusMessage.textContent = "We could not send your enquiry. Please try again or email contact@thomasogunvisuals.com.";
          statusMessage.classList.remove("is-sending", "is-success");
          statusMessage.classList.add("is-error");
        }
        if (submitButton) submitButton.textContent = "Try Again";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          if (submitButton.textContent === "Sending...") submitButton.textContent = defaultButtonLabel;
        }
      }
    });
  }

  /* Protect public artwork previews from casual saving and clarify licensing. */
  const protectedArtworkSelector = [
    ".artwork-image",
    ".catalogue-cover-art .catalogue-image-placeholder",
    ".catalogue-card-image",
    ".catalogue-detail-image",
    "[data-protect-preview]"
  ].join(",");

  const protectArtworkPreviews = root => {
    const candidates = [];
    if (root instanceof Element && root.matches(protectedArtworkSelector)) candidates.push(root);
    if (root.querySelectorAll) candidates.push(...root.querySelectorAll(protectedArtworkSelector));

    candidates.forEach(container => {
      if (container.dataset.artProtection === "off") return;

      const images = container.querySelectorAll("img");
      if (!images.length) return;

      container.classList.add("protected-artwork-preview");
      container.setAttribute("data-art-protected", "true");
      container.setAttribute("title", "Protected artwork preview. Clean high-resolution files require a licence.");
      images.forEach(image => {
        image.draggable = false;
        image.setAttribute("data-art-preview", "true");
      });
    });
  };

  let protectionToastTimer;
  const showProtectionNotice = () => {
    let toast = document.querySelector("[data-art-protection-toast]");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "artwork-protection-toast";
      toast.setAttribute("data-art-protection-toast", "");
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = "Protected preview. Purchase a licence for the clean high-resolution artwork file.";
    toast.classList.add("is-visible");
    window.clearTimeout(protectionToastTimer);
    protectionToastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
  };

  protectArtworkPreviews(document);
  if ("MutationObserver" in window) {
    const artworkObserver = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node instanceof Element) protectArtworkPreviews(node);
        });
      });
    });
    artworkObserver.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener("contextmenu", event => {
    if (!event.target.closest?.("[data-art-protected]")) return;
    event.preventDefault();
    showProtectionNotice();
  });

  document.addEventListener("dragstart", event => {
    if (!event.target.closest?.("[data-art-protected]")) return;
    event.preventDefault();
    showProtectionNotice();
  });

  /* Sticky header background after scroll. */
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile navigation toggle with accessible expanded state. */
  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* Fade-in sections as they enter the viewport. */
  const revealItems = document.querySelectorAll(".reveal,.work-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  /* Portfolio category filtering. Add categories through data-category values. */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const portfolioItems = document.querySelectorAll("[data-category]");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      portfolioItems.forEach(item => {
        const categories = item.dataset.category.split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
});
