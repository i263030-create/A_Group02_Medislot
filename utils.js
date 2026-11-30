// =========================================================
// Shared Utilities for MediSlot (Storage, Preferences, Validation)
// Pure Vanilla JavaScript
// =========================================================

const STORAGE_KEYS = {
  USERS: "medislot_users",
  CURRENT_USER: "medislot_current_user",
  APPOINTMENTS: "medislot_appointments",
  DARK_MODE: "medislot_dark_mode",
  TEXT_SIZE: "medislot_text_size"
};

/**
 * Seeds a sample student account & realistic appointments on first visit
 * so the prototype data (Aliya Imran, Dr. Asia, Dr. Ayesha, Dr. Tahira) works immediately.
 */
function ensureSeedData() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const sampleUser = {
      fullName: "Aliya Imran",
      email: "aliya.imran@nu.edu.pk",
      password: "Password@1",
      phone: "0300-0000000",
      backupPhone: "0300-1111111",
      address: "House 4, Islamabad",
      permanentAddress: "House 4, Islamabad",
      preferredClinic: "MediSlot - F-8 Main Campus Clinic",
      registrationDate: "23rd Oct, 2024",
      status: "Current",
      doctorsConsulted: ["Dr. Tahira", "Dr. Ayesha"]
    };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([sampleUser]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
    // 1 hour 48 minutes from now for the upcoming check-up from the prototype
    const upcomingTime = new Date(Date.now() + (1 * 60 + 48) * 60 * 1000).toISOString();
    const defaultAppointments = [
      {
        id: "apt-101",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Asia",
        type: "Check-up",
        datetime: upcomingTime,
        status: "upcoming"
      },
      {
        id: "apt-102",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Ayesha",
        type: "General Consultation",
        dateLabel: "28th Oct, 2026",
        status: "previous"
      },
      {
        id: "apt-103",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Tahira",
        type: "Follow-up Visit",
        dateLabel: "12th Aug, 2026",
        status: "previous"
      },
      {
        id: "apt-104",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Tahira",
        type: "Initial Check-up",
        dateLabel: "3rd July, 2026",
        status: "previous"
      },
      {
        id: "apt-105",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Asia",
        type: "Dental Screening",
        dateLabel: "14th May, 2026",
        status: "previous"
      },
      {
        id: "apt-106",
        ownerEmail: "aliya.imran@nu.edu.pk",
        doctor: "Dr. Ayesha",
        type: "Annual Campus Physical",
        dateLabel: "2nd Feb, 2026",
        status: "previous"
      }
    ];
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(defaultAppointments));
  }
}

function getUsers() {
  ensureSeedData();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
  ensureSeedData();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

function getAppointments() {
  ensureSeedData();
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) || [];
  } catch {
    return [];
  }
}

function saveAppointments(list) {
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(list));
}

function applyDisplayPreferences() {
  const isDark = localStorage.getItem(STORAGE_KEYS.DARK_MODE) === "true";
  const textSize = localStorage.getItem(STORAGE_KEYS.TEXT_SIZE) || "normal";

  document.body.classList.toggle("dark-mode", isDark);
  document.body.classList.remove("text-small", "text-normal", "text-large");
  document.body.classList.add(`text-${textSize}`);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidPhone(phone) {
  return /^03\d{2}-?\d{7}$/.test(phone.trim());
}

function evaluatePasswordStrength(password) {
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)
  };

  const score = Object.values(checks).filter(Boolean).length;
  const percent = (score / 5) * 100;

  let label = "Very Weak";
  let barClass = "bg-danger";
  if (score === 5) {
    label = "Strong";
    barClass = "bg-success";
  } else if (score >= 3) {
    label = "Medium";
    barClass = "bg-warning";
  } else if (score >= 1) {
    label = "Weak";
    barClass = "bg-danger";
  }

  return { checks, score, percent, label, barClass, isStrong: score === 5 };
}

function renderPasswordStrengthUI(password, elements) {
  const result = evaluatePasswordStrength(password);
  const { progressBar, strengthText, ruleItems, confirmInput, confirmHint } = elements;

  if (progressBar) {
    progressBar.style.width = `${result.percent}%`;
    progressBar.className = `progress-bar ${result.barClass}`;
    progressBar.setAttribute("aria-valuenow", String(result.percent));
  }

  if (strengthText) {
    strengthText.textContent = password.length === 0 ? "Not entered" : `${result.label} (${result.score}/5)`;
  }

  if (ruleItems) {
    Object.keys(result.checks).forEach((key) => {
      const li = ruleItems[key];
      if (!li) return;
      const passed = result.checks[key];
      li.classList.toggle("passed", passed);
      li.textContent = `${passed ? "[OK]" : "[ ]"} ${li.dataset.label}`;
    });
  }

  // Gate Confirm Password until Password is Strong
  if (confirmInput) {
    if (result.isStrong) {
      confirmInput.disabled = false;
      if (confirmHint) {
        confirmHint.textContent = "Password is strong. Please confirm it below.";
        confirmHint.className = "form-text text-success";
      }
    } else {
      confirmInput.value = "";
      confirmInput.disabled = true;
      if (confirmHint) {
        confirmHint.textContent = "Enter a Strong password above before confirming.";
        confirmHint.className = "form-text text-muted";
      }
    }
  }

  return result;
}

function setupPasswordToggle(button, input) {
  if (!button || !input) return;
  button.addEventListener("click", () => {
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
    button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", () => {
  ensureSeedData();
  applyDisplayPreferences();
});
