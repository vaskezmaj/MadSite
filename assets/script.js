/* ===========================================================
   Madd Enterprise LLC — site interactions
   =========================================================== */
(function () {
  "use strict";

  /* ---- Footer year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- Mobile nav toggle ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Booking form ---- */
  var form = document.getElementById("bookForm");
  if (!form) return;

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setInvalid(field, bad) {
    if (!field) return;
    field.classList.toggle("invalid", bad);
  }

  function fieldOf(input) {
    return input ? input.closest(".field") : null;
  }

  function validate() {
    var ok = true;
    var first = form.firstName, last = form.lastName, email = form.email,
        phone = form.phone, service = form.service, consent = form.consent;

    var firstBad = !first.value.trim();
    setInvalid(fieldOf(first), firstBad); if (firstBad) ok = false;

    var lastBad = !last.value.trim();
    setInvalid(fieldOf(last), lastBad); if (lastBad) ok = false;

    var emailBad = !emailRe.test(email.value.trim());
    setInvalid(fieldOf(email), emailBad); if (emailBad) ok = false;

    var phoneBad = phone.value.replace(/[^0-9]/g, "").length < 6;
    setInvalid(fieldOf(phone), phoneBad); if (phoneBad) ok = false;

    var serviceBad = !service.value;
    setInvalid(fieldOf(service), serviceBad); if (serviceBad) ok = false;

    if (!consent.checked) ok = false;

    return ok;
  }

  /* live-clear errors as the user fixes them */
  ["firstName", "lastName", "email", "phone", "service"].forEach(function (n) {
    var el = form[n];
    if (el) el.addEventListener("input", function () { setInvalid(fieldOf(el), false); });
    if (el && el.tagName === "SELECT") el.addEventListener("change", function () { setInvalid(fieldOf(el), false); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validate()) {
      var firstInvalid = form.querySelector(".field.invalid");
      if (firstInvalid) firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
      if (!form.consent.checked) form.consent.focus();
      return;
    }

    /* Collect submission */
    var lead = {
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      company: form.company.value.trim(),
      service: form.service.value,
      message: form.message.value.trim(),
      submittedAt: new Date().toISOString()
    };

    /*
      Persist the lead locally so the Thank-You page can confirm it and
      so a CRM integration can pick it up later. Replace this block with a
      real POST to your CRM / webhook endpoint when the backend is ready:

      fetch("https://your-crm-endpoint.example/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead)
      });
    */
    try {
      localStorage.setItem("madd_lead", JSON.stringify(lead));
      var all = JSON.parse(localStorage.getItem("madd_leads") || "[]");
      all.push(lead);
      localStorage.setItem("madd_leads", JSON.stringify(all));
    } catch (err) { /* storage unavailable — proceed anyway */ }

    /* UX: show submitting state, then go to confirmation */
    var btn = document.getElementById("submitBtn");
    if (btn) { btn.textContent = "Submitting…"; btn.disabled = true; }

    setTimeout(function () {
      window.location.href = "thank-you.html";
    }, 600);
  });
})();
