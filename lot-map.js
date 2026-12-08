(function () {
  "use strict";

  var lots = window.ETIENNE_LOTS;
  if (!lots || !lots.length) return;

  var root = document.querySelector("[data-interactive-map]");
  if (!root) return;

  var listEl = root.querySelector("[data-lot-list]");
  var svgLotsEl = root.querySelector("[data-map-lots]");
  var canvasEl = root.querySelector(".interactive-map__canvas");
  var searchEl = root.querySelector("[data-lot-search]");
  var sortEl = root.querySelector("[data-lot-sort]");
  var priceMinEl = root.querySelector("[data-price-min]");
  var priceMaxEl = root.querySelector("[data-price-max]");
  var countEl = root.querySelector("[data-lot-count]");
  var detailEl = root.querySelector("[data-lot-detail]");
  var selectedLotInput = document.getElementById("selectedLot");

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var selectedId = null;
  var hoverId = null;
  var filtered = lots.slice();

  function fullAddress(lot) {
    return lot.address + ", " + lot.city + ", " + lot.state + " " + lot.zip;
  }

  function formatPrice(n) {
    return usd.format(n);
  }

  function polygonPoints(lot) {
    if (lot.mapPolygon) return lot.mapPolygon;
    var w = 3.2 + lot.acres * 2.8;
    var h = w * 0.85;
    var x = lot.mapX;
    var y = lot.mapY;
    var pts = [
      [x - w / 2, y - h / 2],
      [x + w / 2, y - h / 2],
      [x + w / 2, y + h / 2],
      [x - w / 2, y + h / 2]
    ];
    return pts.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
  }

  function updateClasses() {
    var interacting = hoverId !== null;
    root.classList.toggle("is-map-hovering", interacting);

    root.querySelectorAll("[data-lot-id]").forEach(function (el) {
      var id = el.getAttribute("data-lot-id");
      var isSel = id === selectedId;
      var isHov = id === hoverId;
      el.classList.toggle("is-selected", isSel);
      el.classList.toggle("is-hovered", isHov);
      el.classList.toggle("is-dimmed", interacting && !isHov && !isSel);
      if (el.classList.contains("lot-row")) {
        el.setAttribute("aria-current", isSel ? "true" : "false");
      }
    });
  }

  function setHover(id) {
    hoverId = id;
    updateClasses();
  }

  function clearHover() {
    hoverId = null;
    updateClasses();
  }

  function setSelected(id, opts) {
    opts = opts || {};
    selectedId = id;
    updateClasses();

    var lot = lots.find(function (l) { return l.id === id; });
    if (!lot) {
      if (detailEl) detailEl.hidden = true;
      return;
    }

    if (detailEl) {
      detailEl.hidden = false;
      detailEl.querySelector("[data-detail-id]").textContent = "Lot " + lot.id;
      detailEl.querySelector("[data-detail-address]").textContent = fullAddress(lot);
      detailEl.querySelector("[data-detail-acres]").textContent = lot.acres.toFixed(2) + " acres";
      detailEl.querySelector("[data-detail-price]").textContent = formatPrice(lot.price);
      var tourBtn = detailEl.querySelector("[data-detail-tour]");
      if (tourBtn) {
        tourBtn.setAttribute("data-lot-tour", lot.id);
        tourBtn.setAttribute("data-lot", lot.id);
      }
    }

    if (selectedLotInput) selectedLotInput.value = "Lot " + lot.id + " — " + fullAddress(lot);
    if (!opts.quiet) {
      document.dispatchEvent(new CustomEvent("etienne:lot", { detail: { id: lot.id } }));
    }

    if (opts.focusMap && canvasEl) {
      canvasEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function applyFilters() {
    var q = (searchEl && searchEl.value || "").trim().toLowerCase();
    var min = priceMinEl ? parseInt(priceMinEl.value, 10) || 0 : 0;
    var max = priceMaxEl ? parseInt(priceMaxEl.value, 10) || Infinity : Infinity;
    var sort = sortEl ? sortEl.value : "price-asc";

    filtered = lots.filter(function (lot) {
      if (lot.price < min || lot.price > max) return false;
      if (!q) return true;
      var hay = (lot.id + " " + lot.address + " " + lot.city).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    filtered.sort(function (a, b) {
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "acres-asc") return a.acres - b.acres;
      if (sort === "acres-desc") return b.acres - a.acres;
      if (sort === "id") return a.id.localeCompare(b.id, undefined, { numeric: true });
      return a.price - b.price;
    });

    render();
  }

  function bindLotPointer(el, lotId) {
    el.addEventListener("mouseenter", function () { setHover(lotId); });
    el.addEventListener("mouseleave", function () { clearHover(); });
    el.addEventListener("focus", function () { setHover(lotId); });
    el.addEventListener("blur", function () { clearHover(); });
  }

  function renderMapShape(lot) {
    var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "lot-shape-group");

    var poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    poly.setAttribute("class", "lot-shape");
    poly.setAttribute("data-lot-id", lot.id);
    poly.setAttribute("points", polygonPoints(lot));
    poly.setAttribute("tabindex", "0");
    poly.setAttribute("role", "button");
    poly.setAttribute(
      "aria-label",
      "Lot " + lot.id + ", " + lot.acres + " acres, " + formatPrice(lot.price) + ". " + lot.address
    );

    var label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "lot-shape__label");
    label.setAttribute("x", String(lot.mapX));
    label.setAttribute("y", String(lot.mapY));
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("dominant-baseline", "middle");
    label.textContent = lot.id;

    function activate() {
      setSelected(lot.id, { focusMap: false });
      var row = listEl && listEl.querySelector('.lot-row[data-lot-id="' + lot.id + '"]');
      if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    poly.addEventListener("click", activate);
    poly.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });

    bindLotPointer(poly, lot.id);
    g.appendChild(poly);
    g.appendChild(label);
    return g;
  }

  function statusLabel(lot) {
    var status = lot.status || "available";
    if (status === "sold") return "Sold";
    if (status === "reserved" || status === "under-contract") return "Reserved";
    return "Available";
  }

  function renderRow(lot) {
    var row = document.createElement("div");
    row.className = "lot-row";
    row.setAttribute("data-lot-id", lot.id);
    row.id = "map-lot-" + lot.id;
    row.innerHTML =
      '<button type="button" class="lot-row__select">' +
        '<span class="lot-row__id">Lot ' + lot.id + ' <span class="lot-status">' + statusLabel(lot) + "</span></span>" +
        '<span class="lot-row__meta">' + lot.acres.toFixed(2) + " acres · " + formatPrice(lot.price) + "</span>" +
        '<span class="lot-row__addr">' + lot.address + "</span>" +
        '<span class="lot-row__features">Gated homesite · Custom build</span>' +
      "</button>" +
      '<button type="button" class="btn btn-primary btn-sm lot-row__request" data-open-lead data-lot="' + lot.id + '" data-lot-tour="' + lot.id + '" data-intent="Request Details on This Lot">Request Details on This Lot</button>';

    row.querySelector(".lot-row__select").addEventListener("click", function () {
      setSelected(lot.id, { focusMap: true });
    });

    bindLotPointer(row, lot.id);
    return row;
  }

  function render() {
    var availableCount = lots.filter(function (lot) {
      return (lot.status || "available") !== "sold";
    }).length;
    document.querySelectorAll("[data-lots-remaining]").forEach(function (el) {
      el.textContent = String(availableCount);
    });
    if (countEl) countEl.textContent = String(filtered.length);
    if (!listEl || !svgLotsEl) return;

    listEl.innerHTML = "";
    svgLotsEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = '<p class="lot-list-empty">No lots match your filters. Try adjusting price or search.</p>';
      return;
    }

    filtered.forEach(function (lot) {
      listEl.appendChild(renderRow(lot));
      svgLotsEl.appendChild(renderMapShape(lot));
    });

    if (selectedId && filtered.some(function (l) { return l.id === selectedId; })) {
      setSelected(selectedId, { quiet: true });
    } else if (filtered.length) {
      setSelected(filtered[0].id, { quiet: true });
    }
  }

  if (searchEl) searchEl.addEventListener("input", applyFilters);
  if (sortEl) sortEl.addEventListener("change", applyFilters);
  if (priceMinEl) priceMinEl.addEventListener("change", applyFilters);
  if (priceMaxEl) priceMaxEl.addEventListener("change", applyFilters);

  if (canvasEl) {
    canvasEl.addEventListener("mouseleave", clearHover);
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-lot-tour]");
    if (t && t.getAttribute("data-lot-tour")) {
      setSelected(t.getAttribute("data-lot-tour"));
    }
  });

  applyFilters();
})();