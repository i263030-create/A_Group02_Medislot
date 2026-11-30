/* ==========================================================================
   MediSlot — Contact & Location Page Logic (Vanilla JS)
   Renders contact info, clinic hours, map landmarks, and directions panel.
   ========================================================================== */

(function () {
  "use strict";

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getContactSvg(iconName) {
    if (iconName === "phone") {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.09 10.9a16 16 0 0 0 4 4l1.26-1.23a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    }
    if (iconName === "mail") {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>';
    }
    return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 6-9 13-9 13s-9-7-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  }

  // 1. Shared header & footer lists + mobile toggle
  function initSharedNavigation() {
    var navList = document.getElementById("mainNavList");
    var footerLinks = document.getElementById("footerQuickLinks");
    var menuToggle = document.getElementById("mobileMenuToggle");
    var primaryNav = document.getElementById("primaryNav");
    var noticeBox = document.getElementById("moduleNotice");

    if (navList && Array.isArray(LOCATION_NAV_LINKS)) {
      navList.innerHTML = LOCATION_NAV_LINKS.map(function (item) {
        var activeClass = item.active ? " is-active" : "";
        var ariaCurrent = item.active ? ' aria-current="page"' : "";
        var moduleAttr = item.moduleName ? ' data-module-link="' + escapeHtml(item.moduleName) + '"' : "";
        return (
          '<li><a href="' +
          escapeHtml(item.href) +
          '" class="ms-nav-link' +
          activeClass +
          '"' +
          ariaCurrent +
          moduleAttr +
          ">" +
          escapeHtml(item.label) +
          "</a></li>"
        );
      }).join("");
    }

    if (footerLinks && Array.isArray(LOCATION_FOOTER_LINKS)) {
      footerLinks.innerHTML = LOCATION_FOOTER_LINKS.map(function (item) {
        return '<li><a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.label) + "</a></li>";
      }).join("");
    }

    if (menuToggle && primaryNav) {
      menuToggle.addEventListener("click", function () {
        var isOpen = primaryNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
          primaryNav.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.focus();
        }
      });
    }

    document.addEventListener("click", function (event) {
      var target = event.target.closest("[data-module-link]");
      if (!target || !noticeBox) return;
      event.preventDefault();
      var name = target.getAttribute("data-module-link");
      noticeBox.innerHTML =
        "<span><strong>" +
        escapeHtml(name) +
        "</strong> is maintained on another MediSlot team branch. You can send us a message below or call (555) 123-4567.</span>" +
        '<button type="button" class="ms-btn-outline ms-btn-sm" id="dismissModuleNotice">Dismiss</button>';
      noticeBox.hidden = false;
      var dismissBtn = document.getElementById("dismissModuleNotice");
      if (dismissBtn) {
        dismissBtn.addEventListener("click", function () {
          noticeBox.hidden = true;
        });
      }
      if (primaryNav && primaryNav.classList.contains("is-open") && menuToggle) {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Contact details, clinic hours, landmarks, and directions panel
  function initLocationDetails() {
    var contactList = document.getElementById("contactInfoList");
    var hoursList = document.getElementById("clinicHoursList");
    var landmarksList = document.getElementById("mapLandmarksList");
    var directionsList = document.getElementById("directionsStepsList");
    var directionsBtn = document.getElementById("toggleDirectionsBtn");
    var directionsPanel = document.getElementById("directionsPanel");

    if (contactList && Array.isArray(CONTACT_INFO_DATA)) {
      contactList.innerHTML = CONTACT_INFO_DATA.map(function (item) {
        return (
          '<li class="ms-contact-item">' +
          '<span class="ms-contact-icon" aria-hidden="true">' +
          getContactSvg(item.icon) +
          "</span>" +
          '<div class="text-start">' +
          '<span class="ms-contact-label">' +
          escapeHtml(item.label) +
          "</span>" +
          '<a href="' +
          escapeHtml(item.href) +
          '" class="ms-contact-link">' +
          escapeHtml(item.value) +
          "</a>" +
          "</div>" +
          "</li>"
        );
      }).join("");
    }

    if (hoursList && Array.isArray(CLINIC_HOURS_DATA)) {
      hoursList.innerHTML = CLINIC_HOURS_DATA.map(function (row) {
        return (
          '<li class="ms-hours-item">' +
          '<span class="fw-semibold text-nowrap">' +
          escapeHtml(row.day) +
          "</span>" +
          "<span>" +
          escapeHtml(row.time) +
          "</span>" +
          "</li>"
        );
      }).join("");
    }

    if (landmarksList && Array.isArray(LANDMARKS_DATA)) {
      landmarksList.innerHTML = LANDMARKS_DATA.map(function (text) {
        return "<li>" + escapeHtml(text) + "</li>";
      }).join("");
    }

    if (directionsList && Array.isArray(DIRECTIONS_STEPS_DATA)) {
      directionsList.innerHTML = DIRECTIONS_STEPS_DATA.map(function (step) {
        return "<li>" + escapeHtml(step) + "</li>";
      }).join("");
    }

    if (directionsBtn && directionsPanel) {
      directionsBtn.addEventListener("click", function () {
        var willShow = directionsPanel.hidden;
        directionsPanel.hidden = !willShow;
        directionsBtn.setAttribute("aria-expanded", String(willShow));
        directionsBtn.textContent = willShow ? "Hide Directions" : "Get Directions";
      });
    }
  }

  // 3. Contact Form: live validation, 500-char counter, and safe localStorage draft
  function initContactForm() {
    var DRAFT_STORAGE_KEY = "medislot_contact_draft_v1";
    var MAX_MESSAGE_CHARS = 500;

    var form = document.getElementById("contactForm");
    var nameInput = document.getElementById("contactName");
    var emailInput = document.getElementById("contactEmail");
    var messageInput = document.getElementById("contactMessage");

    var nameError = document.getElementById("contactNameError");
    var emailError = document.getElementById("contactEmailError");
    var messageError = document.getElementById("contactMessageError");
    var charCountEl = document.getElementById("messageCharCount");
    var draftBanner = document.getElementById("draftStatusBanner");
    var statusBanner = document.getElementById("contactFormStatus");
    var clearDraftBtn = document.getElementById("clearDraftBtn");

    if (!form || !nameInput || !emailInput || !messageInput) return;

    var touched = {
      name: false,
      email: false,
      message: false
    };

    function safeRemoveDraft() {
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch (err) {
        // Ignore storage restrictions in private mode
      }
    }

    function safeLoadDraft() {
      try {
        var raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
        if (!raw) return null;
        var parsed = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          safeRemoveDraft();
          return null;
        }
        return {
          name: typeof parsed.name === "string" ? parsed.name : "",
          email: typeof parsed.email === "string" ? parsed.email : "",
          message: typeof parsed.message === "string" ? parsed.message.slice(0, MAX_MESSAGE_CHARS) : ""
        };
      } catch (err) {
        // Corrupted JSON in localStorage: clear it safely so the page never breaks
        safeRemoveDraft();
        return null;
      }
    }

    function safeSaveDraft() {
      var draftData = {
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value.slice(0, MAX_MESSAGE_CHARS)
      };

      if (!draftData.name && !draftData.email && !draftData.message) {
        safeRemoveDraft();
        return;
      }

      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftData));
      } catch (err) {
        // Ignore storage quota errors gracefully
      }
    }

    function updateCharCounter() {
      if (messageInput.value.length > MAX_MESSAGE_CHARS) {
        messageInput.value = messageInput.value.slice(0, MAX_MESSAGE_CHARS);
      }
      var len = messageInput.value.length;
      if (charCountEl) {
        charCountEl.textContent =
          len >= MAX_MESSAGE_CHARS
            ? len + " / " + MAX_MESSAGE_CHARS + " characters (limit reached)"
            : len + " / " + MAX_MESSAGE_CHARS + " characters";
      }
    }

    function setFieldError(inputEl, errorEl, message) {
      if (message) {
        inputEl.setAttribute("aria-invalid", "true");
        inputEl.classList.add("is-invalid-input");
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.hidden = false;
        }
        return false;
      }
      inputEl.removeAttribute("aria-invalid");
      inputEl.classList.remove("is-invalid-input");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
      return true;
    }

    function validateName(showError) {
      var val = nameInput.value.trim();
      var error = "";
      if (!val) {
        error = "Please enter your full name.";
      } else if (val.length < 2) {
        error = "Full name must be at least 2 characters long.";
      }
      if (showError) setFieldError(nameInput, nameError, error);
      return error === "";
    }

    function validateEmail(showError) {
      var val = emailInput.value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      var error = "";
      if (!val) {
        error = "Please enter your email address.";
      } else if (!emailPattern.test(val)) {
        error = "Please enter a valid email address (for example, name@example.com).";
      }
      if (showError) setFieldError(emailInput, emailError, error);
      return error === "";
    }

    function validateMessage(showError) {
      var val = messageInput.value.trim();
      var error = "";
      if (!val) {
        error = "Please enter your message.";
      } else if (val.length < 10) {
        error = "Message must be at least 10 characters long.";
      } else if (messageInput.value.length > MAX_MESSAGE_CHARS) {
        error = "Message cannot exceed 500 characters.";
      }
      if (showError) setFieldError(messageInput, messageError, error);
      return error === "";
    }

    // Restore any saved draft on page load
    var savedDraft = safeLoadDraft();
    if (savedDraft && (savedDraft.name || savedDraft.email || savedDraft.message)) {
      nameInput.value = savedDraft.name;
      emailInput.value = savedDraft.email;
      messageInput.value = savedDraft.message;
      if (draftBanner) {
        draftBanner.textContent = "Saved draft restored from this browser.";
        draftBanner.hidden = false;
      }
    }
    updateCharCounter();

    // Live input listeners: save draft and validate touched fields
    nameInput.addEventListener("input", function () {
      safeSaveDraft();
      if (touched.name) validateName(true);
    });
    nameInput.addEventListener("blur", function () {
      touched.name = true;
      validateName(true);
    });

    emailInput.addEventListener("input", function () {
      safeSaveDraft();
      if (touched.email) validateEmail(true);
    });
    emailInput.addEventListener("blur", function () {
      touched.email = true;
      validateEmail(true);
    });

    messageInput.addEventListener("input", function () {
      updateCharCounter();
      safeSaveDraft();
      if (touched.message) validateMessage(true);
    });
    messageInput.addEventListener("blur", function () {
      touched.message = true;
      validateMessage(true);
    });

    // Clear Draft button
    if (clearDraftBtn) {
      clearDraftBtn.addEventListener("click", function () {
        form.reset();
        touched.name = false;
        touched.email = false;
        touched.message = false;
        setFieldError(nameInput, nameError, "");
        setFieldError(emailInput, emailError, "");
        setFieldError(messageInput, messageError, "");
        updateCharCounter();
        safeRemoveDraft();
        if (statusBanner) statusBanner.hidden = true;
        if (draftBanner) {
          draftBanner.textContent = "Draft cleared.";
          draftBanner.hidden = false;
        }
        nameInput.focus();
      });
    }

    // Form submit validation
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      touched.name = true;
      touched.email = true;
      touched.message = true;

      var isNameValid = validateName(true);
      var isEmailValid = validateEmail(true);
      var isMessageValid = validateMessage(true);

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        if (statusBanner) statusBanner.hidden = true;
        if (!isNameValid) {
          nameInput.focus();
        } else if (!isEmailValid) {
          emailInput.focus();
        } else {
          messageInput.focus();
        }
        return;
      }

      var senderName = nameInput.value.trim();
      var refNumber = "#MSG" + String(Date.now()).slice(-4);

      form.reset();
      touched.name = false;
      touched.email = false;
      touched.message = false;
      setFieldError(nameInput, nameError, "");
      setFieldError(emailInput, emailError, "");
      setFieldError(messageInput, messageError, "");
      updateCharCounter();
      safeRemoveDraft();

      if (draftBanner) draftBanner.hidden = true;
      if (statusBanner) {
        statusBanner.textContent =
          "Thank you, " +
          senderName +
          ". Your message has been sent to MediSlot Clinic (Reference " +
          refNumber +
          ").";
        statusBanner.hidden = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSharedNavigation();
    initLocationDetails();
    initContactForm();
  });
})();
