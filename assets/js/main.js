// Menu, header and analytics for the site. Styles come from Forty by HTML5 UP (html5up.net/license).

(() => {
  const body = document.body, wrapper = document.getElementById("wrapper"), menu = document.getElementById("menu");
  const header = document.getElementById("header"), banner = document.getElementById("banner");
  const opener = header.querySelector('a[href="#menu"]');

  // Menu
  const show = (open) => {
    if (open === body.classList.contains("is-menu-visible")) return;
    body.classList.toggle("is-menu-visible", open);
    opener.setAttribute("aria-expanded", open);
    wrapper.inert = open;
    (open ? menu.querySelector("a") : opener).focus({ preventScroll: true });
  };
  opener.setAttribute("role", "button");
  opener.setAttribute("aria-expanded", "false");
  opener.addEventListener("click", (e) => { e.preventDefault(); show(true); });
  opener.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); show(true); } });
  menu.addEventListener("click", (e) => {
    if (e.target.closest(".inner")) return;
    e.preventDefault();
    show(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") show(false); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) show(false); });

  // Email: tapping it opens a new message. The address is put together here to keep it away from spam bots.
  const mail = document.querySelector(".contact-method .email"), link = document.createElement("a");
  link.href = "mailto:" + mail.textContent.trim().replaceAll("[DOT]", ".").replace("[AT]", "@");
  link.append(...mail.childNodes);
  mail.append(link);

  // Header: see-through over the banner, solid below it
  new IntersectionObserver(([entry]) => {
    header.classList.toggle("alt", entry.isIntersecting);
    header.classList.toggle("reveal", !entry.isIntersecting);
  }, { rootMargin: `-${header.offsetHeight + 10}px 0px 0px 0px` }).observe(banner);

  // Google Analytics: live site only, no cookies in Europe
  if (location.hostname === "chamikasudusinghe.net") {
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", region: ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"] });
    gtag("js", new Date());
    gtag("config", "G-D7B5ZD9TMY");
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=G-D7B5ZD9TMY";
    document.head.append(tag);
  }
})();
