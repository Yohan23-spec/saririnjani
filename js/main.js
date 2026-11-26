(() => {
  const data = window.homestayData || {};
  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", "\"": "&quot;"
  })[character]);

  function bookingButton(className = "button") {
    if (!data.bookingUrl) {
      return `<span class="${className}" aria-disabled="true" title="Masukkan tautan Booking.com resmi di js/data.js">Booking.com segera tersedia</span>`;
    }
    return `<a class="${className}" href="${escapeHtml(data.bookingUrl)}" target="_blank" rel="noopener">Cek ketersediaan</a>`;
  }

  function whatsappButton(className = "button") {
    if (!data.whatsappNumber) {
      return `<span class="${className}" aria-disabled="true" title="Masukkan nomor WhatsApp resmi di js/data.js">WhatsApp segera tersedia</span>`;
    }
    const message = encodeURIComponent(data.whatsappMessage || "Halo, saya ingin menanyakan ketersediaan kamar.");
    return `<a class="${className}" href="https://wa.me/${encodeURIComponent(data.whatsappNumber)}?text=${message}" target="_blank" rel="noopener">Hubungi via WhatsApp</a>`;
  }

  const setText = (selector, value, fallback) => {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value || fallback;
    });
  };

  setText("[data-property-name]", data.name, "Nama Homestay");
  setText("[data-property-description]", data.description, "Profil, cerita, dan pengalaman menginap homestay ini sedang disiapkan.");
  setText("[data-address]", data.address, "Alamat belum tersedia");
  setText("[data-email]", data.email, "Email belum tersedia");
  document.querySelectorAll("[data-map-button]").forEach((element) => {
    element.innerHTML = data.mapUrl
      ? `<a class="button button--outline" href="${escapeHtml(data.mapUrl)}" target="_blank" rel="noopener">Buka Google Maps</a>`
      : `<span class="button button--outline" aria-disabled="true">Peta segera tersedia</span>`;
  });
  document.querySelectorAll("[data-booking-button]").forEach((element) => {
    element.innerHTML = bookingButton(element.dataset.buttonClass || "button");
  });
  document.querySelectorAll("[data-whatsapp-button]").forEach((element) => {
    element.innerHTML = whatsappButton(element.dataset.buttonClass || "button");
  });
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const visual = lightbox.querySelector(".lightbox-visual");
    const title = lightbox.querySelector(".lightbox-title");
    const close = lightbox.querySelector(".lightbox-close");
    let trigger;
    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      document.body.classList.remove("lightbox-open");
      if (trigger) trigger.focus();
    };
    document.querySelectorAll("[data-lightbox]").forEach((item) => {
      item.addEventListener("click", () => {
        trigger = item;
        const label = item.dataset.lightbox;
        const image = item.querySelector("img");
        title.textContent = label;
        if (image) {
          visual.innerHTML = `<img src="${escapeHtml(image.currentSrc || image.src)}" alt="${escapeHtml(image.alt || label)}"><p class="lightbox-title"></p>`;
          visual.querySelector(".lightbox-title").textContent = label;
          visual.style.background = "";
        } else {
          visual.innerHTML = '<p class="lightbox-title"></p>';
          visual.querySelector(".lightbox-title").textContent = label;
          visual.style.background = getComputedStyle(item).background;
        }
        lightbox.classList.add("is-open");
        document.body.classList.add("lightbox-open");
        close.focus();
      });
    });
    close.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox(); });
  }
})();
