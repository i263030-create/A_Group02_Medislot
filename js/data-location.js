/* ==========================================================================
   MediSlot — Contact & Location Page Data Arrays
   All lists (nav, footer, contact details, hours, landmarks, directions)
   are generated from these JS arrays.
   ========================================================================== */

var LOCATION_NAV_LINKS = [
  { label: "Home", href: "../index.html", active: false },
  { label: "About Clinic", href: "about.html", active: false },
  { label: "Contact & Location", href: "location.html", active: true },
  { label: "Doctors", href: "about.html#team", active: false },
  { label: "Book Appointment", href: "../index.html#quick-booking", active: false },
  { label: "My Account", href: "#my-account", active: false, moduleName: "My Account" },
  { label: "Health Hub", href: "#health-hub", active: false, moduleName: "Health Hub" }
];

var LOCATION_FOOTER_LINKS = [
  { label: "Home", href: "../index.html" },
  { label: "About Clinic", href: "about.html" },
  { label: "Contact & Location", href: "location.html" },
  { label: "Book Appointment", href: "../index.html#quick-booking" }
];

var CONTACT_INFO_DATA = [
  {
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:5551234567",
    icon: "phone"
  },
  {
    label: "Email",
    value: "info@medislot.pk",
    href: "mailto:info@medislot.pk",
    icon: "mail"
  },
  {
    label: "Address",
    value: "123 Clinic, Street No. 5, Health City, HC 90210",
    href: "#clinic-map-card",
    icon: "pin"
  }
];

var CLINIC_HOURS_DATA = [
  { day: "Monday - Friday", time: "8:00 AM - 8:00 PM" },
  { day: "Saturday", time: "8:00 AM - 8:00 PM" },
  { day: "Sunday", time: "Closed (On-Call Urgent Line)" }
];

var LANDMARKS_DATA = [
  "2 min walk from Health City Metro Stop",
  "Patient parking entrance on Street No. 5",
  "Wheelchair ramp at Main Reception Gate"
];

var DIRECTIONS_STEPS_DATA = [
  "Turn onto Street No. 5 from Main Health City Boulevard.",
  "Continue 200 meters past the Health City Metro Stop.",
  "MediSlot Clinic (Building 123) is on the right with patient parking."
];
