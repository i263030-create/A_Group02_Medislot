/* ==========================================================================
   MediSlot — About Clinic Page Logic (Vanilla JS)
   Renders navigation, animated counters, Mission & Vision, Values, and Team.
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

  function getMissionVisionSvg(iconName) {
    if (iconName === "eye") {
      return (
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>' +
        '<circle cx="12" cy="12" r="3"/>' +
        "</svg>"
      );
    }
    return (
      '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<circle cx="12" cy="12" r="5"/>' +
      '<circle cx="12" cy="12" r="1.5"/>' +
      "</svg>"
    );
  }

  // 1. Shared header & footer lists + mobile toggle
  function initSharedNavigation() {
    var navList = document.getElementById("mainNavList");
    var footerLinks = document.getElementById("footerQuickLinks");
    var menuToggle = document.getElementById("mobileMenuToggle");
    var primaryNav = document.getElementById("primaryNav");
    var noticeBox = document.getElementById("moduleNotice");

    if (navList && Array.isArray(ABOUT_NAV_LINKS)) {
      navList.innerHTML = ABOUT_NAV_LINKS.map(function (item) {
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

    if (footerLinks && Array.isArray(ABOUT_FOOTER_LINKS)) {
      footerLinks.innerHTML = ABOUT_FOOTER_LINKS.map(function (item) {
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
        "</strong> is maintained on another MediSlot team branch. You can use Book Appointment to schedule a visit.</span>" +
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

  // 2. Animated Counters (Patients, Doctors, Specialties, Years)
  function initCounters() {
    var container = document.getElementById("aboutCountersGrid");
    if (!container || !Array.isArray(ABOUT_COUNTERS_DATA)) return;

    container.innerHTML = ABOUT_COUNTERS_DATA.map(function (item) {
      return (
        '<div class="col-6 col-lg-3">' +
        '<article class="ms-card">' +
        '<p class="ms-counter-value mb-1" data-target="' +
        escapeHtml(item.target) +
        '" data-suffix="' +
        escapeHtml(item.suffix) +
        '">0' +
        escapeHtml(item.suffix) +
        "</p>" +
        '<p class="mb-0 fw-semibold">' +
        escapeHtml(item.label) +
        "</p>" +
        "</article>" +
        "</div>"
      );
    }).join("");

    var counterElements = container.querySelectorAll(".ms-counter-value");
    var hasAnimated = false;

    function runCounterAnimation() {
      if (hasAnimated) return;
      hasAnimated = true;

      var prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      counterElements.forEach(function (el) {
        var target = Number(el.getAttribute("data-target")) || 0;
        var suffix = el.getAttribute("data-suffix") || "";

        if (prefersReducedMotion || target <= 0) {
          el.textContent = target.toLocaleString() + suffix;
          return;
        }

        var durationMs = 1100;
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / durationMs, 1);
          var current = Math.floor(progress * target);
          el.textContent = current.toLocaleString() + suffix;
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString() + suffix;
          }
        }

        window.requestAnimationFrame(step);
      });
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounterAnimation();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(container);
    } else {
      runCounterAnimation();
    }
  }

  // 3. Mission & Vision Cards
  function initMissionVision() {
    var container = document.getElementById("missionVisionGrid");
    if (!container || !Array.isArray(MISSION_VISION_DATA)) return;

    container.innerHTML = MISSION_VISION_DATA.map(function (item) {
      return (
        '<div class="col-12 col-md-6">' +
        '<article class="ms-card">' +
        '<div class="ms-icon-circle mb-3">' +
        getMissionVisionSvg(item.icon) +
        "</div>" +
        '<h3 class="h4 mb-2">' +
        escapeHtml(item.title) +
        "</h3>" +
        '<p class="mb-0">' +
        escapeHtml(item.description) +
        "</p>" +
        "</article>" +
        "</div>"
      );
    }).join("");
  }

  // 4. Values Cards
  function initValues() {
    var container = document.getElementById("valuesGrid");
    if (!container || !Array.isArray(CLINIC_VALUES_DATA)) return;

    container.innerHTML = CLINIC_VALUES_DATA.map(function (item, index) {
      return (
        '<div class="col-12 col-md-6 col-lg-3">' +
        '<article class="ms-card">' +
        '<span class="ms-step-badge mb-3">0' +
        (index + 1) +
        "</span>" +
        '<h3 class="h5 mb-2">' +
        escapeHtml(item.title) +
        "</h3>" +
        '<p class="mb-0">' +
        escapeHtml(item.description) +
        "</p>" +
        "</article>" +
        "</div>"
      );
    }).join("");
  }

  // 5. Medical Team Cards
  function initTeam() {
    var container = document.getElementById("teamGrid");
    if (!container || !Array.isArray(TEAM_MEMBERS_DATA)) return;

    container.innerHTML = TEAM_MEMBERS_DATA.map(function (member) {
      return (
        '<div class="col-12 col-md-6 col-lg-3">' +
        '<article class="ms-card">' +
        '<div class="ms-team-avatar mb-3" aria-hidden="true">' +
        escapeHtml(member.initials) +
        "</div>" +
        '<h3 class="h5 mb-1">' +
        escapeHtml(member.name) +
        "</h3>" +
        '<p class="ms-meta-tag mb-1">' +
        escapeHtml(member.role) +
        "</p>" +
        '<p class="ms-helper-text mb-2">' +
        escapeHtml(member.experience) +
        "</p>" +
        '<p class="mb-3">' +
        escapeHtml(member.bio) +
        "</p>" +
        '<a href="../index.html#quick-booking" class="ms-btn-outline">Book Visit</a>' +
        "</article>" +
        "</div>"
      );
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSharedNavigation();
    initCounters();
    initMissionVision();
    initValues();
    initTeam();
  });
})();
