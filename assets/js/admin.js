(function () {
  let state = MenuStore.load();
  let editingId = null;
  let activeTab = "items";

  const $ = (sel) => document.querySelector(sel);
  const el = {
    abLogo: $("#abLogo"),
    abName: $("#abName"),
    savedPill: $("#savedPill"),
    tabs: $("#tabs"),
    itemsList: $("#itemsList"),
    catsList: $("#catsList"),
    filterCat: $("#filterCat"),
    filterText: $("#filterText"),
    infoForm: $("#infoForm"),
    dialog: $("#itemDialog"),
    itemForm: $("#itemForm"),
    dialogTitle: $("#dialogTitle"),
    itemCat: $("#itemCat"),
    tagChecks: $("#tagChecks"),
    allergenChecks: $("#allergenChecks"),
    toast: $("#toast"),
    qrCanvas: $("#qrCanvas"),
    qrBase: $("#qrBase"),
    qrTable: $("#qrTable"),
    qrSize: $("#qrSize"),
    qrLink: $("#qrLink"),
    qrBrand: $("#qrBrand"),
    qrTableLabel: $("#qrTableLabel")
  };

  const AR = {
    itemsCount: "صنف",
    saveItem: "حفظ الصنف",
    edit: "تعديل",
    del: "حذف",
    up: "▲",
    down: "▼",
    available: "متوفر",
    off: "غير متوفر",
    confirmDelete: "متأكد إنك عايز تحذف الصنف ده؟",
    confirmDeleteCat: "هتحذف القسم وكل الأصناف اللي جواه. متأكد؟",
    saved: "اتحفظ",
    reset: "رجّعنا البيانات التجريبية",
    badFile: "الملف مش صالح — لازم يكون ملف منيو JSON.",
    qrHint: "امسح الكود وشوف المنيو",
    table: "طاولة"
  };

  /* ---------- helpers ---------- */
  function save() {
    MenuStore.save(state);
    el.savedPill.classList.add("flash");
    el.savedPill.textContent = "اتحفظ ✓";
    clearTimeout(save._t);
    save._t = setTimeout(() => {
      el.savedPill.classList.remove("flash");
      el.savedPill.textContent = "محفوظ";
    }, 1400);
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.toast.hidden = true; }, 2200);
  }

  function catName(id) {
    const cat = state.categories.find((c) => c.id === id);
    return cat ? cat.name_ar || cat.name_en : "";
  }

  function priceLabel(item) {
    return Number(item.price) + " " + (state.restaurant.currency_ar || "ج.م");
  }

  /* ---------- chrome ---------- */
  function renderChrome() {
    el.abName.textContent = state.restaurant.name_ar || state.restaurant.name_en || "لوحة المطعم";
    el.abLogo.textContent = state.restaurant.emoji || "☕";
    el.qrBrand.textContent = state.restaurant.name_ar || state.restaurant.name_en || "";
    document.title = "لوحة المطعم — " + (state.restaurant.name_ar || "");
  }

  /* ---------- items ---------- */
  function renderItems() {
    const filterCat = el.filterCat.value;
    const q = el.filterText.value.trim().toLowerCase();

    el.filterCat.innerHTML = '<option value="">كل الأقسام</option>' +
      state.categories.map((c) => '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name_ar || c.name_en) + "</option>").join("");
    el.filterCat.value = filterCat;

    const groups = state.categories
      .filter((c) => !filterCat || c.id === filterCat)
      .map((cat) => ({
        cat,
        items: state.items.filter((i) => i.category === cat.id && (!q ||
          (i.name_ar + " " + i.name_en + " " + (i.desc_ar || "") + " " + (i.desc_en || "")).toLowerCase().indexOf(q) !== -1))
      }))
      .filter((g) => g.items.length);

    if (!groups.length) {
      el.itemsList.innerHTML = '<div class="card"><p class="hint">مفيش أصناف مطابقة. جرّب تضيف صنف جديد.</p></div>';
      return;
    }

    el.itemsList.innerHTML = groups.map((g) => {
      const rows = g.items.map((item) => {
        const thumb = item.image
          ? '<img src="' + escapeHtml(item.image) + '" alt="">'
          : escapeHtml(item.emoji || "🍽️");
        return (
          '<div class="row' + (item.available ? "" : " off") + '">' +
            '<div class="row-thumb">' + thumb + "</div>" +
            '<div class="row-main"><strong>' + escapeHtml(item.name_ar || item.name_en) + "</strong>" +
              "<span>" + escapeHtml(item.name_en || "") + "</span></div>" +
            '<div class="row-price">' + escapeHtml(priceLabel(item)) + "</div>" +
            '<div class="row-actions">' +
              '<button type="button" data-act="up" data-id="' + item.id + '" title="لأعلى">' + AR.up + "</button>" +
              '<button type="button" data-act="down" data-id="' + item.id + '" title="لأسفل">' + AR.down + "</button>" +
              '<button type="button" data-act="toggle" data-id="' + item.id + '">' + (item.available ? AR.available : AR.off) + "</button>" +
              '<button type="button" data-act="edit" data-id="' + item.id + '">' + AR.edit + "</button>" +
              '<button type="button" class="del" data-act="del" data-id="' + item.id + '">' + AR.del + "</button>" +
            "</div>" +
          "</div>"
        );
      }).join("");
      return '<p class="group-title">' + escapeHtml(g.cat.name_ar || g.cat.name_en) + " · " + g.items.length + " " + AR.itemsCount + "</p>" + rows;
    }).join("");
  }

  el.itemsList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = btn.dataset.id;
    const item = state.items.find((i) => i.id === id);
    if (!item) return;

    if (btn.dataset.act === "edit") { openItemDialog(item); return; }
    if (btn.dataset.act === "del") {
      if (!confirm(AR.confirmDelete)) return;
      state.items = state.items.filter((i) => i.id !== id);
      save(); renderItems(); return;
    }
    if (btn.dataset.act === "toggle") {
      item.available = !item.available;
      save(); renderItems(); return;
    }
    if (btn.dataset.act === "up" || btn.dataset.act === "down") {
      moveItem(item, btn.dataset.act === "up" ? -1 : 1);
    }
  });

  function moveItem(item, dir) {
    const siblings = state.items.filter((i) => i.category === item.category);
    const idx = siblings.indexOf(item);
    const swapWith = siblings[idx + dir];
    if (!swapWith) return;
    const a = state.items.indexOf(item);
    const b = state.items.indexOf(swapWith);
    state.items[a] = swapWith;
    state.items[b] = item;
    save(); renderItems();
  }

  /* ---------- item dialog ---------- */
  function fillChecks() {
    el.tagChecks.innerHTML = Object.keys(TAGS).map((key) =>
      '<label><input type="checkbox" name="tag" value="' + key + '"> ' + escapeHtml(TAGS[key].ar) + "</label>").join("");
    el.allergenChecks.innerHTML = Object.keys(ALLERGENS).map((key) =>
      '<label><input type="checkbox" name="allergen" value="' + key + '"> ' + escapeHtml(ALLERGENS[key].ar) + "</label>").join("");
  }

  function openItemDialog(item) {
    editingId = item ? item.id : null;
    el.dialogTitle.textContent = item ? "تعديل صنف" : "إضافة صنف";
    el.itemCat.innerHTML = state.categories.map((c) =>
      '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name_ar || c.name_en) + "</option>").join("");

    const f = el.itemForm;
    f.reset();
    f.category.value = item ? item.category : (state.categories[0] ? state.categories[0].id : "");
    f.price.value = item ? item.price : "";
    f.name_ar.value = item ? item.name_ar || "" : "";
    f.name_en.value = item ? item.name_en || "" : "";
    f.desc_ar.value = item ? item.desc_ar || "" : "";
    f.desc_en.value = item ? item.desc_en || "" : "";
    f.image.value = item ? item.image || "" : "";
    f.emoji.value = item ? item.emoji || "" : "";
    f.available.checked = item ? item.available !== false : true;

    el.tagChecks.querySelectorAll("input").forEach((c) => {
      c.checked = !!(item && (item.tags || []).indexOf(c.value) !== -1);
    });
    el.allergenChecks.querySelectorAll("input").forEach((c) => {
      c.checked = !!(item && (item.allergens || []).indexOf(c.value) !== -1);
    });

    el.dialog.showModal();
  }

  el.itemForm.addEventListener("submit", (e) => {
    if (e.submitter && e.submitter.value === "cancel") return;
    e.preventDefault();
    const f = el.itemForm;
    const tags = Array.from(el.tagChecks.querySelectorAll("input:checked")).map((c) => c.value);
    const allergens = Array.from(el.allergenChecks.querySelectorAll("input:checked")).map((c) => c.value);

    const payload = {
      category: f.category.value,
      price: Number(f.price.value) || 0,
      name_ar: f.name_ar.value.trim(),
      name_en: f.name_en.value.trim(),
      desc_ar: f.desc_ar.value.trim(),
      desc_en: f.desc_en.value.trim(),
      image: f.image.value.trim(),
      emoji: f.emoji.value.trim(),
      available: f.available.checked,
      tags: tags,
      allergens: allergens
    };

    if (editingId) {
      const item = state.items.find((i) => i.id === editingId);
      Object.assign(item, payload);
    } else {
      state.items.push(Object.assign({ id: uid("item") }, payload));
    }

    save();
    el.dialog.close();
    renderItems();
    toast(editingId ? "تم تعديل الصنف" : "تمت إضافة الصنف");
    editingId = null;
  });

  $("#addItemBtn").addEventListener("click", () => openItemDialog(null));
  el.filterCat.addEventListener("change", renderItems);

  let searchTimer = null;
  el.filterText.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderItems, 120);
  });

  /* ---------- categories ---------- */
  function renderCats() {
    el.catsList.innerHTML = state.categories.map((cat, idx) => (
      '<div class="row cat-row">' +
        '<input class="emoji-in" data-cat="' + cat.id + '" data-field="emoji" type="text" maxlength="4" value="' + escapeHtml(cat.emoji || "") + '">' +
        '<div class="names">' +
          '<input data-cat="' + cat.id + '" data-field="name_ar" type="text" value="' + escapeHtml(cat.name_ar || "") + '" placeholder="الاسم بالعربي">' +
          '<input data-cat="' + cat.id + '" data-field="name_en" type="text" dir="ltr" value="' + escapeHtml(cat.name_en || "") + '" placeholder="English name">' +
        "</div>" +
        '<div class="row-actions">' +
          '<button type="button" data-cat-act="up" data-id="' + cat.id + '">' + AR.up + "</button>" +
          '<button type="button" data-cat-act="down" data-id="' + cat.id + '">' + AR.down + "</button>" +
          '<button type="button" class="del" data-cat-act="del" data-id="' + cat.id + '">' + AR.del + "</button>" +
        "</div>" +
      "</div>"
    )).join("");
  }

  el.catsList.addEventListener("input", (e) => {
    const input = e.target.closest("input[data-cat]");
    if (!input) return;
    const cat = state.categories.find((c) => c.id === input.dataset.cat);
    if (!cat) return;
    cat[input.dataset.field] = input.value;
    save();
    renderChrome();
    if (input.dataset.field !== "emoji") renderItems();
  });

  el.catsList.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cat-act]");
    if (!btn) return;
    const id = btn.dataset.id;
    const idx = state.categories.findIndex((c) => c.id === id);
    if (idx === -1) return;

    if (btn.dataset.catAct === "del") {
      const count = state.items.filter((i) => i.category === id).length;
      const msg = count ? AR.confirmDeleteCat + " (" + count + " صنف)" : AR.confirmDeleteCat;
      if (!confirm(msg)) return;
      state.categories.splice(idx, 1);
      state.items = state.items.filter((i) => i.category !== id);
      save(); renderCats(); renderItems(); return;
    }

    const swapIdx = btn.dataset.catAct === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= state.categories.length) return;
    const tmp = state.categories[idx];
    state.categories[idx] = state.categories[swapIdx];
    state.categories[swapIdx] = tmp;
    save(); renderCats(); renderItems();
  });

  $("#addCatBtn").addEventListener("click", () => {
    state.categories.push({ id: uid("cat"), name_ar: "قسم جديد", name_en: "New section", emoji: "🍽️" });
    save(); renderCats(); renderItems();
    toast("تمت إضافة قسم — غيّر اسمه من الخانة");
  });

  /* ---------- restaurant info ---------- */
  function renderInfo() {
    const r = state.restaurant;
    Array.from(el.infoForm.elements).forEach((input) => {
      if (!input.name) return;
      input.value = r[input.name] != null ? r[input.name] : "";
    });
  }

  el.infoForm.addEventListener("input", (e) => {
    const input = e.target;
    if (!input.name) return;
    state.restaurant[input.name] = input.value;
    save();
    renderChrome();
  });

  /* ---------- qr ---------- */
  function currentQrLink() {
    const base = el.qrBase.value.trim() || location.origin + "/";
    const table = el.qrTable.value.trim();
    try {
      const url = new URL(base);
      if (table) url.searchParams.set("table", table);
      return url.toString();
    } catch (err) {
      return base;
    }
  }

  function drawQr() {
    const link = currentQrLink();
    const cell = Number(el.qrSize.value) || 9;
    const qr = qrcode(0, "M");
    qr.addData(link);
    qr.make();

    const count = qr.getModuleCount();
    const margin = 4;
    const size = (count + margin * 2) * cell;
    const canvas = el.qrCanvas;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#20140f";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.isDark(row, col)) {
          ctx.fillRect((col + margin) * cell, (row + margin) * cell, cell, cell);
        }
      }
    }

    const table = el.qrTable.value.trim();
    el.qrTableLabel.textContent = table ? AR.table + " " + table + " · " + AR.qrHint : AR.qrHint;
    el.qrLink.textContent = link;
  }

  el.qrBase.value = location.origin + "/";
  ["#qrMake"].forEach((sel) => $(sel).addEventListener("click", drawQr));
  el.qrTable.addEventListener("input", drawQr);
  el.qrSize.addEventListener("change", drawQr);
  el.qrBase.addEventListener("change", drawQr);

  $("#qrDownload").addEventListener("click", () => {
    const table = el.qrTable.value.trim();
    el.qrCanvas.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "qr-menu" + (table ? "-table-" + table : "") + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    }, "image/png");
  });

  $("#qrPrint").addEventListener("click", () => window.print());

  /* ---------- data actions ---------- */
  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "menu.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  });

  $("#importFile").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data.restaurant || !Array.isArray(data.categories) || !Array.isArray(data.items)) throw new Error("bad shape");
        state = data;
        save(); renderAll(); toast("تم استيراد المنيو");
      } catch (err) {
        toast(AR.badFile);
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  $("#resetBtn").addEventListener("click", () => {
    if (!confirm("هترجع كل حاجة للبيانات التجريبية الأصلية. متأكد؟")) return;
    MenuStore.reset();
    state = MenuStore.load();
    renderAll();
    toast(AR.reset);
  });

  /* ---------- tabs ---------- */
  el.tabs.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-tab]");
    if (!btn) return;
    activeTab = btn.dataset.tab;
    el.tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    document.querySelectorAll(".panel").forEach((p) => {
      const isActive = p.id === "panel-" + activeTab;
      if (p.classList.contains("data-panel")) return;
      p.hidden = !isActive;
    });
    if (activeTab === "qr") drawQr();
  });

  function renderAll() {
    renderChrome();
    renderItems();
    renderCats();
    renderInfo();
    drawQr();
  }

  fillChecks();
  renderAll();

  function applyHashTab() {
    const hashTab = (location.hash || "").replace("#", "");
    if (["items", "cats", "info", "qr"].indexOf(hashTab) === -1) return;
    const btn = el.tabs.querySelector('button[data-tab="' + hashTab + '"]');
    if (btn) btn.click();
  }
  applyHashTab();
  window.addEventListener("hashchange", applyHashTab);
})();
