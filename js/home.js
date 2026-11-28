/* ==========================================================================
   MediSlot — Home Page Logic (Vanilla JS)
   Handles navigation, specialty search filtering, How It Works,
   Quick Appointment Booking, and Testimonials Carousel + Rating Average.
   ========================================================================== */

(function () {
  "use strict";

  // Helper: safely escape text before inserting into HTML
  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Helper: return clean inline SVG icon for each specialty
  function getSpecialtySvg(iconName) {
    var icons = {
      stethoscope:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3v6a4 4 0 0 0 8 0V3"/><path d="M8 13v3a5 5 0 0 0 10 0v-2"/><circle cx="18" cy="11" r="2"/></svg>',
      heart:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-9-9.5C1.6 8 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5C20 4.5 22.4 8 21 11.5 19 16.5 12 21 12 21z"/><polyline points="7 12 10 12 11.5 9.5 13 14.5 14.5 11.5 17 12"/></svg>',
      syringe:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2l4 4"/><path d="M17 7l3-3"/><path d="M19 9L8.7 19.3a2.4 2.4 0 0 1-3.4 0L4.7 18.7a2.4 2.4 0 0 1 0-3.4L15 5"/><path d="M9 11l4 4"/><path d="M5 19l-3 3"/></svg>',
      flask:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v5l-5.5 9.5A2 2 0 0 0 6.2 20h11.6a2 2 0 0 0 1.7-2.5L14 8V3"/><line x1="7.5" y1="15" x2="16.5" y2="15"/></svg>',
      child:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>',
      shield:
        '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l7 3v6c0 5-3.5 9.4-7 11-3.5-1.6-7-6-7-11V5l7-3z"/><path d="M9 12l2 2 4-4"/></svg>'
    };
    return icons[iconName] || icons.stethoscope;
  }

  // 1. Mobile hamburger toggle and shared list generation
  function initSharedNavigation() {
    var navList = document.getElementById("mainNavList");
    var footerLinks = document.getElementById("footerQuickLinks");
    var menuToggle = document.getElementById("mobileMenuToggle");
    var primaryNav = document.getElementById("primaryNav");
    var noticeBox = document.getElementById("moduleNotice");

    if (navList && Array.isArray(HOME_NAV_LINKS)) {
      navList.innerHTML = HOME_NAV_LINKS.map(function (item) {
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

    if (footerLinks && Array.isArray(HOME_FOOTER_LINKS)) {
      footerLinks.innerHTML = HOME_FOOTER_LINKS.map(function (item) {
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

    // Handle teammate module links politely so there are no dead links
    document.addEventListener("click", function (event) {
      var target = event.target.closest("[data-module-link]");
      if (!target || !noticeBox) return;
      event.preventDefault();
      var name = target.getAttribute("data-module-link");
      noticeBox.innerHTML =
        "<span><strong>" +
        escapeHtml(name) +
        "</strong> is maintained on another MediSlot team branch. You can use Quick Booking below in the meantime.</span>" +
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

  // 2. Specialty cards rendering & live search filtering
  function initSpecialties() {
    var grid = document.getElementById("specialtiesGrid");
    var emptyMessage = document.getElementById("specialtiesNoResults");
    var searchForm = document.getElementById("specialtySearchForm");
    var searchInput = document.getElementById("specialtySearchInput");
    var clearBtn = document.getElementById("clearSearchBtn");
    var resetBtn = document.getElementById("resetSpecialtiesBtn");
    var statusLabel = document.getElementById("searchResultStatus");

    if (!grid || !Array.isArray(SPECIALTIES_DATA)) return;

    function renderCards(items, queryText) {
      if (!items.length) {
        grid.innerHTML = "";
        if (emptyMessage) emptyMessage.hidden = false;
        if (statusLabel) {
          statusLabel.textContent = 'No results found for "' + queryText + '".';
        }
        return;
      }

      if (emptyMessage) emptyMessage.hidden = true;
      if (statusLabel) {
        statusLabel.textContent = queryText
          ? "Showing " + items.length + " specialty match(es)."
          : "Showing all " + items.length + " clinic specialties.";
      }

      grid.innerHTML = items
        .map(function (item) {
          return (
            '<div class="col-12 col-md-6 col-lg-4">' +
            '<article class="ms-card ms-specialty-card">' +
            '<div class="ms-icon-circle" aria-hidden="true">' +
            getSpecialtySvg(item.icon) +
            "</div>" +
            '<h3 class="h5 mt-3 mb-2">' +
            escapeHtml(item.name) +
            "</h3>" +
            '<p class="mb-2">' +
            escapeHtml(item.summary) +
            "</p>" +
            '<p class="ms-meta-tag mb-3">' +
            escapeHtml(item.duration) +
            "</p>" +
            '<button type="button" class="ms-btn-outline js-select-specialty" data-doctor-id="' +
            escapeHtml(item.doctorId) +
            '">Book Specialty</button>' +
            "</article>" +
            "</div>"
          );
        })
        .join("");
    }

    function filterSpecialties() {
      var raw = searchInput ? searchInput.value : "";
      var query = raw.trim().toLowerCase();

      if (clearBtn) {
        clearBtn.hidden = query.length === 0;
      }

      if (!query) {
        renderCards(SPECIALTIES_DATA, "");
        return;
      }

      var filtered = SPECIALTIES_DATA.filter(function (item) {
        var haystack = (item.name + " " + item.summary + " " + item.keywords).toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      renderCards(filtered, raw.trim());
    }

    renderCards(SPECIALTIES_DATA, "");

    if (searchInput) {
      searchInput.addEventListener("input", filterSpecialties);
    }

    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterSpecialties();
        var section = document.getElementById("specialties");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      });
    }

    function resetSearch() {
      if (searchInput) searchInput.value = "";
      filterSpecialties();
      if (searchInput) searchInput.focus();
    }

    if (clearBtn) clearBtn.addEventListener("click", resetSearch);
    if (resetBtn) resetBtn.addEventListener("click", resetSearch);

    // Clicking "Book Specialty" pre-selects the matching doctor in Quick Booking
    grid.addEventListener("click", function (event) {
      var btn = event.target.closest(".js-select-specialty");
      if (!btn) return;
      var doctorId = btn.getAttribute("data-doctor-id");
      var doctorSelect = document.getElementById("quickDoctorSelect");
      var bookingSection = document.getElementById("quick-booking");
      if (doctorSelect && doctorId) {
        doctorSelect.value = doctorId;
      }
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: "smooth" });
      }
      if (doctorSelect) doctorSelect.focus();
    });
  }

  // 3. How It Works (3 steps generated from JS array)
  function initHowItWorks() {
    var list = document.getElementById("howItWorksList");
    if (!list || !Array.isArray(HOW_IT_WORKS_DATA)) return;

    list.innerHTML = HOW_IT_WORKS_DATA.map(function (stepItem) {
      return (
        '<li class="col-12 col-md-4">' +
        '<article class="ms-card">' +
        '<span class="ms-step-badge">' +
        escapeHtml(stepItem.step) +
        "</span>" +
        '<h3 class="h5 mt-3 mb-2">' +
        escapeHtml(stepItem.title) +
        "</h3>" +
        '<p class="mb-0">' +
        escapeHtml(stepItem.description) +
        "</p>" +
        "</article>" +
        "</li>"
      );
    }).join("");
  }

  // 4. Quick Appointment Booking widget (from wireframe)
  function initQuickBooking() {
    var doctorSelect = document.getElementById("quickDoctorSelect");
    var dateInput = document.getElementById("quickDateInput");
    var form = document.getElementById("quickBookingForm");
    var errorBox = document.getElementById("quickBookingError");
    var successBox = document.getElementById("quickBookingSuccess");
    var confirmationIdEl = document.getElementById("quickConfirmationId");
    var summaryEl = document.getElementById("quickBookingSummary");
    var resetBookingBtn = document.getElementById("bookAnotherBtn");

    if (doctorSelect && Array.isArray(QUICK_DOCTORS_DATA)) {
      doctorSelect.innerHTML = QUICK_DOCTORS_DATA.map(function (doc) {
        return (
          '<option value="' +
          escapeHtml(doc.id) +
          '">' +
          escapeHtml(doc.name) +
          " — " +
          escapeHtml(doc.specialty) +
          "</option>"
        );
      }).join("");
    }

    // Set minimum date to today so past dates are blocked
    var todayIso = new Date().toISOString().split("T")[0];
    if (dateInput) {
      dateInput.setAttribute("min", todayIso);
    }

    var bookingCount = 1024;

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var selectedDate = dateInput ? dateInput.value.trim() : "";
        var selectedDoctorOption =
          doctorSelect && doctorSelect.selectedIndex >= 0
            ? doctorSelect.options[doctorSelect.selectedIndex]
            : null;

        if (!selectedDoctorOption) {
          if (errorBox) {
            errorBox.textContent = "Please select a doctor first.";
            errorBox.hidden = false;
          }
          if (doctorSelect) doctorSelect.setAttribute("aria-invalid", "true");
          return;
        }

        if (!selectedDate) {
          if (errorBox) {
            errorBox.textContent = "Please select a date first.";
            errorBox.hidden = false;
          }
          if (dateInput) {
            dateInput.setAttribute("aria-invalid", "true");
            dateInput.focus();
          }
          return;
        }

        if (selectedDate < todayIso) {
          if (errorBox) {
            errorBox.textContent = "Please choose today or an upcoming clinic date.";
            errorBox.hidden = false;
          }
          if (dateInput) {
            dateInput.setAttribute("aria-invalid", "true");
            dateInput.focus();
          }
          return;
        }

        if (errorBox) errorBox.hidden = true;
        if (dateInput) dateInput.removeAttribute("aria-invalid");
        if (doctorSelect) doctorSelect.removeAttribute("aria-invalid");

        if (confirmationIdEl) confirmationIdEl.textContent = "#MS" + bookingCount;
        if (summaryEl) {
          summaryEl.textContent =
            selectedDoctorOption.text + " on " + selectedDate + ".";
        }
        bookingCount += 1;
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      });
    }

    if (resetBookingBtn && form && successBox) {
      resetBookingBtn.addEventListener("click", function () {
        successBox.hidden = true;
        form.hidden = false;
        if (dateInput) dateInput.value = "";
        if (errorBox) errorBox.hidden = true;
        if (doctorSelect) doctorSelect.focus();
      });
    }
  }

  // 5. Testimonials Carousel + Dynamic Average Rating Calculation
  function initTestimonialsCarousel() {
    var avgEl = document.getElementById("averageRatingDisplay");
    var slideCard = document.getElementById("testimonialSlide");
    var dotsContainer = document.getElementById("carouselDots");
    var prevBtn = document.getElementById("prevTestimonialBtn");
    var nextBtn = document.getElementById("nextTestimonialBtn");

    var items = Array.isArray(TESTIMONIALS_DATA) ? TESTIMONIALS_DATA : [];

    // Calculate average rating from array safely
    if (avgEl) {
      if (items.length === 0) {
        avgEl.textContent = "No patient reviews yet.";
      } else {
        var totalRating = items.reduce(function (sum, item) {
          var num = Number(item.rating);
          return sum + (isNaN(num) ? 0 : num);
        }, 0);
        var avg = (totalRating / items.length).toFixed(1);
        avgEl.textContent =
          "Average Rating: " + avg + " / 5.0 (from " + items.length + " verified reviews)";
      }
    }

    if (!slideCard || !dotsContainer || items.length === 0) {
      if (slideCard) {
        slideCard.innerHTML = "<p class='mb-0'>Testimonials are currently unavailable.</p>";
      }
      return;
    }

    var currentIndex = 0;

    function buildStars(count) {
      var safeCount = Math.max(0, Math.min(5, Math.round(Number(count) || 0)));
      var starsHtml = "";
      for (var i = 1; i <= 5; i += 1) {
        var filled = i <= safeCount ? "ms-star-filled" : "ms-star-empty";
        starsHtml += '<span class="' + filled + '" aria-hidden="true">&#9733;</span>';
      }
      return (
        '<div class="ms-rating-stars" aria-label="' +
        safeCount +
        ' out of 5 stars">' +
        starsHtml +
        "</div>"
      );
    }

    function renderSlide(index) {
      var item = items[index];
      slideCard.innerHTML =
        buildStars(item.rating) +
        '<blockquote class="ms-quote my-3">&ldquo;' +
        escapeHtml(item.quote) +
        "&rdquo;</blockquote>" +
        '<p class="ms-quote-author mb-1">' +
        escapeHtml(item.patient) +
        "</p>" +
        '<p class="ms-meta-tag mb-0">' +
        escapeHtml(item.visitType) +
        "</p>";

      var dotButtons = dotsContainer.querySelectorAll("button");
      dotButtons.forEach(function (dot, idx) {
        var isCurrent = idx === index;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-pressed", String(isCurrent));
      });
    }

    // Build dot controls from array length
    dotsContainer.innerHTML = items
      .map(function (item, idx) {
        return (
          '<button type="button" class="ms-carousel-dot' +
          (idx === 0 ? " is-active" : "") +
          '" data-slide-index="' +
          idx +
          '" aria-label="Show review ' +
          (idx + 1) +
          " by " +
          escapeHtml(item.patient) +
          '" aria-pressed="' +
          (idx === 0 ? "true" : "false") +
          '"></button>'
        );
      })
      .join("");

    renderSlide(currentIndex);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        renderSlide(currentIndex);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % items.length;
        renderSlide(currentIndex);
      });
    }

    // Keyboard arrow support when focus is inside carousel
    var carouselWrapper = slideCard.closest(".ms-carousel");
    if (carouselWrapper) {
      carouselWrapper.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          currentIndex = (currentIndex - 1 + items.length) % items.length;
          renderSlide(currentIndex);
        } else if (event.key === "ArrowRight") {
          currentIndex = (currentIndex + 1) % items.length;
          renderSlide(currentIndex);
        }
      });
    }

    dotsContainer.addEventListener("click", function (event) {
      var dot = event.target.closest("[data-slide-index]");
      if (!dot) return;
      var idx = Number(dot.getAttribute("data-slide-index"));
      if (!isNaN(idx) && idx >= 0 && idx < items.length) {
        currentIndex = idx;
        renderSlide(currentIndex);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initSharedNavigation();
    initSpecialties();
    initHowItWorks();
    initQuickBooking();
    initTestimonialsCarousel();
  });
})();
