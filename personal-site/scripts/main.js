(function () {
  const DEFAULT_LANG = "zh";
  const supported = new Set(["zh", "en"]);
  const stored = localStorage.getItem("site-lang");
  const initial = supported.has(stored) ? stored : DEFAULT_LANG;

  function applyLanguage(lang) {
    const active = supported.has(lang) ? lang : DEFAULT_LANG;
    document.documentElement.dataset.lang = active;
    document.documentElement.lang = active === "zh" ? "zh-CN" : "en";
    localStorage.setItem("site-lang", active);

    document.querySelectorAll("[data-lang-button]").forEach((button) => {
      const pressed = button.dataset.langButton === active;
      button.setAttribute("aria-pressed", String(pressed));
    });

    document.querySelectorAll("[data-title-zh]").forEach((node) => {
      const title = active === "zh" ? node.dataset.titleZh : node.dataset.titleEn;
      if (title) document.title = title;
    });
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang-button]");
    if (!button) return;
    applyLanguage(button.dataset.langButton);
  });

  applyLanguage(initial);
})();
