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

  document.addEventListener("DOMContentLoaded", function () {
    initSharedNavigation();
    initLocationDetails();
  });
})();
