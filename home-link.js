(() => {
  "use strict";

  const HOME_URL = "https://tumesh007.github.io/";
  const SIDEBAR_HOME_LINK_PATHS = new Set([
    "/piggy-bank-customizer",
    "/safety-razor-holder-customizer",
  ]);

  function addHomeLink() {
    if (!document.body || document.querySelector("[data-tumesh-home-link]")) return;

    if (!document.querySelector("link[data-tumesh-home-link-styles]")) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://tumesh007.github.io/home-link.css";
      stylesheet.dataset.tumeshHomeLinkStyles = "";
      document.head.append(stylesheet);
    }

    const footer = document.createElement("footer");
    footer.className = "tumesh-home-footer";
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const sidebar = SIDEBAR_HOME_LINK_PATHS.has(path)
      ? document.getElementById("sidebar")
      : null;
    if (sidebar) footer.classList.add("tumesh-home-footer--sidebar");
    footer.style.position = sidebar ? "static" : "fixed";
    if (!sidebar) {
      Object.assign(footer.style, {
        right: "0",
        bottom: "0",
        left: "0",
        zIndex: "9999",
        pointerEvents: "none",
      });
    }

    const link = document.createElement("a");
    link.className = "tumesh-home-link";
    link.dataset.tumeshHomeLink = "";
    link.href = HOME_URL;
    link.textContent = "Home";
    link.setAttribute("aria-label", "Visit Tumesh's home page");

    footer.append(link);
    (sidebar || document.body).append(footer);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addHomeLink, { once: true });
  } else {
    addHomeLink();
  }
})();
