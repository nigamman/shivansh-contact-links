(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("sn-contact-theme");
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  const paintToggle = () => {
    const light = root.dataset.theme === "light";
    toggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    toggle.querySelector(".theme-glyph").textContent = light ? "☾" : "☼";
  };
  paintToggle();
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("sn-contact-theme", root.dataset.theme);
    document.querySelector('meta[name="theme-color"]').content = root.dataset.theme === "dark" ? "#171a19" : "#f2f0e8";
    paintToggle();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
})();