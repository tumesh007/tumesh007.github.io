(() => {
  "use strict";

  const HOME_URL = "https://tumesh007.github.io/";
  const EMBED_TARGETS = new Map([
    ["/phone-wall-clock-enclosure-generator", {
      selector: "header > div:last-child",
      kind: "inline",
    }],
    ["/phone-wall-clock-enclosure-generator/clock.html", {
      selector: "footer.hud-element > span:last-child",
      kind: "inline",
    }],
    ["/piggy-bank-customizer", { selector: "#sidebar", kind: "sidebar" }],
    ["/boAt-PB331-Galaxy-S25-Dock", { selector: ".sidebar", kind: "sidebar" }],
    ["/Shaving-Bowl", { selector: ".sidebar", kind: "sidebar" }],
    ["/3d-desk-name-plate", { selector: "#sidebar", kind: "sidebar" }],
    ["/IdCardPrinter", { selector: ".top-actions", kind: "inline" }],
    ["/arduino-multifunction-shield-case", {
      selector: ".header-actions",
      kind: "inline",
    }],
    ["/cufflinks-customizer", { selector: ".sidebar", kind: "sidebar" }],
    ["/metric-fastener-workbench", { selector: ".controls", kind: "panel" }],
    ["/plate-forge", { selector: ".topbar-right", kind: "inline" }],
    ["/safety-razor-holder-customizer", { selector: "#sidebar", kind: "sidebar" }],
    ["/parametric-name-keyring", { selector: "#sidebar", kind: "sidebar" }],
    ["/Pdf-Redactor", { selector: ".header-actions", kind: "inline" }],
    ["/Longbook-Merger", { selector: ".header-actions", kind: "inline" }],
    ["/ckyc-image-merger", { selector: ".topbar-inner", kind: "inline" }],
    ["/ckyc-dms-scanner", { selector: ".status-badges", kind: "inline" }],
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

    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const embedConfig = EMBED_TARGETS.get(path);
    const embedTarget = embedConfig && document.querySelector(embedConfig.selector);
    const link = document.createElement("a");
    link.className = "tumesh-home-link";
    link.dataset.tumeshHomeLink = "";
    link.href = HOME_URL;
    link.textContent = "Home";
    link.setAttribute("aria-label", "Visit Tumesh's home page");

    if (embedTarget) {
      if (embedConfig.kind !== "inline") {
        link.classList.add(`tumesh-home-link--${embedConfig.kind}`);
      }
      embedTarget.append(link);
      return;
    }

    const footer = document.createElement("footer");
    footer.className = "tumesh-home-footer";
    footer.style.position = "fixed";
    Object.assign(footer.style, {
      right: "0",
      bottom: "0",
      left: "0",
      zIndex: "9999",
      pointerEvents: "none",
    });
    footer.append(link);
    document.body.append(footer);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addHomeLink, { once: true });
  } else {
    addHomeLink();
  }
})();
