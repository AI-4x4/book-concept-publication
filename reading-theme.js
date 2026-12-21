(() => {
  const root = document.documentElement;
  const settings = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "ai-4x4-book-theme";
  let selected;

  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") selected = saved;
  } catch {
    // A theme can still be selected when the browser blocks local storage.
  }

  const menu = document.querySelector(".book-navigation-inner");
  const group = document.createElement("div");
  const russian = root.lang === "ru";
  group.className = "book-theme";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", russian ? "Тема оформления" : "Appearance");

  const themes = { light: russian ? "Светлая" : "Light", dark: russian ? "Тёмная" : "Dark" };
  const buttons = [];
  for (const [theme, label] of Object.entries(themes)) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      selected = theme;
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The current page keeps the selected theme.
      }
      displayTheme();
    });
    group.append(button);
    buttons.push([theme, button]);
  }

  function displayTheme() {
    const theme = selected ?? (settings.matches ? "dark" : "light");
    root.dataset.readingTheme = theme;
    for (const [option, button] of buttons) {
      button.setAttribute("aria-pressed", String(option === theme));
    }
  }

  displayTheme();
  menu?.append(group);
  settings.addEventListener("change", displayTheme);
})();
