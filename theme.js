// =========================================================
// MediSlot Shared Theme & Display Settings (js/theme.js)
// Pure Vanilla JavaScript (no frameworks, no jQuery)
// Reads and applies Dark Mode + Text Size across all pages
// =========================================================

// Key used in localStorage for Display preferences
const SETTINGS_STORAGE_KEY = "mediSlotSettings";

// Apply saved theme as soon as the HTML document is ready
document.addEventListener("DOMContentLoaded", applyDisplaySettings);

/**
 * Reads saved display settings from localStorage, or returns default values.
 */
function getDisplaySettings() {
  const defaults = { darkMode: false, textSize: "medium" };
  try {
    const rawSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!rawSettings) return defaults;
    const parsed = JSON.parse(rawSettings);
    return {
      darkMode: Boolean(parsed.darkMode),
      textSize: ["small", "medium", "large"].includes(parsed.textSize)
        ? parsed.textSize
        : "medium"
    };
  } catch {
    return defaults;
  }
}

/**
 * Saves the updated display settings object into localStorage under mediSlotSettings.
 */
function saveDisplaySettings(settings) {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

/**
 * Applies the saved dark mode and text size to the current page immediately.
 */
function applyDisplaySettings() {
  const settings = getDisplaySettings();

  // Apply Dark Mode class and ensure high-contrast styles on all shared pages
  ensureSharedDarkModeStyles();
  document.body.classList.toggle("dark-mode", settings.darkMode);

  // Remove old text size classes and apply the selected size
  document.body.classList.remove("text-small", "text-normal", "text-medium", "text-large");
  const sizeClass = settings.textSize === "medium" ? "text-normal" : `text-${settings.textSize}`;
  document.body.classList.add(sizeClass, `text-${settings.textSize}`);

  // Update root font-size so both regular text and Bootstrap rem headings resize cleanly
  const fontSizeMap = {
    small: "14px",
    medium: "16px",
    large: "18px"
  };
  document.documentElement.style.fontSize = fontSizeMap[settings.textSize] || "16px";
}

/**
 * Injects dark-mode contrast rules so login.html and appointments.html stay readable in dark mode.
 */
function ensureSharedDarkModeStyles() {
  if (document.getElementById("mediSlotSharedDarkStyles")) return;

  const styleTag = document.createElement("style");
  styleTag.id = "mediSlotSharedDarkStyles";
  styleTag.textContent = `
    body.dark-mode .auth-card,
    body.dark-mode .appointments-card,
    body.dark-mode .profile-card {
      background-color: #1e293b;
      border-color: #334155;
      color: #f1f5f9;
    }
    body.dark-mode .auth-title,
    body.dark-mode .appointments-title,
    body.dark-mode .profile-title,
    body.dark-mode .section-heading,
    body.dark-mode .auth-link {
      color: #93c5fd;
    }
    body.dark-mode .upcoming-box {
      background-color: #0f172a;
      border-color: #334155;
      border-left-color: #60a5fa;
    }
    body.dark-mode .upcoming-countdown {
      color: #e2e8f0;
    }
    body.dark-mode .upcoming-datetime,
    body.dark-mode .empty-state-box {
      color: #cbd5e1;
    }
    body.dark-mode .empty-state-box {
      background-color: #0f172a;
      border-color: #475569;
    }
    body.dark-mode .previous-item {
      background-color: #0f172a;
      border-color: #334155;
      color: #f1f5f9;
    }
    body.dark-mode .btn-outline-navy {
      color: #93c5fd;
      border-color: #93c5fd;
      background-color: transparent;
    }
    body.dark-mode .btn-outline-navy:hover {
      background-color: #1d4ed8;
      border-color: #1d4ed8;
      color: #ffffff;
    }
    body.dark-mode .password-toggle-btn {
      background-color: #334155;
      border-color: #475569;
      color: #f1f5f9;
    }
    body.dark-mode .dropdown-menu {
      background-color: #1e293b;
      border-color: #334155;
    }
    body.dark-mode .dropdown-item {
      color: #e2e8f0;
    }
    body.dark-mode .dropdown-item:hover,
    body.dark-mode .dropdown-item:focus {
      background-color: #334155;
      color: #ffffff;
    }
  `;
  document.head.appendChild(styleTag);
}
