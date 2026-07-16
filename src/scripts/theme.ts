type Theme = "light" | "dark";

const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function initTheme(): void {
  applyTheme(mediaQuery.matches ? "dark" : "light");
  mediaQuery.addEventListener("change", (event) => {
    applyTheme(event.matches ? "dark" : "light");
  });
}
