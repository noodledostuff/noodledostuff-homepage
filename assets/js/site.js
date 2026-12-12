(() => {
  if(document.body.classList.contains('reading-page'))return;
  const localOrigin = window.location.origin;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  const skillVisuals = window.skillVisuals;
  const iconBase = new URL("../skill-icons/", document.currentScript.src).href;

  const skillGroups = {
    en: {
      vp: "Virtual production",
      capture: "Capture",
      media: "Media & post",
      events: "Events",
      software: "Software",
      ai: "AI",
    },
    zh: {
      vp: "虛擬製作",
      capture: "捕捉",
      media: "媒體與後期",
      events: "活動",
      software: "軟件",
      ai: "AI",
    },
  };

  const skillUi = {
    en: {
      active: "Visible",
      assets: "Documented uses",
      copied: "Copied",
      copy: "Copy summary",
      featured: "Featured tools",
      level: "Usage level",
      random: "Random tool",
      related: "Related tools",
      reset: "Reset",
      selected: "Selected",
      total: "Tools",
    },
    zh: {
      active: "顯示中",
      assets: "實務項目",
      copied: "已複製",
      copy: "複製摘要",
      featured: "重點技術",
      level: "應用程度",
      random: "隨機選擇",
      related: "相關技術",
      reset: "重設",
      selected: "已選擇",
      total: "工具",
    },
  };

  const skillLevelLabels = {
    en: [
      { min: 90, label: "Core production use" },
      { min: 84, label: "Frequent use" },
      { min: 78, label: "Production support" },
      { min: 0, label: "Working knowledge" },
    ],
    zh: [
      { min: 90, label: "核心製作工具" },
      { min: 84, label: "常用交付工具" },
      { min: 78, label: "製作支援工具" },
      { min: 0, label: "具備操作經驗" },
    ],
  };

  const skillTypeLabels = {
    en: {},
    zh: {
      AI: "AI",
      Craft: "製作工藝",
      Hardware: "硬件",
      Infrastructure: "基建",
      Software: "軟件",
      Workflow: "流程",
    },
  };

  const ready = () => {
    document.body.classList.add("page-ready");

    if (!document.querySelector(".page-wipe")) {
      const wipe = document.createElement("div");
      wipe.className = "page-wipe";
      wipe.setAttribute("aria-hidden", "true");
      document.body.appendChild(wipe);
    }

    initBilingualLinks();
    initSkillset();
  };

  const initBilingualLinks = () => {
    const root = document.querySelector("[data-bilingual-links]");
    if (!root) return;

    const switches = Array.from(root.querySelectorAll("[data-links-lang-switch]"));
    const normalizeLang = (value) => {
      const raw = String(value || "").toLowerCase();
      return raw === "zh" || raw === "zh-hk" || raw === "zh_hk" ? "zh" : "en";
    };
    const readStoredLang = () => {
      try {
        return window.localStorage.getItem("links-lang");
      } catch {
        return "";
      }
    };
    const writeStoredLang = (lang) => {
      try {
        window.localStorage.setItem("links-lang", lang);
      } catch {
        // Storage may be unavailable in private or locked-down contexts.
      }
    };
    const localizedValue = (element, lang, key) => {
      const suffix = lang === "zh" ? "Zh" : "En";
      return element.dataset[`${key}${suffix}`] || "";
    };
    const updateUrl = (lang) => {
      const url = new URL(window.location.href);
      if (lang === "zh") {
        url.searchParams.set("lang", "zh");
      } else {
        url.searchParams.delete("lang");
      }
      if (url.hash === "#zh" || url.hash === "#en") url.hash = "";
      try {
        window.history.replaceState(null, "", url);
      } catch {
        // Some embedded or file contexts can reject history mutations.
      }
    };
    const setLang = (nextLang, save = true) => {
      const lang = normalizeLang(nextLang);
      const htmlLang = lang === "zh" ? "zh-HK" : "en-HK";

      root.dataset.linksLang = lang;
      document.documentElement.lang = htmlLang;
      document.title = localizedValue(root, lang, "title") || document.title;

      document.querySelectorAll("meta[data-i18n-content-en][data-i18n-content-zh]").forEach((element) => {
        element.setAttribute("content", localizedValue(element, lang, "i18nContent"));
      });

      document.querySelectorAll("[data-i18n-en][data-i18n-zh]").forEach((element) => {
        element.textContent = localizedValue(element, lang, "i18n");
      });
      document.querySelectorAll("[data-i18n-alt-en][data-i18n-alt-zh]").forEach((element) => {
        element.setAttribute("alt", localizedValue(element, lang, "i18nAlt"));
      });
      document.querySelectorAll("[data-i18n-aria-label-en][data-i18n-aria-label-zh]").forEach((element) => {
        element.setAttribute("aria-label", localizedValue(element, lang, "i18nAriaLabel"));
      });
      root.querySelectorAll("[data-href-en][data-href-zh]").forEach((element) => {
        element.setAttribute("href", localizedValue(element, lang, "href"));
      });

      switches.forEach((button) => {
        button.setAttribute("aria-pressed", String(normalizeLang(button.dataset.linksLangSwitch) === lang));
      });

      if (save) writeStoredLang(lang);
      updateUrl(lang);
    };

    const params = new URLSearchParams(window.location.search);
    const rawHashLang = window.location.hash.replace(/^#/, "").toLowerCase();
    const hashLang = ["en", "en-hk", "zh", "zh-hk", "zh_hk"].includes(rawHashLang) ? rawHashLang : "";
    const requestedLang = params.get("lang") || hashLang;
    const initialLang = normalizeLang(requestedLang || readStoredLang() || document.documentElement.lang);

    switches.forEach((button) => {
      button.addEventListener("click", () => setLang(button.dataset.linksLangSwitch));
    });
    setLang(initialLang, Boolean(requestedLang));
  };

  // Keep the fallback field inside the active modal. A field appended to
  // document.body is inert when the phone sheet is open.
  async function copyPortfolioText(text, trigger) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const field = document.createElement("input");
      field.readOnly = true;
      field.value = text;
      field.className = "sr-only";
      field.setAttribute("aria-label", trigger.getAttribute("aria-label") || trigger.textContent);
      trigger.after(field);
      field.focus({preventScroll:true});
      field.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch {}
      if (copied) {
        field.remove();
        trigger.focus({preventScroll:true});
      } else {
        field.className = "manual-copy";
        field.addEventListener("blur", () => field.remove(), {once:true});
      }
      return copied;
    }
  }

  const initSkillset = () => {
    const root = document.querySelector("[data-skillset]");
    if (!root) return;

    const locale = document.documentElement.lang.toLowerCase().startsWith("zh") ? "zh" : "en";
    const labels = skillUi[locale];
    const groupLabels = skillGroups[locale];
    const input = root.querySelector("[data-skill-search]");
    const filters = Array.from(root.querySelectorAll("[data-skill-filter]"));
    const cards = Array.from(root.querySelectorAll("[data-skill-card]"));
    const count = root.querySelector("[data-skill-count]");
    const empty = root.querySelector("[data-skill-empty]");
    const inspectorTitle = root.querySelector("[data-skill-title]");
    const inspectorCopy = root.querySelector("[data-skill-copy]");
    const allLabel = root.getAttribute("data-all-label") || "All";
    let activeFilter = "all";
    let selectedCard = null;
    let userSelected = false;

    const normalize = (value) => (value || "").trim().toLowerCase();

    const getSkillKey = (card) => card.dataset.skillName || card.querySelector(".skill-name")?.textContent.trim() || card.textContent.trim();
    const getSkillName = (card) => card.dataset.skillLabel || card.querySelector(".skill-name")?.textContent.trim() || getSkillKey(card);
    const getGroups = (card) => (card.dataset.groups || "").split(/\s+/).filter(Boolean);
    const getMeta = (card) => skillVisuals[getSkillKey(card)] || { icon: "agentic-development.svg", level: 72, type: "Workflow", accent: "#86bdff" };
    const getIconSrc = (card) => iconBase + getMeta(card).icon;
    const getLevelLabel = (level) => skillLevelLabels[locale].find((item) => level >= item.min).label;
    const getTypeLabel = (type) => skillTypeLabels[locale]?.[type] || type;

    const enhanceControls = () => {
      if (root.querySelector(".skill-dashboard")) return;
      const controls = root.querySelector(".skill-controls");
      const dashboard = document.createElement("div");
      dashboard.className = "skill-dashboard";
      dashboard.innerHTML = `
        <div class="skill-stat-pill"><span>${labels.total}</span><strong data-skill-total>${cards.length}</strong></div>
        <div class="skill-stat-pill"><span>${labels.active}</span><strong data-skill-visible>${cards.length}</strong></div>
        <div class="skill-stat-pill"><span>${labels.assets}</span><strong>${cards.length}</strong></div>
        <button class="skill-random-button" type="button" data-skill-random>${labels.random}</button>
        <button class="skill-reset-button" type="button" data-skill-reset>${labels.reset}</button>
      `;
      controls?.before(dashboard);
    };

    const enhanceInspector = () => {
      const inspector = root.querySelector(".skill-inspector");
      if (!inspector || inspector.querySelector("[data-skill-inspector-icon]")) return;
      inspector.innerHTML = `
        <div class="skill-inspector__top">
          <div class="skill-inspector__icon"><img data-skill-inspector-icon alt="" width="72" height="72"></div>
          <div>
            <p class="eyebrow">${labels.selected}</p>
            <h2 id="skill-detail-title" data-skill-title></h2>
            <p class="skill-inspector__kind" data-skill-kind></p>
          </div>
        </div>
        <div class="skill-meter" aria-label="${labels.level}">
          <span data-skill-meter></span>
        </div>
        <p data-skill-copy></p>
        <ul class="skill-inspector__tags" data-skill-tags></ul>
        <div class="skill-related">
          <p>${labels.related}</p>
          <div data-skill-related></div>
        </div>
        <div class="skill-inspector__actions">
          <button class="skill-reset-button" type="button" data-skill-copy-summary>${labels.copy}</button>
        </div>
        <p class="skill-toast" data-skill-toast aria-live="polite"></p>
      `;
    };

    const enhanceCards = () => {
      cards.forEach((card, index) => {
        const meta = getMeta(card);
        const name = getSkillName(card);
        card.classList.add("skill-card--enhanced");
        card.style.setProperty("--skill-accent", meta.accent);
        card.style.setProperty("--skill-index", index);
        card.dataset.skillType = meta.type;
        card.dataset.skillLevel = String(meta.level);

        if (!card.querySelector(".skill-card__icon")) {
          const icon = document.createElement("span");
          icon.className = "skill-card__icon";
          icon.innerHTML = `<img src="${getIconSrc(card)}" alt="" loading="lazy" width="34" height="34">`;
          card.prepend(icon);
        }

        if (!card.querySelector(".skill-card__meta")) {
          const metaLine = document.createElement("span");
          metaLine.className = "skill-card__meta";
          metaLine.innerHTML = `<span>${getTypeLabel(meta.type)}</span><span>${getLevelLabel(meta.level)}</span>`;
          card.appendChild(metaLine);
        }

        card.setAttribute("aria-label", name);
      });
    };

    const setFilterCounts = () => {
      filters.forEach((button) => {
        if (button.querySelector(".skill-filter__count")) return;
        const filter = button.dataset.skillFilter || "all";
        const total = filter === "all" ? cards.length : cards.filter((card) => getGroups(card).includes(filter)).length;
        const badge = document.createElement("span");
        badge.className = "skill-filter__count";
        badge.textContent = total;
        button.appendChild(badge);
      });
    };

    const revealCards = () => {
      cards.forEach((card) => card.classList.add("is-ready"));
      if (reducedMotion.matches || !("IntersectionObserver" in window)) {
        cards.forEach((card) => card.classList.add("is-revealed"));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );
      cards.forEach((card) => observer.observe(card));
    };

    const addTilt = () => {
      if (reducedMotion.matches || !canHover.matches) return;
      cards.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty("--tilt-x", `${x * 6}deg`);
          card.style.setProperty("--tilt-y", `${y * -6}deg`);
        });
        card.addEventListener("pointerleave", () => {
          card.style.removeProperty("--tilt-x");
          card.style.removeProperty("--tilt-y");
        });
      });
    };

    const renderRelated = (card) => {
      const related = root.querySelector("[data-skill-related]");
      if (!related) return;
      const groups = getGroups(card);
      const current = getSkillKey(card);
      const matches = cards
        .filter((item) => getSkillKey(item) !== current && getGroups(item).some((group) => groups.includes(group)))
        .slice(0, 5);
      related.innerHTML = "";
      matches.forEach((item) => {
        const button = document.createElement("button");
        button.className = "skill-related__button";
        button.type = "button";
        button.textContent = getSkillName(item);
        button.addEventListener("click", () => {
          if (item.classList.contains("is-hidden")) resetFilters();
          userSelected = true;
          updateInspector(item);
          item.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
        });
        related.appendChild(button);
      });
    };

    const updateInspector = (card) => {
      selectedCard = card;
      const meta = getMeta(card);
      const title = root.querySelector("[data-skill-title]") || inspectorTitle;
      const copy = root.querySelector("[data-skill-copy]") || inspectorCopy;
      const icon = root.querySelector("[data-skill-inspector-icon]");
      const kind = root.querySelector("[data-skill-kind]");
      const meter = root.querySelector("[data-skill-meter]");
      const tags = root.querySelector("[data-skill-tags]");

      cards.forEach((item) => item.setAttribute("aria-pressed", String(item === card)));
      if (title) title.textContent = getSkillName(card);
      if (copy) copy.textContent = card.dataset.detail || "";
      if (icon) icon.src = getIconSrc(card);
      if (kind) kind.textContent = `${getTypeLabel(meta.type)} / ${getLevelLabel(meta.level)}`;
      if (meter) meter.style.width = `${meta.level}%`;
      if (tags) {
        tags.innerHTML = "";
        getGroups(card).forEach((group) => {
          const item = document.createElement("li");
          item.textContent = groupLabels[group] || group;
          tags.appendChild(item);
        });
      }
      renderRelated(card);
    };

    const applyFilters = () => {
      const query = normalize(input?.value || "");
      let visible = 0;
      let firstVisible = null;

      cards.forEach((card) => {
        const groups = (card.dataset.groups || "").split(/\s+/);
        const haystack = normalize(`${getSkillKey(card)} ${getSkillName(card)} ${card.textContent} ${card.dataset.search || ""} ${card.dataset.detail || ""} ${getMeta(card).type} ${getTypeLabel(getMeta(card).type)}`);
        const matchesGroup = activeFilter === "all" || groups.includes(activeFilter);
        const matchesQuery = !query || haystack.includes(query);
        const show = matchesGroup && matchesQuery;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          visible += 1;
          if (!firstVisible) firstVisible = card;
        }
      });

      if (count) {
        count.textContent = `${visible} / ${cards.length} ${allLabel}`;
      }
      const visibleStat = root.querySelector("[data-skill-visible]");
      if (visibleStat) visibleStat.textContent = visible;
      if (empty) {
        empty.classList.toggle("is-visible", visible === 0);
      }
      root.querySelector(".skill-inspector").hidden = visible === 0;
      root.querySelector("[data-skill-random]").disabled = visible === 0;
      if (visible > 0 && (!selectedCard || selectedCard.classList.contains("is-hidden")) && !userSelected) {
        updateInspector(firstVisible);
      }
    };

    const resetFilters = () => {
      activeFilter = "all";
      if (input) input.value = "";
      filters.forEach((item) => item.setAttribute("aria-pressed", String((item.dataset.skillFilter || "all") === "all")));
      userSelected = false;
      applyFilters();
      if (cards[0]) updateInspector(cards[0]);
    };

    const spotlight = () => {
      const visibleCards = cards.filter((card) => !card.classList.contains("is-hidden"));
      const pool = visibleCards.length ? visibleCards : cards;
      const card = pool[Math.floor(Math.random() * pool.length)];
      if (!card) return;
      userSelected = true;
      updateInspector(card);
      card.classList.add("is-spotlighted");
      window.setTimeout(() => card.classList.remove("is-spotlighted"), 900);
      card.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
    };

    const copySummary = async () => {
      if (!selectedCard) return;
      const text = `${getSkillName(selectedCard)} - ${selectedCard.dataset.detail || ""}`;
      const toast = root.querySelector("[data-skill-toast]");
      if (!await copyPortfolioText(text,root.querySelector("[data-skill-copy-summary]"))) return;
      if (toast) {
        toast.textContent = labels.copied;
        window.setTimeout(() => {
          toast.textContent = "";
        }, 1800);
      }
    };

    enhanceControls();
    enhanceInspector();
    enhanceCards();
    setFilterCounts();
    if (!root.closest("[data-catalogue]")) {
      revealCards();
      addTilt();
    }

    filters.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.skillFilter || "all";
        userSelected = false;
        filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        applyFilters();
      });
    });

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        userSelected = true;
        updateInspector(card);
      });
    });

    input?.addEventListener("input", () => {
      userSelected = false;
      applyFilters();
    });
    root.querySelectorAll("[data-skill-random]").forEach((button) => button.addEventListener("click", spotlight));
    root.querySelectorAll("[data-skill-reset]").forEach((button) => button.addEventListener("click", resetFilters));
    root.querySelector("[data-skill-copy-summary]")?.addEventListener("click", copySummary);
    const firstCard = cards[0];
    if (firstCard) updateInspector(firstCard);
    applyFilters();
  };

  if (document.body.classList.contains('game-page')) {
    document.querySelector('.rooftop').copyText=copyPortfolioText;
    document.addEventListener('catalogueopen',initSkillset);
    return;
  }

  const shouldAnimate = (anchor) => {
    if (reducedMotion.matches) return false;
    if (anchor.target && anchor.target !== "_self") return false;
    if (anchor.hasAttribute("download")) return false;
    const href = anchor.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== localOrigin) return false;
    if (url.pathname.endsWith(".pdf")) return false;
    return url.href !== window.location.href;
  };

  document.addEventListener("DOMContentLoaded", ready);

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href]");
    if (!anchor || !shouldAnimate(anchor)) return;

    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = anchor.href;
    }, 220);
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");
    document.body.classList.add("page-ready");
  });
})();
