// =========================================================
// Page 1: Login & Sign Up Logic (auth.html)
// Matches Prototype Box "1. Login / Sign Up" & "Vertical Prototype (Sign Up)"
// =========================================================

const CAMPUS_CLINICS = [
  { id: "f8-main", name: "MediSlot - F-8 Main Campus Clinic" },
  { id: "h11-campus", name: "MediSlot - H-11 University Wing" },
  { id: "telehealth", name: "MediSlot - Online Student Telehealth" }
];

document.addEventListener("DOMContentLoaded", () => {
  const loginSection = document.getElementById("loginSection");
  const signupSection = document.getElementById("signupSection");
  const switchToSignupBtn = document.getElementById("switchToSignupBtn");
  const switchToLoginBtn = document.getElementById("switchToLoginBtn");

  function showMode(mode) {
    if (!loginSection || !signupSection) return;
    const isSignup = mode === "signup";
    loginSection.classList.toggle("d-none", isSignup);
    signupSection.classList.toggle("d-none", !isSignup);
  }

  // Support ?mode=signup URL parameter
  const params = new URLSearchParams(window.location.search);
  showMode(params.get("mode") === "signup" ? "signup" : "login");

  if (switchToSignupBtn) {
    switchToSignupBtn.addEventListener("click", () => showMode("signup"));
  }
  if (switchToLoginBtn) {
    switchToLoginBtn.addEventListener("click", () => showMode("login"));
  }

  initLoginForm();
  initSignupForm(showMode);
});

function initLoginForm() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const alertBox = document.getElementById("loginAlert");
  const demoBtn = document.getElementById("demoLoginBtn");

  setupPasswordToggle(document.getElementById("toggleLoginPassword"), passwordInput);

  const activeUser = getCurrentUser();
  if (activeUser && alertBox) {
    alertBox.className = "alert alert-info";
    alertBox.innerHTML = `Signed in as <strong>${escapeHtml(activeUser.fullName)}</strong>. <a href="appointments.html" class="alert-link">My Appointments</a> | <a href="profile.html" class="alert-link">My Profile</a>`;
  }

  // One-click demo fill for Aliya Imran's prototype account
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      emailInput.value = "aliya.imran@nu.edu.pk";
      passwordInput.value = "Password@1";
    });
  }

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldError("loginEmail", "loginEmailError");
    clearFieldError("loginPassword", "loginPasswordError");
    hideAlert(alertBox);

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    let hasError = false;

    if (!email || !isValidEmail(email)) {
      showFieldError("loginEmail", "loginEmailError", "Please enter a valid email address.");
      hasError = true;
    }

    if (!password) {
      showFieldError("loginPassword", "loginPasswordError", "Please enter your password.");
      hasError = true;
    }

    if (hasError) return;

    const users = getUsers();
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!matchedUser) {
      showAlert(alertBox, "alert-danger", "Error: Invalid email or password.");
      return;
    }

    setCurrentUser(matchedUser);
    showAlert(alertBox, "alert-success", "Login successful! Redirecting to My Appointments...");
    setTimeout(() => {
      window.location.href = "appointments.html";
    }, 800);
  });
}

function initSignupForm(showMode) {
  const signupForm = document.getElementById("signupForm");
  if (!signupForm) return;

  const clinicSelect = document.getElementById("signupClinic");
  if (clinicSelect) {
    CAMPUS_CLINICS.forEach((clinic) => {
      const opt = document.createElement("option");
      opt.value = clinic.id;
      opt.textContent = clinic.name;
      clinicSelect.appendChild(opt);
    });
  }

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("signupEmail");
  const passwordInput = document.getElementById("signupPassword");
  const confirmInput = document.getElementById("confirmPassword");
  const phoneInput = document.getElementById("phoneNo");
  const backupPhoneInput = document.getElementById("backupPhoneNo");
  const addressInput = document.getElementById("address");
  const permanentAddressInput = document.getElementById("permanentAddress");
  const sameAddressCheck = document.getElementById("sameAsCurrentAddress");
  const matchStatus = document.getElementById("passwordMatchStatus");
  const alertBox = document.getElementById("signupAlert");

  setupPasswordToggle(document.getElementById("toggleSignupPassword"), passwordInput);
  setupPasswordToggle(document.getElementById("toggleConfirmPassword"), confirmInput);

  const strengthElements = {
    progressBar: document.getElementById("strengthProgressBar"),
    strengthText: document.getElementById("strengthLabel"),
    confirmInput,
    confirmHint: document.getElementById("confirmHint"),
    ruleItems: {
      length: document.getElementById("ruleLength"),
      upper: document.getElementById("ruleUpper"),
      lower: document.getElementById("ruleLower"),
      number: document.getElementById("ruleNumber"),
      special: document.getElementById("ruleSpecial")
    }
  };

  function updateMatchStatus() {
    if (confirmInput.disabled || confirmInput.value.length === 0) {
      matchStatus.textContent = "";
      return false;
    }
    if (passwordInput.value === confirmInput.value) {
      matchStatus.textContent = "Passwords match.";
      matchStatus.className = "form-text text-success fw-semibold";
      clearFieldError("confirmPassword", "confirmPasswordError");
      return true;
    }
    matchStatus.textContent = "Error: Password and Confirm Password do not match!";
    matchStatus.className = "form-text text-danger fw-semibold";
    return false;
  }

  passwordInput.addEventListener("input", () => {
    renderPasswordStrengthUI(passwordInput.value, strengthElements);
    updateMatchStatus();
  });

  confirmInput.addEventListener("input", updateMatchStatus);

  if (sameAddressCheck) {
    const syncAddress = () => {
      if (sameAddressCheck.checked) {
        permanentAddressInput.value = addressInput.value;
        permanentAddressInput.readOnly = true;
      } else {
        permanentAddressInput.readOnly = false;
      }
    };
    sameAddressCheck.addEventListener("change", syncAddress);
    addressInput.addEventListener("input", syncAddress);
  }

  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert(alertBox);

    [
      ["fullName", "fullNameError"],
      ["signupEmail", "signupEmailError"],
      ["signupPassword", "signupPasswordError"],
      ["confirmPassword", "confirmPasswordError"],
      ["phoneNo", "phoneNoError"],
      ["backupPhoneNo", "backupPhoneNoError"],
      ["address", "addressError"],
      ["permanentAddress", "permanentAddressError"]
    ].forEach(([id, errId]) => clearFieldError(id, errId));

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;
    const phone = phoneInput.value.trim();
    const backupPhone = backupPhoneInput.value.trim();
    const address = addressInput.value.trim();
    const permanentAddress = permanentAddressInput.value.trim();
    const clinicName = clinicSelect ? clinicSelect.options[clinicSelect.selectedIndex].text : CAMPUS_CLINICS[0].name;

    let valid = true;

    if (fullName.length < 2) {
      showFieldError("fullName", "fullNameError", "Please enter your full name.");
      valid = false;
    }
    if (!email || !isValidEmail(email)) {
      showFieldError("signupEmail", "signupEmailError", "Please enter a valid email address.");
      valid = false;
    }

    const strength = evaluatePasswordStrength(password);
    if (!strength.isStrong) {
      showFieldError("signupPassword", "signupPasswordError", "Password must meet all 5 strength rules before confirming.");
      valid = false;
    } else if (password !== confirmPassword) {
      showFieldError("confirmPassword", "confirmPasswordError", "Error: Password and Confirm Password do not match!");
      valid = false;
    }

    if (!isValidPhone(phone)) {
      showFieldError("phoneNo", "phoneNoError", "Use format 0300-0000000.");
      valid = false;
    }
    if (!isValidPhone(backupPhone)) {
      showFieldError("backupPhoneNo", "backupPhoneNoError", "Use format 0300-1111111.");
      valid = false;
    } else if (phone === backupPhone) {
      showFieldError("backupPhoneNo", "backupPhoneNoError", "Backup phone must differ from primary phone.");
      valid = false;
    }

    if (!address) {
      showFieldError("address", "addressError", "Please enter your current address.");
      valid = false;
    }
    if (!permanentAddress) {
      showFieldError("permanentAddress", "permanentAddressError", "Please enter your permanent address.");
      valid = false;
    }

    if (!valid) {
      showAlert(alertBox, "alert-danger", "Error: Please fix the highlighted fields above.");
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email)) {
      showFieldError("signupEmail", "signupEmailError", "An account with this email already exists.");
      showAlert(alertBox, "alert-warning", "Account already registered. Please log in instead.");
      return;
    }

    const today = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    const newUser = {
      fullName,
      email,
      password,
      phone,
      backupPhone,
      address,
      permanentAddress,
      preferredClinic: clinicName,
      registrationDate: today,
      status: "Current",
      doctorsConsulted: []
    };

    users.push(newUser);
    saveUsers(users);

    showAlert(alertBox, "alert-success", "Success! Signing you up... Switching to Login.");
    signupForm.reset();
    renderPasswordStrengthUI("", strengthElements);
    updateMatchStatus();

    setTimeout(() => {
      showMode("login");
      const loginEmailEl = document.getElementById("loginEmail");
      if (loginEmailEl) loginEmailEl.value = email;
    }, 1200);
  });
}

function showFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) input.classList.add("is-invalid");
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (input) input.classList.remove("is-invalid");
  if (errorEl) errorEl.textContent = "";
}

function showAlert(box, typeClass, message) {
  if (!box) return;
  box.className = `alert ${typeClass}`;
  box.textContent = message;
}

function hideAlert(box) {
  if (!box) return;
  box.className = "alert d-none";
  box.textContent = "";
}
