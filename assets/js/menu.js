(function () {
  const data = MenuStore.load();
  let lang = Lang.get();
  let query = "";

  const el = {
    html: document.documentElement,
    logo: document.getElementById("logo"),
    restName: document.getElementById("restName"),
    tagline: document.getElementById("tagline"),
    meta: document.getElementById("heroMeta"),
    tableBadge: document.getElementById("tableBadge"),
    langToggle: document.getElementById("langToggle"),
    catNav: document.getElementById("catNav"),
    search: document.getElementById("search"),
    root: document.getElementById("menuRoot"),
    empty: document.getElementById("emptyState"),
    footLine: document.getElementById("footLine"),
    adminLink: document.getElementById("adminLink")
  };

  const COPY = {
    ar: {
      search: "دوّر على صنف…",
      items: "صنف",
      emptyTitle: "مفيش نتايج",
      emptyHint: "جرّب كلمة تانية أو شوف الأقسام كلها.",
      foot: "منيو رقمي — امسح الكود وشوف المنيو من موبايلك",
      admin: "لوحة المطعم",
      table: "طاولة",
      off: "غير متوفر",
      lang: "EN"
    },
    en: {
      search: "Search the menu…",
      items: "items",
      emptyTitle: "Nothing found",
      emptyHint: "Try another word or browse the categories.",
      foot: "Digital menu — scan the code and browse from your phone",
      admin: "Restaurant dashboard",
      table: "Table",
      off: "Sold out",
      lang: "ع"
    }
  };

  const tableParam = new URLSearchParams(location.search).get("table");

  function t(key) { return COPY[lang][key]; }

  function renderChrome() {
    el.html.lang = lang;
    el.html.dir = lang === "ar" ? "rtl" : "ltr";
    el.restName.textContent = text(data.restaurant, "name", lang);
    el.tagline.textContent = text(data.restaurant, "tagline", lang);
    el.logo.textContent = data.restaurant.emoji || "☕";
    el.langToggle.textContent = t("lang");
    el.search.placeholder = t("search");
    el.search.setAttribute("aria-label", t("search"));
    el.footLine.textContent = t("foot");
    el.adminLink.textContent = t("admin");
    document.title = text(data.restaurant, "name", lang) + " — " + (lang === "ar" ? "المنيو" : "Menu");

    if (tableParam) {
      el.tableBadge.hidden = false;
      el.tableBadge.textContent = t("table") + " " + tableParam;
    } else {
      el.tableBadge.hidden = true;
    }

    const meta = [];
    const hours = text(data.restaurant, "hours", lang);
    const address = text(data.restaurant, "address", lang);
    const wifi = text(data.restaurant, "wifi", lang);
    if (hours) meta.push("🕐 " + escapeHtml(hours));
    if (address) meta.push("📍 " + escapeHtml(address));
    if (wifi) meta.push("📶 " + escapeHtml(wifi));
    el.meta.innerHTML = meta.map((m) => "<span>" + m + "</span>").join("");
  }

  function matches(item, q) {
    if (!q) return true;
    const hay = [
      item.name_ar, item.name_en, item.desc_ar, item.desc_en,
      ...(item.allergens || []).map((a) => (ALLERGENS[a] ? ALLERGENS[a].ar + " " + ALLERGENS[a].en : a))
    ].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function itemCard(item) {
    const price = money(item.price, lang, data);
    const tags = (item.tags || []).filter((tag) => TAGS[tag]);
    const allergens = (item.allergens || []).filter((a) => ALLERGENS[a]);
    const thumb = item.image
      ? '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(text(item, "name", lang)) + '" loading="lazy" decoding="async">'
      : escapeHtml(item.emoji || "🍽️");

    const chips = [];
    tags.forEach((tag) => { chips.push('<span class="chip tag">' + escapeHtml(TAGS[tag][lang]) + "</span>"); });
    if (!item.available) chips.push('<span class="chip off">' + t("off") + "</span>");
    allergens.forEach((a) => {
      chips.push('<span class="chip allergen">' + escapeHtml(ALLERGENS[a][lang]) + "</span>");
    });

    const desc = text(item, "desc", lang);

    return (
      '<article class="item' + (item.available ? "" : " is-off") + '">' +
        '<div class="thumb">' + thumb + "</div>" +
        '<div class="item-body">' +
          '<div class="item-head">' +
            "<h3>" + escapeHtml(text(item, "name", lang)) + "</h3>" +
            '<div class="price"><bdi>' + escapeHtml(price.text) + "</bdi> <small>" + escapeHtml(price.currency) + "</small></div>" +
          "</div>" +
          (desc ? '<p class="desc">' + escapeHtml(desc) + "</p>" : "") +
          (chips.length ? '<div class="chips">' + chips.join("") + "</div>" : "") +
        "</div>" +
      "</article>"
    );
  }

  function renderMenu() {
    const q = query.trim().toLowerCase();
    const cats = data.categories;
    const visible = cats
      .map((cat) => ({
        cat,
        items: data.items.filter((i) => i.category === cat.id && matches(i, q))
      }))
      .filter((group) => group.items.length > 0);

    el.catNav.innerHTML = cats
      .map((cat) => {
        const count = data.items.filter((i) => i.category === cat.id && matches(i, q)).length;
        if (q && !count) return "";
        return '<button class="cat-btn" type="button" data-target="sec-' + escapeHtml(cat.id) + '" aria-selected="false">' +
          escapeHtml(text(cat, "name", lang)) + "</button>";
      })
      .join("");

    el.root.innerHTML = visible
      .map((group) => (
        '<section class="section">' +
          '<div class="section-head" id="sec-' + escapeHtml(group.cat.id) + '">' +
            "<h2>" + (group.cat.emoji ? '<span class="emoji">' + escapeHtml(group.cat.emoji) + "</span>" : "") +
              escapeHtml(text(group.cat, "name", lang)) + "</h2>" +
            '<span class="count">' + group.items.length + " " + t("items") + "</span>" +
          "</div>" +
          '<div class="items">' + group.items.map(itemCard).join("") + "</div>" +
        "</section>"
      ))
      .join("");

    const nothing = visible.length === 0;
    el.empty.hidden = !nothing;
    if (nothing) {
      el.empty.innerHTML = '<span class="big">🔍</span><strong>' + t("emptyTitle") + "</strong><br>" + t("emptyHint");
    }

    bindNav();
    setActive(el.catNav.querySelector(".cat-btn"));
  }

  function setActive(btn) {
    if (!btn) return;
    el.catNav.querySelectorAll(".cat-btn").forEach((b) => b.setAttribute("aria-selected", "false"));
    btn.setAttribute("aria-selected", "true");
    const left = btn.offsetLeft - 14;
    el.catNav.scrollTo({ left: left, behavior: "smooth" });
  }

  function bindNav() {
    el.catNav.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActive(btn);
        const target = document.getElementById(btn.dataset.target);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  el.langToggle.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    Lang.set(lang);
    renderChrome();
    renderMenu();
  });

  let timer = null;
  el.search.addEventListener("input", (e) => {
    query = e.target.value;
    clearTimeout(timer);
    timer = setTimeout(renderMenu, 90);
  });

  renderChrome();
  renderMenu();
})();
