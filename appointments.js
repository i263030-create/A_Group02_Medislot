// =========================================================
// MediSlot My Appointments Logic (js/appointments.js)
// Pure Vanilla JavaScript (no frameworks, no jQuery)
// =========================================================

// localStorage keys (matches js/login.js for the current user)
const CURRENT_USER_STORAGE_KEY = "medislot_current_user";
const APPOINTMENTS_STORAGE_KEY = "mediSlotAppointments";

// Track active countdown timer, "Show all" toggle, and selected appointment ID
let countdownTimerId = null;
let showAllPrevious = false;
let activeAppointmentId = null;

// Start when the HTML document has finished loading
document.addEventListener("DOMContentLoaded", initializeAppointmentsPage);

/**
 * Checks login state, loads booked appointments from localStorage, and sets up the page.
 */
function initializeAppointmentsPage() {
  const currentUser = getLoggedInUser();

  // If nobody is logged in, redirect to the login page
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  // Render only the appointments actually booked by this student
  renderAllAppointments(currentUser.email);

  // Wire up modal buttons, form validation, and Show all toggle
  setupCancelModal(currentUser.email);
  setupRescheduleModal(currentUser.email);
  setupShowAllButton(currentUser.email);
}

// =========================================================
// localStorage Helper Functions
// =========================================================

/**
 * Reads the currently logged-in user object from localStorage (or returns null).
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
 * Reads the full appointments array from localStorage under mediSlotAppointments.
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
 * Saves the updated appointments array into localStorage under mediSlotAppointments.
 */
function saveAppointmentsToStorage(appointmentsList) {
  localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointmentsList));
}

/**
 * Returns only the appointments booked by the logged-in student's email.
 */
function getUserAppointments(userEmail) {
  return getAppointmentsFromStorage().filter((apt) => {
    const owner = (apt.ownerEmail || apt.email || "").toLowerCase();
    return owner === userEmail.toLowerCase();
  });
}

// =========================================================
// Rendering Upcoming & Previous Sections
// =========================================================

/**
 * Renders both the Upcoming and Previous Appointments sections for the current user.
 */
function renderAllAppointments(userEmail) {
  const userAppointments = getUserAppointments(userEmail);
  const upcomingList = userAppointments.filter((apt) => apt.status === "upcoming");
  const previousList = userAppointments.filter((apt) => apt.status === "previous");

  renderUpcomingSection(upcomingList);
  renderPreviousSection(previousList);
}

/**
 * Displays upcoming appointments with a live countdown, or an empty state with Book Now.
 */
function renderUpcomingSection(upcomingList) {
  const container = document.getElementById("upcomingContainer");
  if (!container) return;

  // Clear any old countdown timer before rebuilding the DOM
  if (countdownTimerId !== null) {
    clearInterval(countdownTimerId);
    countdownTimerId = null;
  }

  container.innerHTML = "";

  // Empty state when there is no upcoming appointment
  if (upcomingList.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state-box";

    const message = document.createElement("p");
    message.className = "mb-3 fw-semibold";
    message.textContent = "No upcoming appointments";

    const bookBtn = document.createElement("a");
    bookBtn.href = "../index.html";
    bookBtn.className = "btn btn-navy btn-sm fw-semibold px-3";
    bookBtn.textContent = "Book Now";

    emptyBox.appendChild(message);
    emptyBox.appendChild(bookBtn);
    container.appendChild(emptyBox);
    return;
  }

  // Render each upcoming appointment card with Reschedule and Cancel buttons underneath
  upcomingList.forEach((apt) => {
    const card = document.createElement("div");
    card.className = "upcoming-box mb-3";

    const countdownText = document.createElement("p");
    countdownText.className = "upcoming-countdown mb-1";
    countdownText.dataset.countdownId = apt.id;
    countdownText.textContent = formatUpcomingCountdown(apt);

    const scheduleInfo = document.createElement("p");
    scheduleInfo.className = "upcoming-datetime mb-0";
    scheduleInfo.textContent = `Scheduled for ${formatReadableDateTime(apt.datetime)}`;

    const actionsRow = document.createElement("div");
    actionsRow.className = "d-flex flex-wrap gap-2 mt-3 upcoming-actions";

    const rescheduleBtn = document.createElement("button");
    rescheduleBtn.type = "button";
    rescheduleBtn.className = "btn btn-navy btn-sm fw-semibold px-3";
    rescheduleBtn.textContent = "Reschedule";
    rescheduleBtn.addEventListener("click", () => openRescheduleModal(apt));

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-outline-danger btn-sm fw-semibold px-3";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => openCancelModal(apt));

    actionsRow.appendChild(rescheduleBtn);
    actionsRow.appendChild(cancelBtn);

    card.appendChild(countdownText);
    card.appendChild(scheduleInfo);
    card.appendChild(actionsRow);
    container.appendChild(card);
  });

  // Update the live countdown every second so it stays accurate and catches 0 immediately
  countdownTimerId = setInterval(() => {
    upcomingList.forEach((apt) => {
      const label = container.querySelector(`[data-countdown-id="${apt.id}"]`);
      if (label) {
        label.textContent = formatUpcomingCountdown(apt);
      }
    });
  }, 1000);
}

/**
 * Formats the live countdown text like "Check-up with Dr. Asia in 1hr : 48min".
 */
function formatUpcomingCountdown(appointment) {
  const diffMs = new Date(appointment.datetime).getTime() - Date.now();

  // When countdown reaches 0 or past
  if (diffMs <= 0) {
    return "Your appointment is starting now";
  }

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  const paddedMinutes = String(minutes).padStart(2, "0");

  let timeText = `${hours}hr : ${paddedMinutes}min`;
  if (days > 0) {
    timeText = `${days}d ${hours}hr : ${paddedMinutes}min`;
  }

  const title = appointment.title || appointment.type || "Check-up";
  return `${title} with ${appointment.doctor} in ${timeText}`;
}

/**
 * Formats an ISO date string into a readable local date and time label.
 */
function formatReadableDateTime(isoString) {
  const dateObj = new Date(isoString);
  return dateObj.toLocaleString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

/**
 * Displays up to 3 previous appointments (or all when "Show all" is active).
 */
function renderPreviousSection(previousList) {
  const listElement = document.getElementById("previousList");
  const showAllBtn = document.getElementById("showAllBtn");
  if (!listElement || !showAllBtn) return;

  listElement.innerHTML = "";

  // Empty state when there are no previous appointments
  if (previousList.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.className = "list-group-item empty-state-box";
    emptyMessage.textContent = "No previous appointments yet.";
    listElement.appendChild(emptyMessage);
    showAllBtn.classList.add("d-none");
    return;
  }

  // Show only the first 3 unless the user clicked "Show all"
  const visibleItems = showAllPrevious ? previousList : previousList.slice(0, 3);

  visibleItems.forEach((apt) => {
    const item = document.createElement("li");
    item.className = "list-group-item previous-item";
    const title = apt.title || apt.type || "Appointment";
    const dateText = apt.dateLabel || (apt.datetime ? formatReadableDateTime(apt.datetime) : "");
    item.textContent = dateText
      ? `${title} with ${apt.doctor} on ${dateText}`
      : `${title} with ${apt.doctor}`;
    listElement.appendChild(item);
  });

  // Show or hide the "Show all" toggle button based on total count
  if (previousList.length > 3) {
    showAllBtn.classList.remove("d-none");
    showAllBtn.textContent = showAllPrevious ? "Show less" : "Show all";
  } else {
    showAllBtn.classList.add("d-none");
  }
}

/**
 * Wires up the "Show all" button to toggle between 3 items and all previous appointments.
 */
function setupShowAllButton(userEmail) {
  const showAllBtn = document.getElementById("showAllBtn");
  if (!showAllBtn) return;

  showAllBtn.addEventListener("click", () => {
    showAllPrevious = !showAllPrevious;
    renderAllAppointments(userEmail);
  });
}

// =========================================================
// Cancel Modal Logic
// =========================================================

/**
 * Opens the Cancel Confirmation modal with the selected doctor's name.
 */
function openCancelModal(appointment) {
  activeAppointmentId = appointment.id;
  const messageEl = document.getElementById("cancelModalMessage");
  messageEl.textContent = `Are you sure you want to cancel your appointment with ${appointment.doctor}?`;

  const cancelModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("cancelModal"));
  cancelModal.show();
}

/**
 * Handles the "Yes Cancel" button click, saves to localStorage, and refreshes the UI.
 */
function setupCancelModal(userEmail) {
  const confirmCancelBtn = document.getElementById("confirmCancelBtn");
  if (!confirmCancelBtn) return;

  confirmCancelBtn.addEventListener("click", () => {
    if (!activeAppointmentId) return;

    const allAppointments = getAppointmentsFromStorage();
    const updatedList = allAppointments.map((apt) => {
      if (apt.id === activeAppointmentId) {
        return { ...apt, status: "cancelled" };
      }
      return apt;
    });

    saveAppointmentsToStorage(updatedList);
    activeAppointmentId = null;

    const modalEl = document.getElementById("cancelModal");
    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    renderAllAppointments(userEmail);
  });
}

// =========================================================
// Reschedule Modal & Validation Logic
// =========================================================

/**
 * Opens the Reschedule modal, pre-fills current date/time, and clears old errors.
 */
function openRescheduleModal(appointment) {
  activeAppointmentId = appointment.id;

  const dateInput = document.getElementById("rescheduleDate");
  const timeInput = document.getElementById("rescheduleTime");

  // Set minimum selectable date to today (YYYY-MM-DD in local time)
  dateInput.min = getTodayDateString();

  // Pre-fill inputs with the appointment's current date and time
  const currentDt = new Date(appointment.datetime);
  dateInput.value = formatDateForInput(currentDt);
  timeInput.value = formatTimeForInput(currentDt);

  clearRescheduleErrors();

  const rescheduleModal = bootstrap.Modal.getOrCreateInstance(document.getElementById("rescheduleModal"));
  rescheduleModal.show();
}

/**
 * Sets up live input validation and submit handling for the Reschedule modal form.
 */
function setupRescheduleModal(userEmail) {
  const form = document.getElementById("rescheduleForm");
  const dateInput = document.getElementById("rescheduleDate");
  const timeInput = document.getElementById("rescheduleTime");

  // Live validation as user picks date or time
  dateInput.addEventListener("input", () => validateRescheduleInputs());
  timeInput.addEventListener("input", () => validateRescheduleInputs());

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateRescheduleInputs()) {
      return;
    }

    const newDate = dateInput.value;
    const newTime = timeInput.value;
    const updatedDateTime = new Date(`${newDate}T${newTime}:00`);

    // Update the matching appointment in localStorage
    const allAppointments = getAppointmentsFromStorage();
    const updatedList = allAppointments.map((apt) => {
      if (apt.id === activeAppointmentId) {
        return { ...apt, datetime: updatedDateTime.toISOString() };
      }
      return apt;
    });

    saveAppointmentsToStorage(updatedList);
    activeAppointmentId = null;

    const modalEl = document.getElementById("rescheduleModal");
    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    renderAllAppointments(userEmail);
  });
}

/**
 * Validates reschedule date (required, not in past) and time (required, 9:00 am - 8:00 pm).
 */
function validateRescheduleInputs() {
  clearRescheduleErrors();

  const dateInput = document.getElementById("rescheduleDate");
  const timeInput = document.getElementById("rescheduleTime");
  const dateVal = dateInput.value;
  const timeVal = timeInput.value;
  let isValid = true;

  // Check required date and ensure it is not before today
  if (!dateVal) {
    showRescheduleFieldError("rescheduleDate", "rescheduleDateError", "Please select a date.");
    isValid = false;
  } else if (dateVal < getTodayDateString()) {
    showRescheduleFieldError("rescheduleDate", "rescheduleDateError", "Date cannot be in the past.");
    isValid = false;
  }

  // Check required time and clinic hours (09:00 to 20:00)
  if (!timeVal) {
    showRescheduleFieldError("rescheduleTime", "rescheduleTimeError", "Please select a time.");
    isValid = false;
  } else if (timeVal < "09:00" || timeVal > "20:00") {
    showRescheduleFieldError(
      "rescheduleTime",
      "rescheduleTimeError",
      "Time must be between 9:00 am and 8:00 pm (clinic hours)."
    );
    isValid = false;
  }

  // If both date and time are valid individually, verify the combined date-time is in the future
  if (isValid) {
    const chosenDateTime = new Date(`${dateVal}T${timeVal}:00`);
    if (chosenDateTime.getTime() <= Date.now()) {
      showRescheduleFormError("Please choose a future date and time.");
      timeInput.classList.add("is-invalid");
      isValid = false;
    }
  }

  return isValid;
}

/**
 * Shows a red validation error under a reschedule input field.
 */
function showRescheduleFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  if (input) input.classList.add("is-invalid");
  if (errorBox) errorBox.textContent = message;
}

/**
 * Shows a red form-level error inside the reschedule modal.
 */
function showRescheduleFormError(message) {
  const box = document.getElementById("rescheduleFormError");
  if (!box) return;
  box.textContent = message;
  box.classList.remove("d-none");
}

/**
 * Clears all validation errors inside the reschedule modal.
 */
function clearRescheduleErrors() {
  ["rescheduleDate", "rescheduleTime"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.classList.remove("is-invalid");
  });

  ["rescheduleDateError", "rescheduleTimeError"].forEach((id) => {
    const err = document.getElementById(id);
    if (err) err.textContent = "";
  });

  const formErr = document.getElementById("rescheduleFormError");
  if (formErr) {
    formErr.textContent = "";
    formErr.classList.add("d-none");
  }
}

/**
 * Returns today's local date as "YYYY-MM-DD".
 */
function getTodayDateString() {
  return formatDateForInput(new Date());
}

/**
 * Formats a Date object as "YYYY-MM-DD" for an <input type="date">.
 */
function formatDateForInput(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Formats a Date object as "HH:MM" for an <input type="time">.
 */
function formatTimeForInput(dateObj) {
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}
