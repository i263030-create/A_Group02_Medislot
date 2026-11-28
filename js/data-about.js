/* ==========================================================================
   MediSlot — About Clinic Page Data Arrays
   All lists, cards, team members, and counters are generated from these arrays.
   ========================================================================== */

var ABOUT_NAV_LINKS = [
  { label: "Home", href: "../index.html", active: false },
  { label: "About Clinic", href: "about.html", active: true },
  { label: "Contact & Location", href: "location.html", active: false },
  { label: "Doctors", href: "about.html#team", active: false },
  { label: "Book Appointment", href: "../index.html#quick-booking", active: false },
  { label: "My Account", href: "#my-account", active: false, moduleName: "My Account" },
  { label: "Health Hub", href: "#health-hub", active: false, moduleName: "Health Hub" }
];

var ABOUT_FOOTER_LINKS = [
  { label: "Home", href: "../index.html" },
  { label: "About Clinic", href: "about.html" },
  { label: "Contact & Location", href: "location.html" },
  { label: "Book Appointment", href: "../index.html#quick-booking" }
];

var ABOUT_COUNTERS_DATA = [
  { id: "patients", target: 12500, suffix: "+", label: "Patients Cared For" },
  { id: "doctors", target: 18, suffix: "+", label: "Specialist Doctors" },
  { id: "departments", target: 6, suffix: "", label: "Clinic Specialties" },
  { id: "years", target: 10, suffix: "+", label: "Years Serving Health City" }
];

var MISSION_VISION_DATA = [
  {
    id: "mission",
    title: "Our Mission",
    description:
      "To make quality healthcare accessible, transparent, and easy to book for every patient and family.",
    icon: "target"
  },
  {
    id: "vision",
    title: "Our Vision",
    description:
      "A healthier community with better lives through compassionate physicians and stress-free clinic visits.",
    icon: "eye"
  }
];

var CLINIC_VALUES_DATA = [
  {
    title: "Compassion First",
    description: "Every patient is welcomed with respect, patience, and attentive listening."
  },
  {
    title: "Accessible Care",
    description: "Simple 2-minute online booking and extended clinic hours from 8 AM to 8 PM."
  },
  {
    title: "Clinical Accuracy",
    description: "Evidence-based consultations backed by reliable on-site laboratory testing."
  },
  {
    title: "Clear Guidance",
    description: "Straightforward treatment plans and follow-ups without confusing jargon."
  }
];

var TEAM_MEMBERS_DATA = [
  {
    name: "Dr. Ayesha Khan",
    initials: "AK",
    role: "Senior General Physician",
    experience: "11 years experience",
    bio: "Focuses on preventive checkups, chronic condition care, and family medicine."
  },
  {
    name: "Dr. Bilal Tariq",
    initials: "BT",
    role: "Consultant Cardiologist",
    experience: "13 years experience",
    bio: "Specializes in hypertension management, ECG diagnostics, and heart wellness."
  },
  {
    name: "Dr. Sara Ahmed",
    initials: "SA",
    role: "Pediatrician & Immunization Lead",
    experience: "9 years experience",
    bio: "Leads childhood wellness visits, growth tracking, and clinic vaccination programs."
  },
  {
    name: "Dr. Usman Farooq",
    initials: "UF",
    role: "Clinical Diagnostics Specialist",
    experience: "8 years experience",
    bio: "Oversees rapid blood panels, screening diagnostics, and patient lab reviews."
  }
];
