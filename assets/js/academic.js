// Links are native fragment links, so deep links and Back work without JavaScript.
const tabs = Array.from(document.querySelectorAll(".masthead a"));
const sections = tabs.map((tab) => document.querySelector(tab.hash));
const header = document.querySelector(".masthead");
const root = document.documentElement;

function markSection() {
  const top = header.offsetHeight + 45;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= top) active = index;
  });
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
    active = sections.length - 1;
  }
  tabs.forEach((tab, index) => {
    if (index === active) tab.setAttribute("aria-current", "location");
    else tab.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
window.addEventListener("pageshow", markSection);
document.addEventListener("toggle", markSection, true);
markSection();

const themeButton = document.querySelector("#theme");
const preference = window.matchMedia("(prefers-color-scheme: dark)");
function syncTheme() {
  const isDark = root.dataset.theme ? root.dataset.theme === "dark" : preference.matches;
  themeButton.setAttribute("aria-pressed", String(isDark));
}
themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  root.dataset.theme = themeButton.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  syncTheme();
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Keep the current page usable with browser storage disabled.
  }
});
preference.addEventListener("change", syncTheme);
syncTheme();
