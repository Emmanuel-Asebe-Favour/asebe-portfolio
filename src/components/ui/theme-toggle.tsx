"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { systemThemeQuery, themeStorageKey } from "@/lib/theme";

const themeChangeEvent = "asebe-theme-change";

function isDarkTheme() {
  const theme = document.documentElement.dataset.theme;
  return theme === "dark" || (theme !== "light" && window.matchMedia(systemThemeQuery).matches);
}

function subscribeToTheme(onChange: () => void) {
  const systemTheme = window.matchMedia(systemThemeQuery);

  function syncStorage(event: StorageEvent) {
    if (event.storageArea !== localStorage || (event.key !== themeStorageKey && event.key !== null)) return;

    const theme = event.newValue;
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
    onChange();
  }

  systemTheme.addEventListener("change", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  window.addEventListener("storage", syncStorage);
  return () => {
    systemTheme.removeEventListener("change", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
    window.removeEventListener("storage", syncStorage);
  };
}

function toggleTheme() {
  const theme = isDarkTheme() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The current page still switches when storage is unavailable.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToTheme, isDarkTheme, () => false);
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      className="theme-toggle inline-flex items-center justify-center"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={toggleTheme}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
