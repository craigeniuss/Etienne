(function () {
  "use strict";

  var site = window.ETIENNE_SITE || {};
  var template = document.getElementById("lead-form-template");
  if (!template) return;

  var endpoint =
    "https://formsubmit.co/ajax/" + (site.email || "thecolletteteam@gmail.com");
  var autoresponse =
    "Thank you for your interest in Étienne at Deer Creek Meadows in Provo Canyon.\n\n" +
    "Lot map: " + (site.siteUrl || "") + "/" + (site.platMapPath || "images/plat-map.png") + "\n" +
    "Photo gallery: " + (site.siteUrl || "") + "/" + (site.galleryHash || "#gallery") + "\n\n" +
    "Craig Collette at Equity Real Estate will follow up shortly. Call or text " +
    (site.phoneDisplay || "801-864-1655") + ".";

  function lotOptions() {
    var lots = window.ETIENNE_LOTS || [];
    var html = '<option value="">Preferred lot (optional)</option>';
    lots.forEach(function (lot) {
      html += '<option value="' + lot.id + '">Lot ' + lot.id + " · " + lot.acres + " acres</option>";
    });
    return html;
  }

  function uniqueIds(form, index) {
    form.querySelectorAll("[id]").forEach(function (el) {
      var next = el.id + "-" + index;
      var label = form.querySelector('label[for="' + el.id + '"]');
      el.id = next;
      if (label) label.setAttribute("for", next);
    });
  }

  document.querySelectorAll("[data-lead-slot]").forEach(function (slot, index) {
    var fragment = template.content.cloneNode(true);
    var form = fragment.querySelector("form");
    var intent = slot.getAttribute("data-intent") || "Get Lot Pricing & Availability";
    var heading = fragment.querySelector("[data-lead-heading]");
    var submit = fragment.querySelector("[data-lead-submit]");
    var select = fragment.querySelector("[data-lot-select]");
    if (heading) heading.textContent = slot.getAttribute("data-heading") || intent;
    if (submit) submit.textContent = slot.getAttribute("data-submit") || intent;
    var intentInput = form.querySelector("[name=intent]");
    if (intentInput) intentInput.value = intent;
    if (select) select.innerHTML = lotOptions();
    uniqueIds(form, index);
    slot.appendChild(fragment);
  });

  function setLot(id) {
    if (!id) return;
    document.querySelectorAll("[data-lot-select]").forEach(function (sel) {
      var match = Array.prototype.some.call(sel.options, function (opt) {
        return opt.value === id;
      });
      if (match) sel.value = id;
    });
  }

  function openDialog(intent, lotId) {
    var dialog = document.getElementById("leadDialog");
    if (!dialog) return;
    var form = dialog.querySelector("form");
    if (!form) return;
    var intentInput = form.querySelector("[name=intent]");
    var heading = form.querySelector("[data-lead-heading]");
    var submit = form.querySelector("[data-lead-submit]");
    if (intentInput) intentInput.value = intent;
    if (heading) heading.textContent = intent;
    if (submit) submit.textContent = intent;
    setLot(lotId);
    if (typeof dialog.showModal === "function") dialog.showModal();
    var name = form.querySelector("[name=name]");
    if (name) name.focus();
  }

  document.addEventListener("etienne:lot", function (event) {
    if (event.detail && event.detail.id) setLot(event.detail.id);
  });

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-open-lead]");
    if (opener) {
      event.preventDefault();
      openDialog(
        opener.getAttribute("data-intent") || "Get Lot Pricing & Availability",
        opener.getAttribute("data-lot") || opener.getAttribute("data-lot-tour") || ""
      );
      return;
    }
    if (event.target.closest("[data-close-lead]")) {
      var dialog = document.getElementById("leadDialog");
      if (dialog && dialog.open) dialog.close();
    }
  });

  var dialog = document.getElementById("leadDialog");
  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function digits(value) {
    return String(value || "").replace(/\D/g, "");
  }

  function showError(form, message) {
    var el = form.querySelector("[data-form-error]");
    if (!el) return;
    el.hidden = !message;
    el.textContent = message || "";
  }

  function trackLead(intent, lot) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "generate_lead", lead_intent: intent, lot_number: lot || "" });
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { event_label: intent, lot_number: lot || "" });
    }
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", { content_name: intent, content_category: lot || "general" });
    }
  }

  function goThankYou(intent) {
    var url = "thank-you.html?intent=" + encodeURIComponent(intent || "inquiry");
    window.location.href = url;
  }

  function fallbackPost(payload) {
    var form = document.createElement("form");
    form.method = "POST";
    form.action = "https://formsubmit.co/" + (site.email || "thecolletteteam@gmail.com");
    var next = location.origin + "/thank-you.html?intent=" + encodeURIComponent(payload.intent || "inquiry");
    payload._next = next;
    Object.keys(payload).forEach(function (key) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = payload[key];
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form.classList || !form.classList.contains("lead-form")) return;
    event.preventDefault();

    var honey = form.querySelector("[name=_honey]");
    if (honey && honey.value) {
      goThankYou("inquiry");
      return;
    }

    var name = (form.querySelector("[name=name]").value || "").trim();
    var phone = (form.querySelector("[name=phone]").value || "").trim();
    var email = (form.querySelector("[name=email]").value || "").trim();
    var lot = form.querySelector("[name=lot]").value;
    var method = form.querySelector("[name=contact_method]").value;
    var intent = form.querySelector("[name=intent]").value || "Get Lot Pricing & Availability";
    var consent = form.querySelector("[name=consent]").checked;

    if (name.length < 2) {
      showError(form, "Please enter your name.");
      form.querySelector("[name=name]").focus();
      return;
    }
    if (digits(phone).length < 10) {
      showError(form, "Please enter a phone number with area code.");
      form.querySelector("[name=phone]").focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(form, "Please enter a valid email address.");
      form.querySelector("[name=email]").focus();
      return;
    }
    if (!consent) {
      showError(form, "Please agree to be contacted so we can send pricing and the lot map.");
      form.querySelector("[name=consent]").focus();
      return;
    }

    showError(form, "");
    var submit = form.querySelector("[type=submit]");
    var original = submit.textContent;
    submit.disabled = true;
    submit.textContent = "Sending…";

    var payload = {
      name: name,
      phone: phone,
      email: email,
      lot: lot || "Not specified",
      contact_method: method || "No preference",
      intent: intent,
      page_url: location.href,
      consent: "Yes — phone, text, or email",
      _subject: "New lead (" + intent + ") — Étienne at Deer Creek Meadows",
      _template: "table",
      _captcha: "false",
      _autoresponse: autoresponse
    };

    trackLead(intent, lot);

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Lead request failed");
        return res.json();
      })
      .then(function (data) {
        if (data && data.success === false) throw new Error("Lead rejected");
        goThankYou(intent);
      })
      .catch(function () {
        fallbackPost(payload);
      });

    window.setTimeout(function () {
      if (document.body.contains(submit)) {
        submit.disabled = false;
        submit.textContent = original;
      }
    }, 8000);
  });
})();
