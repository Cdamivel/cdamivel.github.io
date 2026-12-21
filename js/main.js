(function () {
  // Menú móvil accesible
  var navToggle = document.querySelector("[data-nav-toggle]");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });
  }

  // Filtro de noticias por categoría (noticias.html)
  var filterButtons = document.querySelectorAll("[data-filter]");
  var newsCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && newsCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        newsCards.forEach(function (card) {
          var match = cat === "todas" || card.getAttribute("data-category") === cat;
          card.style.display = match ? "" : "none";
        });
      });
    });
  }


  // Detalle de noticia: al pinchar una tarjeta se entra en la noticia extensa
  var detailCards = document.querySelectorAll("[data-news-detail]");
  if (detailCards.length) {
    var filterBar = document.querySelector(".filter-bar");
    function applyNewsDetail() {
      var id = window.location.hash.replace("#", "");
      var target = null;
      detailCards.forEach(function (c) { if (c.id === id) target = c; });
      newsCards.forEach(function (card) {
        var isTarget = card === target;
        card.classList.toggle("is-news-detail", isTarget);
        card.style.display = (!target || isTarget) ? "" : "none";
        var full = card.querySelector(".news-full");
        var summary = card.querySelector(".news-summary");
        var readMore = card.querySelector(".news-read-more");
        var back = card.querySelector(".news-back");
        if (full) full.hidden = !isTarget;
        if (summary) summary.hidden = isTarget;
        if (readMore) readMore.hidden = isTarget;
        if (back) back.hidden = !isTarget;
      });
      if (filterBar) filterBar.style.display = target ? "none" : "";
      if (target) window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", applyNewsDetail);
    applyNewsDetail();
  }

  // Lightbox accesible (galeria.html)
  var lightbox = document.getElementById("gallery-lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector(".lightbox-img");
    var lbCaption = lightbox.querySelector(".lightbox-caption");
    var lbClose = lightbox.querySelector(".lightbox-close");
    var lastTrigger = null;

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lbImg.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll("[data-lightbox-src]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        lastTrigger = trigger;
        lbImg.src = trigger.getAttribute("data-lightbox-src");
        lbImg.alt = trigger.getAttribute("data-lightbox-alt") || "Foto del CD Amivel Reyes Gutiérrez";
        if (lbCaption) lbCaption.textContent = "";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        lbClose.focus();
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
})();
