export const themeStorageKey = "asebe-color-theme";
export const systemThemeQuery = "(prefers-color-scheme: dark)";

// Apply a saved override before the browser paints. CSS handles system defaults.
export const initializeTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;
