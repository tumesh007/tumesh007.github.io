(() => {
  "use strict";

  const HOME_URL = "https://tumesh007.github.io/";

  function addHomeLink() {
    if (!document.body || document.querySelector("[data-tumesh-home-link]")) return;

    if (!document.querySelector("link[data-tumesh-home-link-styles]")) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "https://tumesh007.github.io/home-link.css";
      stylesheet.dataset.tumeshHomeLinkStyles = "";
      document.head.append(stylesheet);
    }

    let footer = document.querySelector("footer");
    if (!footer) {
      footer = document.createElement("footer");
      footer.className = "tumesh-home-footer";
      document.body.append(footer);
    }

    const slot = document.createElement("div");
    slot.className = "tumesh-home-link-slot";
    slot.dataset.tumeshHomeLink = "";

    const link = document.createElement("a");
    link.className = "tumesh-home-link";
    link.href = HOME_URL;
    link.textContent = "Home";
    link.setAttribute("aria-label", "Visit Tumesh's home page");

    slot.append(link);
    footer.append(slot);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addHomeLink, { once: true });
  } else {
    addHomeLink();
  }
})();
