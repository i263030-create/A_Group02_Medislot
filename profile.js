// =========================================================
// MediSlot Profile Page Logic (js/profile.js)
// Pure Vanilla JavaScript (no frameworks, no jQuery)
// =========================================================

// localStorage keys (matching js/login.js and js/appointments.js)
const USERS_STORAGE_KEY = "medislot_users";
const CURRENT_USER_STORAGE_KEY = "medislot_current_user";
const APPOINTMENTS_STORAGE_KEY = "mediSlotAppointments";

// Start when the HTML document has finished loading
document.addEventListener("DOMContentLoaded", initializeProfilePage);

/**
 * Checks if a user is logged in, displays their profile, and wires up all buttons and forms.
 */
function initializeProfilePage() {
  const currentUser = getLoggedInUser();

  // If nobody is logged in, redirect to the login page
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  renderProfileDetails(currentUser);
  setupLogoutButton();
  setupEditProfile();
  setupChangePasswordModal();
  setupDisplayControls();
}

// =========================================================
// localStorage Helper Functions
// =========================================================

/**
 * Reads the currently logged-in user from localStorage (or returns null).
 */
function getLoggedInUser() {
  try {
    const rawUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    return rawUser ? JSON.parse(rawUser) : null;
  } catch {
    return null;
  }
}

/**
 * Reads the registered users array from localStorage.
 */
function getUsersFromStorage() {
  try {
    const rawUsers = localStorage.getItem(USERS_STORAGE_KEY);
    return rawUsers ? JSON.parse(rawUsers) : [];
  } catch {
    return [];
  }
}

/**
 * Saves updated user details to both medislot_current_user and medislot_users.
 */
function saveUpdatedUser(updatedUser) {
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(updatedUser));

  const users = getUsersFromStorage();
  const updatedList = users.map((user) => {
    if (user.email.toLowerCase() === updatedUser.email.toLowerCase()) {
      return updatedUser;
    }
    return user;
  });

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedList));
}

/**
 * Reads all appointments saved under mediSlotAppointments from localStorage.
 */
function getAppointmentsFromStorage() {
  try {
    const rawData = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch {
    return [];
  }
}

/**
 * Finds unique doctor names from the user's completed (previous) appointments.
 */
function getConsultedDoctors(userEmail) {
  const allAppointments = getAppointmentsFromStorage();
  const doctors = [];

  allAppointments.forEach((apt) => {
    const owner = (apt.ownerEmail || apt.email || "").toLowerCase();
    const isCompleted = apt.status === "previous" || apt.status === "completed";

    if (owner === userEmail.toLowerCase() && isCompleted && apt.doctor) {
      if (!doctors.includes(apt.doctor)) {
        doctors.push(apt.doctor);
      }
    }
  });

  return doctors;
}

// =========================================================
// Render Profile Information
// =========================================================

/**
 * Displays the logged-in user's details and consulted doctors inside the profile card.
 */
function renderProfileDetails(user) {
  document.getElementById("profileHeading").textContent = user.fullName || "Student";
  document.getElementById("profileEmail").textContent = user.email || "";
  document.getElementById("displayName").textContent = user.fullName || "";
  document.getElementById("displayAddress").textContent = user.address || "";
  document.getElementById("displayPhone").textContent = user.phone || "";

  // Show "Not available" if registration date is missing
  document.getElementById("displayRegDate").textContent =
    user.registrationDate && user.registrationDate.trim()
      ? user.registrationDate
      : "Not available";

  document.getElementById("displayStatus").textContent = user.status || "Current";

  // Populate Doctors Consulted from completed appointments
  const doctorsBox = document.getElementById("displayDoctors");
  doctorsBox.innerHTML = "";
  const consultedDoctors = getConsultedDoctors(user.email);

  if (consultedDoctors.length === 0) {
    doctorsBox.textContent = "None yet";
  } else {
    consultedDoctors.forEach((doctorName) => {
      const badge = document.createElement("span");
      badge.className = "badge doctor-badge me-2 mb-1";
      badge.textContent = doctorName;
      doctorsBox.appendChild(badge);
    });
  }
}

// =========================================================
// Log Out Action
// =========================================================

/**
 * Removes the logged-in user from localStorage and redirects to login.html.
 */
function setupLogoutButton() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
    window.location.href = "login.html";
  });
}

// =========================================================
// Edit Profile (Name, Address, Phone no)
// =========================================================

/**
 * Sets up the Edit, Cancel, and Save actions with validation for Name, Address, and Phone no.
 */
function setupEditProfile() {
  const viewMode = document.getElementById("profileViewMode");
  const editForm = document.getElementById("editProfileForm");
  const editBtn = document.getElementById("editProfileBtn");
  const cancelBtn = document.getElementById("cancelEditBtn");
  const successAlert = document.getElementById("profileSuccessAlert");

  const nameInput = document.getElementById("editName");
  const addressInput = document.getElementById("editAddress");
  const phoneInput = document.getElementById("editPhone");

  // Open Edit mode and fill inputs with current saved data
  editBtn.addEventListener("click", () => {
    const latestUser = getLoggedInUser();
    if (!latestUser) return;

    nameInput.value = latestUser.fullName || "";
    addressInput.value = latestUser.address || "";
    phoneInput.value = latestUser.phone || "";

    clearEditFormErrors();
    successAlert.classList.add("d-none");
    viewMode.classList.add("d-none");
    editForm.classList.remove("d-none");
  });

  // Cancel editing without saving
  cancelBtn.addEventListener("click", () => {
    clearEditFormErrors();
    editForm.classList.add("d-none");
    viewMode.classList.remove("d-none");
  });

  // Live validation while typing
  nameInput.addEventListener("input", () => validateEditField("editName"));
  addressInput.addEventListener("input", () => validateEditField("editAddress"));
  phoneInput.addEventListener("input", () => validateEditField("editPhone"));

  // Save edited details to localStorage
  editForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameOk = validateEditField("editName");
    const isAddressOk = validateEditField("editAddress");
    const isPhoneOk = validateEditField("editPhone");

    if (!isNameOk || !isAddressOk || !isPhoneOk) {
      return;
    }

    const latestUser = getLoggedInUser();
    if (!latestUser) return;

    const updatedUser = {
      ...latestUser,
      fullName: nameInput.value.trim(),
      address: addressInput.value.trim(),
      phone: phoneInput.value.trim()
    };

    saveUpdatedUser(updatedUser);
    renderProfileDetails(updatedUser);

    editForm.classList.add("d-none");
    viewMode.classList.remove("d-none");

    successAlert.textContent = "Profile updated successfully.";
    successAlert.classList.remove("d-none");
  });
}

/**
 * Validates one edit-profile input field and shows a red error if invalid.
 */
function validateEditField(fieldId) {
  const input = document.getElementById(fieldId);
  const value = input.value.trim();

  if (fieldId === "editName") {
    if (!value) {
      showFieldError("editName", "editNameError", "Name cannot be empty.");
      return false;
    }
    clearFieldError("editName", "editNameError");
    return true;
  }

  if (fieldId === "editAddress") {
    if (!value) {
      showFieldError("editAddress", "editAddressError", "Address cannot be empty.");
      return false;
    }
    clearFieldError("editAddress", "editAddressError");
    return true;
  }

  if (fieldId === "editPhone") {
    if (!value) {
      showFieldError("editPhone", "editPhoneError", "Phone no cannot be empty.");
      return false;
    }
    if (!isValidPhoneFormat(value)) {
      showFieldError("editPhone", "editPhoneError", "Use phone format 0300-0000000.");
      return false;
    }
    clearFieldError("editPhone", "editPhoneError");
    return true;
  }

  return true;
}

/**
 * Clears all error highlights and messages in the edit profile form.
 */
function clearEditFormErrors() {
  clearFieldError("editName", "editNameError");
  clearFieldError("editAddress", "editAddressError");
  clearFieldError("editPhone", "editPhoneError");
}

// =========================================================
// Change Password Modal
// =========================================================

/**
 * Sets up the Change Password modal, validation, and password update in localStorage.
 */
function setupChangePasswordModal() {
  const openBtn = document.getElementById("openChangePasswordBtn");
  const modalEl = document.getElementById("changePasswordModal");
  const form = document.getElementById("changePasswordForm");

  const currentInput = document.getElementById("currentPassword");
  const newInput = document.getElementById("newPassword");
  const confirmInput = document.getElementById("confirmNewPassword");
  const successBox = document.getElementById("passwordModalSuccess");
  const errorBox = document.getElementById("passwordModalError");

  // Open modal cleanly
  openBtn.addEventListener("click", () => {
    form.reset();
    clearPasswordModalMessages();
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  });

  // Live validation as user types
  currentInput.addEventListener("input", () => validatePasswordFields(false));
  newInput.addEventListener("input", () => validatePasswordFields(false));
  confirmInput.addEventListener("input", () => validatePasswordFields(false));

  // Handle form submit
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearPasswordModalMessages();

    const latestUser = getLoggedInUser();
    if (!latestUser) return;

    if (!validatePasswordFields(true, latestUser)) {
      return;
    }

    // Save the new password in localStorage
    const updatedUser = {
      ...latestUser,
      password: newInput.value
    };
    saveUpdatedUser(updatedUser);

    form.reset();
    errorBox.classList.add("d-none");
    successBox.textContent = "Password changed successfully!";
    successBox.classList.remove("d-none");
  });
}

/**
 * Validates current password, 8+ char new password, and confirm password match.
 */
function validatePasswordFields(checkCurrentMatch, latestUser) {
  const currentVal = document.getElementById("currentPassword").value;
  const newVal = document.getElementById("newPassword").value;
  const confirmVal = document.getElementById("confirmNewPassword").value;
  const errorBox = document.getElementById("passwordModalError");

  let isValid = true;

  clearFieldError("currentPassword", "currentPasswordError");
  clearFieldError("newPassword", "newPasswordError");
  clearFieldError("confirmNewPassword", "confirmNewPasswordError");
  errorBox.classList.add("d-none");

  if (!currentVal) {
    showFieldError("currentPassword", "currentPasswordError", "Please enter your current password.");
    isValid = false;
  } else if (checkCurrentMatch && latestUser && currentVal !== latestUser.password) {
    showFieldError("currentPassword", "currentPasswordError", "Current password is incorrect.");
    errorBox.textContent = "Current password is incorrect.";
    errorBox.classList.remove("d-none");
    isValid = false;
  }

  if (!newVal) {
    showFieldError("newPassword", "newPasswordError", "Please enter a new password.");
    isValid = false;
  } else if (newVal.length < 8) {
    showFieldError("newPassword", "newPasswordError", "New password must be at least 8 characters.");
    isValid = false;
  }

  if (!confirmVal) {
    showFieldError("confirmNewPassword", "confirmNewPasswordError", "Please confirm your new password.");
    isValid = false;
  } else if (newVal && confirmVal !== newVal) {
    showFieldError("confirmNewPassword", "confirmNewPasswordError", "New passwords do not match.");
    isValid = false;
  }

  return isValid;
}

/**
 * Clears all alerts and field errors inside the Change Password modal.
 */
function clearPasswordModalMessages() {
  clearFieldError("currentPassword", "currentPasswordError");
  clearFieldError("newPassword", "newPasswordError");
  clearFieldError("confirmNewPassword", "confirmNewPasswordError");

  const successBox = document.getElementById("passwordModalSuccess");
  const errorBox = document.getElementById("passwordModalError");
  successBox.textContent = "";
  successBox.classList.add("d-none");
  errorBox.textContent = "";
  errorBox.classList.add("d-none");
}

// =========================================================
// Display Settings (Text Size Buttons + Dark Mode Switch)
// =========================================================

/**
 * Wires up the Small / Medium / Large text size buttons and Dark Mode ON/OFF switch.
 */
function setupDisplayControls() {
  const sizeButtons = document.querySelectorAll(".text-size-btn");
  const darkModeSwitch = document.getElementById("darkModeSwitch");

  // Initialize UI from mediSlotSettings (functions come from js/theme.js)
  updateDisplayControlsUI();

  // Text size buttons
  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentSettings = getDisplaySettings();
      currentSettings.textSize = btn.dataset.size;
      saveDisplaySettings(currentSettings);
      applyDisplaySettings();
      updateDisplayControlsUI();
    });
  });

  // Dark mode switch
  darkModeSwitch.addEventListener("change", () => {
    const currentSettings = getDisplaySettings();
    currentSettings.darkMode = darkModeSwitch.checked;
    saveDisplaySettings(currentSettings);
    applyDisplaySettings();
    updateDisplayControlsUI();
  });
}

/**
 * Updates the active text-size button highlight and Dark Mode ON/OFF label.
 */
function updateDisplayControlsUI() {
  const settings = getDisplaySettings();
  const sizeButtons = document.querySelectorAll(".text-size-btn");
  const darkModeSwitch = document.getElementById("darkModeSwitch");
  const darkModeLabel = document.getElementById("darkModeLabel");

  sizeButtons.forEach((btn) => {
    const isActive = btn.dataset.size === settings.textSize;
    btn.classList.toggle("active-size", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  darkModeSwitch.checked = settings.darkMode;
  darkModeLabel.textContent = settings.darkMode ? "Dark Mode: ON" : "Dark Mode: OFF";
}

// =========================================================
// Shared Validation & Error UI Helpers
// =========================================================

/**
 * Checks if a phone number follows the 03XX-XXXXXXX format.
 */
function isValidPhoneFormat(phone) {
  return /^03\d{2}-\d{7}$/.test(phone.trim());
}

/**
 * Shows a red error message under an input and marks the input invalid.
 */
function showFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) input.classList.add("is-invalid");
  if (errorBox) errorBox.textContent = message;
}

/**
 * Clears the red error message and invalid styling for an input.
 */
function clearFieldError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) input.classList.remove("is-invalid");
  if (errorBox) errorBox.textContent = "";
}
