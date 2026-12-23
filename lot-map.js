(function () {
  "use strict";

  var lots = window.ETIENNE_LOTS;
  if (!lots || !lots.length) return;

  var root = document.querySelector("[data-interactive-map]");
  if (!root) return;

  var listEl = root.querySelector("[data-lot-list]");
  var searchEl = root.querySelector("[data-lot-search]");
  var sortEl = root.querySelector("[data-lot-sort]");
  var priceMinEl = root.querySelector("[data-price-min]");
  var priceMaxEl = root.querySelector("[data-price-max]");
  var countEl = root.querySelector("[data-lot-count]");
  var detailEl = root.querySelector("[data-lot-detail]");
  var selectedLotInput = document.getElementById("selectedLot");

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var selectedId = null;
  var filtered = lots.slice();

  function fullAddress(lot) {
    return lot.address + ", " + lot.city + ", " + lot.state + " " + lot.zip;
  }

  function formatPrice(n) {
    return usd.format(n);
  }

  function setSelected(id) {
    selectedId = id;

    root.querySelectorAll(".lot-row").forEach(function (el) {
      var isSel = el.getAttribute("data-lot-id") === selectedId;
      el.classList.toggle("is-selected", isSel);
      el.setAttribute("aria-current", isSel ? "true" : "false");
    });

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
    }

    if (selectedLotInput) selectedLotInput.value = "Lot " + lot.id + " — " + fullAddress(lot);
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
    row.setAttribute("role", "option");
    row.innerHTML =
      '<button type="button" class="lot-row__select">' +
        '<span class="lot-row__id">Lot ' + lot.id + ' <span class="lot-status">' + statusLabel(lot) + "</span></span>" +
        '<span class="lot-row__meta">' + lot.acres.toFixed(2) + " acres · " + formatPrice(lot.price) + "</span>" +
        '<span class="lot-row__addr">' + lot.address + "</span>" +
        '<span class="lot-row__features">Gated homesite · Custom build</span>' +
      "</button>";

    row.querySelector(".lot-row__select").addEventListener("click", function () {
      setSelected(lot.id);
    });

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
    if (!listEl) return;

    listEl.innerHTML = "";

    if (!filtered.length) {
      listEl.innerHTML = '<p class="lot-list-empty">No lots match your filters. Try adjusting price or search.</p>';
      return;
    }

    filtered.forEach(function (lot) {
      listEl.appendChild(renderRow(lot));
    });

    if (selectedId && filtered.some(function (l) { return l.id === selectedId; })) {
      setSelected(selectedId);
    } else if (filtered.length) {
      setSelected(filtered[0].id);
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

  if (searchEl) searchEl.addEventListener("input", applyFilters);
  if (sortEl) sortEl.addEventListener("change", applyFilters);
  if (priceMinEl) priceMinEl.addEventListener("change", applyFilters);
  if (priceMaxEl) priceMaxEl.addEventListener("change", applyFilters);

  applyFilters();
})();
