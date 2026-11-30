(() => {
  const root = document.documentElement;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
    try { localStorage.setItem("theme", theme); } catch {}
  };
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const themeButton = target.closest("[data-theme-toggle]");
    if (themeButton) {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
      return;
    }
    const menuButton = target.closest("[data-mobile-menu-button]");
    if (menuButton) {
      const menu = document.querySelector("[data-mobile-menu]");
      if (!menu) return;
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("overflow-hidden", open);
      document.querySelectorAll("[data-mobile-menu-button]").forEach((button) => button.setAttribute("aria-expanded", String(open)));
      return;
    }
    const projectFilter = target.closest("[data-project-filter] button[data-filter]");
    if (projectFilter) {
      const filter = projectFilter.dataset.filter || "all";
      const group = projectFilter.closest("[data-project-filter]");
      const grid = document.querySelector("[data-project-grid]");
      const empty = document.querySelector("[data-empty]");
      group?.querySelectorAll("button[data-filter]").forEach((button) => {
        const active = button === projectFilter;
        button.setAttribute("aria-selected", String(active));
        button.classList.toggle("is-active", active);
      });
      let shown = 0;
      grid?.querySelectorAll("[data-category]").forEach((card) => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.hidden = !visible;
        if (visible) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      return;
    }
    const blogFilter = target.closest("[data-blog-filter] button[data-filter]");
    if (blogFilter) {
      const filter = blogFilter.dataset.filter || "all";
      const group = blogFilter.closest("[data-blog-filter]");
      group?.querySelectorAll("button[data-filter]").forEach((button) => {
        const active = button === blogFilter;
        button.setAttribute("aria-selected", String(active));
        button.classList.toggle("is-active", active);
      });
      document.querySelectorAll(".all-posts ul > li").forEach((item) => {
        const visible = filter === "all" || (item.dataset.category || "") === filter;
        item.hidden = !visible;
      });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const menu = document.querySelector("[data-mobile-menu]");
    if (!menu?.classList.contains("is-open")) return;
    const opener = [...document.querySelectorAll("[data-mobile-menu-button]")].find((button) => !menu.contains(button));
    if (opener) { opener.click(); opener.focus(); }
  });
  setTheme(root.dataset.theme === "dark" ? "dark" : "light");
})();
