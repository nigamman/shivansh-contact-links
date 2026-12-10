(() => {
  const config = window.SITE_CONFIG || {links:{},apps:{}};
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("sn-theme");
  if (saved === "dark" || saved === "light") root.dataset.theme = saved;
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("sn-theme", next);
    document.querySelector('meta[name="theme-color"]').content = next === "dark" ? "#151815" : "#f5f4ef";
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll("[data-link]").forEach(el => {
    const key = el.dataset.link, value = config.links?.[key] || "";
    if (key === "email" && value) el.href = `mailto:${value}`;
    else if (value) el.href = value;
    else if (key === "email") el.href = "mailto:hello@example.com";
    else el.hidden = true;
  });
  document.querySelectorAll("[data-app]").forEach(el => {
    const value = config.apps?.[el.dataset.app] || "";
    if (value) el.href = value; else el.hidden = true;
  });
})();