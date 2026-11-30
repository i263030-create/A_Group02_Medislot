// =========================================================
// MediSlot Login & Sign Up Logic (js/login.js)
// Pure Vanilla JavaScript (no frameworks, no jQuery)
// =========================================================

// Keys used in localStorage (shared across MediSlot pages)
const USERS_STORAGE_KEY = "medislot_users";
const CURRENT_USER_STORAGE_KEY = "medislot_current_user";

// Run setup after the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", initializeAuthPage);

/**
 * Sets up all event listeners, password toggles, and checks if a user is already logged in.
 */
function initializeAuthPage() {
  // View sections
  const loginView = document.getElementById("loginView");
  const signupView = document.getElementById("signupView");
  const alreadyLoggedInView = document.getElementById("alreadyLoggedInView");

  // View switch controls
  const switchToSignupBtn = document.getElementById("switchToSignupBtn");
  const backToLoginLink = document.getElementById("backToLoginLink");
  const forgotPasswordLink = document.getElementById("forgotPasswordLink");
  const forgotPasswordBox = document.getElementById("forgotPasswordBox");
  const logoutBtn = document.getElementById("logoutBtn");

  // Setup show/hide password eye buttons
  setupPasswordToggle("toggleLoginPassword", "loginPassword");
  setupPasswordToggle("toggleSignupPassword", "signupPassword");
  setupPasswordToggle("toggleConfirmPassword", "signupConfirmPassword");

  // Setup live validation and form submit handlers
  setupLoginValidation();
  setupSignupValidation();

  // Switch from Login view to Sign Up view without reloading
  switchToSignupBtn.addEventListener("click", () => {
    switchView("signup");
  });

  // Switch from Sign Up view back to Login view without reloading
  backToLoginLink.addEventListener("click", (event) => {
    event.preventDefault();
    switchView("login");
  });

  // Toggle Forgot Password help message without reloading
  forgotPasswordLink.addEventListener("click", (event) => {
    event.preventDefault();
    forgotPasswordBox.classList.toggle("d-none");
  });

  // Handle Logout button when a user is already logged in
  logoutBtn.addEventListener("click", handleLogout);

  // Check on page load if someone is already signed in
  checkExistingSession(loginView, signupView, alreadyLoggedInView);
}

/**
 * Checks localStorage for an active user session and shows the right view.
 */
function checkExistingSession(loginView, signupView, alreadyLoggedInView) {
  const currentUser = getLoggedInUser();
  const loggedInUserInfo = document.getElementById("loggedInUserInfo");

  if (currentUser) {
    loginView.classList.add("d-none");
    signupView.classList.add("d-none");
    alreadyLoggedInView.classList.remove("d-none");
    loggedInUserInfo.textContent = `Signed in as ${currentUser.fullName} (${currentUser.email}).`;
  } else {
    alreadyLoggedInView.classList.add("d-none");
    switchView("login");
  }
}

/**
 * Switches between "login" and "signup" views without reloading the page.
 */
function switchView(viewName) {
  const loginView = document.getElementById("loginView");
  const signupView = document.getElementById("signupView");
  const alreadyLoggedInView = document.getElementById("alreadyLoggedInView");

  alreadyLoggedInView.classList.add("d-none");

  if (viewName === "signup") {
    loginView.classList.add("d-none");
    signupView.classList.remove("d-none");
    resetSignupState();
  } else {
    signupView.classList.add("d-none");
    loginView.classList.remove("d-none");
    clearFormBoxError("loginFormError");
  }
}

/**
 * Toggles a password input between hidden (password) and visible (text) and swaps the eye icon.
 */
function setupPasswordToggle(buttonId, inputId) {
  const button = document.getElementById(buttonId);
  const input = document.getElementById(inputId);
  if (!button || !input) return;

  button.addEventListener("click", () => {
    const isPasswordHidden = input.type === "password";
    input.type = isPasswordHidden ? "text" : "password";

    const openEye = button.querySelector(".eye-open");
    const closedEye = button.querySelector(".eye-closed");
    if (openEye && closedEye) {
      openEye.classList.toggle("d-none", isPasswordHidden);
      closedEye.classList.toggle("d-none", !isPasswordHidden);
    }

    button.setAttribute("aria-pressed", String(isPasswordHidden));
    button.setAttribute("aria-label", isPasswordHidden ? "Hide password" : "Show password");
  });
}

// =========================================================
// localStorage Helper Functions
// =========================================================

/**
 * Reads the array of registered users from localStorage.
 */
function getUsersFromStorage() {
  try {
    const rawData = localStorage.getItem(USERS_STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : [];
  } catch {
    return [];
  }
}

/**
 * Saves the updated array of users back into localStorage.
 */
function saveUsersToStorage(usersList) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(usersList));
}

/**
 * Reads the currently logged-in user object from localStorage (or null if logged out).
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
 * Saves the logged-in user object into localStorage.
 */
function saveLoggedInUser(user) {
  localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
}

/**
 * Logs out the current user by removing them from localStorage and showing the Login view.
 */
function handleLogout() {
  localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  document.getElementById("loginForm").reset();
  clearFieldState("loginEmail", "loginEmailError");
  clearFieldState("loginPassword", "loginPasswordError");
  switchView("login");
}

// =========================================================
// Validation Helpers
// =========================================================

/**
 * Checks if an email string matches a standard email format.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Checks if a phone string matches the 03XX-XXXXXXX format.
 */
function isValidPhone(phone) {
  return /^03\d{2}-\d{7}$/.test(phone.trim());
}

/**
 * Displays a red error message under a field and highlights the input in red.
 */
function showFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
  }
  if (errorBox) {
    errorBox.textContent = message;
  }
}

/**
 * Marks a field as valid (green border) and clears its error message.
 */
function showFieldValid(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
  }
  if (errorBox) {
    errorBox.textContent = "";
  }
}

/**
 * Resets a field to neutral state (used when form is empty).
 */
function clearFieldState(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) {
    input.classList.remove("is-invalid", "is-valid");
  }
  if (errorBox) {
    errorBox.textContent = "";
  }
}

/**
 * Shows a red form-level error box at the bottom of a form.
 */
function showFormBoxError(boxId, message) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.textContent = message;
  box.classList.remove("d-none");
}

/**
 * Hides a form-level error box.
 */
function clearFormBoxError(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.textContent = "";
  box.classList.add("d-none");
}

// =========================================================
// Login Validation & Submission
// =========================================================

/**
 * Validates a single login field and updates its live error message.
 */
function validateLoginField(fieldId) {
  const input = document.getElementById(fieldId);
  const value = input.value.trim();

  if (fieldId === "loginEmail") {
    if (!value) {
      showFieldError("loginEmail", "loginEmailError", "Email is required.");
      return false;
    }
    if (!isValidEmail(value)) {
      showFieldError("loginEmail", "loginEmailError", "Please enter a valid email address.");
      return false;
    }
    showFieldValid("loginEmail", "loginEmailError");
    return true;
  }

  if (fieldId === "loginPassword") {
    if (!input.value) {
      showFieldError("loginPassword", "loginPasswordError", "Password is required.");
      return false;
    }
    showFieldValid("loginPassword", "loginPasswordError");
    return true;
  }

  return true;
}

/**
 * Attaches live input validation and submit checking to the Login form.
 */
function setupLoginValidation() {
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");

  // Live validation as the user types
  emailInput.addEventListener("input", () => {
    clearFormBoxError("loginFormError");
    validateLoginField("loginEmail");
  });

  passwordInput.addEventListener("input", () => {
    clearFormBoxError("loginFormError");
    validateLoginField("loginPassword");
  });

  // Submit check against saved users in localStorage
  loginForm.addEventListener("submit", handleLoginSubmit);
}

/**
 * Handles Login form submission: checks fields, verifies credentials, and redirects to profile.
 */
function handleLoginSubmit(event) {
  event.preventDefault();
  clearFormBoxError("loginFormError");

  const isEmailOk = validateLoginField("loginEmail");
  const isPasswordOk = validateLoginField("loginPassword");

  if (!isEmailOk || !isPasswordOk) {
    return;
  }

  const enteredEmail = document.getElementById("loginEmail").value.trim().toLowerCase();
  const enteredPassword = document.getElementById("loginPassword").value;

  const users = getUsersFromStorage();
  const matchedUser = users.find(
    (user) => user.email.toLowerCase() === enteredEmail && user.password === enteredPassword
  );

  if (!matchedUser) {
    showFormBoxError("loginFormError", "Incorrect email or password.");
    return;
  }

  // Save logged-in user and redirect to pages/profile.html (relative path from pages/login.html)
  saveLoggedInUser(matchedUser);
  window.location.href = "profile.html";
}

// =========================================================
// Sign Up Validation, 4 States & Submission
// =========================================================

/**
 * Resets the Sign Up form back to the clean "Empty" state.
 */
function resetSignupState() {
  const signupForm = document.getElementById("signupForm");
  const successBox = document.getElementById("signupSuccessBox");

  signupForm.reset();
  signupForm.classList.remove("d-none");
  successBox.classList.add("d-none");
  clearFormBoxError("signupFormError");

  const fields = [
    ["signupFullName", "signupFullNameError"],
    ["signupEmail", "signupEmailError"],
    ["signupPassword", "signupPasswordError"],
    ["signupConfirmPassword", "signupConfirmPasswordError"],
    ["signupPhone", "signupPhoneError"],
    ["signupBackupPhone", "signupBackupPhoneError"],
    ["signupAddress", "signupAddressError"],
    ["signupPermanentAddress", "signupPermanentAddressError"]
  ];
  fields.forEach(([inputId, errorId]) => clearFieldState(inputId, errorId));
}

/**
 * Validates one Sign Up field by ID and shows its error or valid state.
 */
function validateSignupField(fieldId) {
  const value = document.getElementById(fieldId).value.trim();

  if (fieldId === "signupFullName") {
    if (!value) {
      showFieldError(fieldId, "signupFullNameError", "Full Name is required.");
      return false;
    }
    showFieldValid(fieldId, "signupFullNameError");
    return true;
  }

  if (fieldId === "signupEmail") {
    if (!value) {
      showFieldError(fieldId, "signupEmailError", "Email Address is required.");
      return false;
    }
    if (!isValidEmail(value)) {
      showFieldError(fieldId, "signupEmailError", "Please enter a valid email address.");
      return false;
    }
    showFieldValid(fieldId, "signupEmailError");
    return true;
  }

  if (fieldId === "signupPassword") {
    const rawPassword = document.getElementById("signupPassword").value;
    if (!rawPassword) {
      showFieldError(fieldId, "signupPasswordError", "Password is required.");
      return false;
    }
    if (rawPassword.length < 8) {
      showFieldError(fieldId, "signupPasswordError", "Password must be at least 8 characters.");
      return false;
    }
    showFieldValid(fieldId, "signupPasswordError");
    return true;
  }

  if (fieldId === "signupConfirmPassword") {
    const rawPassword = document.getElementById("signupPassword").value;
    const rawConfirm = document.getElementById("signupConfirmPassword").value;
    if (!rawConfirm) {
      showFieldError(fieldId, "signupConfirmPasswordError", "Please confirm your password.");
      return false;
    }
    if (rawPassword !== rawConfirm) {
      showFieldError(fieldId, "signupConfirmPasswordError", "Passwords do not match.");
      return false;
    }
    showFieldValid(fieldId, "signupConfirmPasswordError");
    return true;
  }

  if (fieldId === "signupPhone") {
    if (!value) {
      showFieldError(fieldId, "signupPhoneError", "Phone No is required.");
      return false;
    }
    if (!isValidPhone(value)) {
      showFieldError(fieldId, "signupPhoneError", "Use phone format 03XX-XXXXXXX (e.g., 0300-0000000).");
      return false;
    }
    showFieldValid(fieldId, "signupPhoneError");
    return true;
  }

  if (fieldId === "signupBackupPhone") {
    if (!value) {
      showFieldError(fieldId, "signupBackupPhoneError", "Backup Phone No is required.");
      return false;
    }
    if (!isValidPhone(value)) {
      showFieldError(fieldId, "signupBackupPhoneError", "Use phone format 03XX-XXXXXXX (e.g., 0300-0000000).");
      return false;
    }
    showFieldValid(fieldId, "signupBackupPhoneError");
    return true;
  }

  if (fieldId === "signupAddress") {
    if (!value) {
      showFieldError(fieldId, "signupAddressError", "Address is required.");
      return false;
    }
    showFieldValid(fieldId, "signupAddressError");
    return true;
  }

  if (fieldId === "signupPermanentAddress") {
    if (!value) {
      showFieldError(fieldId, "signupPermanentAddressError", "Permanent Address is required.");
      return false;
    }
    showFieldValid(fieldId, "signupPermanentAddressError");
    return true;
  }

  return true;
}

/**
 * Checks if Password and Confirm Password match and applies the prototype's Error state if not.
 */
function checkPasswordMismatchState() {
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirmPassword").value;

  if (confirmPassword.length > 0 && password !== confirmPassword) {
    // Highlight both mismatching fields in red and show bottom error message
    showFieldError("signupPassword", "signupPasswordError", "Passwords do not match.");
    showFieldError("signupConfirmPassword", "signupConfirmPasswordError", "Passwords do not match.");
    showFormBoxError("signupFormError", "Error: Password and Confirm Password don't match!");
    return false;
  }

  clearFormBoxError("signupFormError");
  return true;
}

/**
 * Attaches live input validation and submit handling to the Sign Up form.
 */
function setupSignupValidation() {
  const signupForm = document.getElementById("signupForm");
  const signupFieldIds = [
    "signupFullName",
    "signupEmail",
    "signupPassword",
    "signupConfirmPassword",
    "signupPhone",
    "signupBackupPhone",
    "signupAddress",
    "signupPermanentAddress"
  ];

  signupFieldIds.forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    input.addEventListener("input", () => {
      validateSignupField(fieldId);

      // Re-check password match live whenever either password field changes
      if (fieldId === "signupPassword" || fieldId === "signupConfirmPassword") {
        const confirmValue = document.getElementById("signupConfirmPassword").value;
        if (confirmValue.length > 0) {
          if (checkPasswordMismatchState()) {
            validateSignupField("signupPassword");
            validateSignupField("signupConfirmPassword");
          }
        } else {
          clearFormBoxError("signupFormError");
        }
      }
    });
  });

  signupForm.addEventListener("submit", handleSignupSubmit);
}

/**
 * Handles Sign Up form submission: validates all fields, checks duplicate email, saves user, and shows Success state.
 */
function handleSignupSubmit(event) {
  event.preventDefault();
  clearFormBoxError("signupFormError");

  const fieldIds = [
    "signupFullName",
    "signupEmail",
    "signupPassword",
    "signupConfirmPassword",
    "signupPhone",
    "signupBackupPhone",
    "signupAddress",
    "signupPermanentAddress"
  ];

  // Validate every field in order
  let allFieldsValid = true;
  fieldIds.forEach((fieldId) => {
    if (!validateSignupField(fieldId)) {
      allFieldsValid = false;
    }
  });

  // Explicitly check for password mismatch to show the exact prototype Error state
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirmPassword").value;
  if (password && confirmPassword && password !== confirmPassword) {
    showFieldError("signupPassword", "signupPasswordError", "Passwords do not match.");
    showFieldError("signupConfirmPassword", "signupConfirmPasswordError", "Passwords do not match.");
    showFormBoxError("signupFormError", "Error: Password and Confirm Password don't match!");
    return;
  }

  if (!allFieldsValid) {
    return;
  }

  // Check for duplicate email in localStorage
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const users = getUsersFromStorage();
  const alreadyExists = users.some((user) => user.email.toLowerCase() === email);

  if (alreadyExists) {
    showFieldError("signupEmail", "signupEmailError", "This email is already registered.");
    showFormBoxError("signupFormError", "This email is already registered.");
    return;
  }

  // Build new user object (compatible with profile.html as well)
  const newUser = {
    fullName: document.getElementById("signupFullName").value.trim(),
    email: email,
    password: password,
    phone: document.getElementById("signupPhone").value.trim(),
    backupPhone: document.getElementById("signupBackupPhone").value.trim(),
    address: document.getElementById("signupAddress").value.trim(),
    permanentAddress: document.getElementById("signupPermanentAddress").value.trim(),
    registrationDate: new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }),
    status: "Current",
    doctorsConsulted: []
  };

  // Save updated users array to localStorage
  users.push(newUser);
  saveUsersToStorage(users);

  // Show State 4: Success box for 2 seconds, then switch to Login view
  showSignupSuccessThenSwitchToLogin();
}

/**
 * Displays the "Success! Signing you up!" box for 2 seconds and then switches to the Login view.
 */
function showSignupSuccessThenSwitchToLogin() {
  const signupForm = document.getElementById("signupForm");
  const successBox = document.getElementById("signupSuccessBox");

  signupForm.classList.add("d-none");
  successBox.classList.remove("d-none");

  setTimeout(() => {
    resetSignupState();
    switchView("login");
  }, 2000);
}
