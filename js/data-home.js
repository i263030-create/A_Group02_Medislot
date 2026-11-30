/* ==========================================================================
   MediSlot â€” Home Page Data Arrays
   All lists and cards on index.html are generated from these JS arrays.
   ========================================================================== */

var HOME_NAV_LINKS = [
  { label: "Home", href: "index.html", active: true },
  { label: "About Clinic", href: "pages/about.html", active: false },
  { label: "Contact & Location", href: "pages/location.html", active: false },
  { label: "Doctors", href: "pages/doctors.html", active: false },
  { label: "Book Appointment", href: "pages/book-appointment.html", active: false },
  { label: "My Account", href: "login.html", active: false },
  { label: "Health Hub", href: "pages/health-hub.html", active: false },
  { label: "Services & Fees", href: "pages/services-fees.html", active: false }
];

var HOME_FOOTER_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "About Clinic", href: "pages/about.html" },
  { label: "Contact & Location", href: "pages/location.html" },
  { label: "Doctors", href: "pages/doctors.html" },
  { label: "Book Appointment", href: "pages/book-appointment.html" },
  { label: "My Account", href: "login.html" },
  { label: "Health Hub", href: "pages/health-hub.html" },
  { label: "Services & Fees", href: "pages/services-fees.html" }
];

var SPECIALTIES_DATA = [
  {
    id: "general",
    name: "General Consultation",
    keywords: "general physician fever checkup primary care consultation",
    summary: "Everyday checkups, preventive screenings, and family medicine guidance.",
    duration: "20 min visit",
    doctorId: "dr-ayesha-khan",
    icon: "stethoscope"
  },
  {
    id: "cardiology",
    name: "Cardiology",
    keywords: "heart cardiology blood pressure ecg chest care",
    summary: "Heart health assessments, ECG monitoring, and blood pressure care.",
    duration: "30 min visit",
    doctorId: "dr-bilal-tariq",
    icon: "heart"
  },
  {
    id: "vaccination",
    name: "Vaccination",
    keywords: "vaccine immunization flu shot travel shots booster",
    summary: "Routine adult and child immunizations, flu shots, and travel vaccines.",
    duration: "15 min visit",
    doctorId: "dr-sara-ahmed",
    icon: "syringe"
  },
  {
    id: "lab-tests",
    name: "Lab Tests",
    keywords: "laboratory blood test diagnostic urine panel screening",
    summary: "Fast blood panels, wellness screenings, and accurate diagnostic reports.",
    duration: "15 min visit",
    doctorId: "dr-usman-farooq",
    icon: "flask"
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    keywords: "children child care baby growth checkup kids doctor",
    summary: "Gentle growth tracking, school physicals, and childhood illness care.",
    duration: "25 min visit",
    doctorId: "dr-sara-ahmed",
    icon: "child"
  },
  {
    id: "dermatology",
    name: "Dermatology",
    keywords: "skin allergy rash acne eczema care",
    summary: "Targeted care for skin allergies, eczema, acne, and preventive checks.",
    duration: "20 min visit",
    doctorId: "dr-ayesha-khan",
    icon: "shield"
  }
];

var HOW_IT_WORKS_DATA = [
  {
    step: "Step 1",
    title: "Choose a Specialty",
    description: "Search or browse our clinic departments to find the exact care you need."
  },
  {
    step: "Step 2",
    title: "Select Doctor & Date",
    description: "Pick an available specialist and choose a clinic date that fits your routine."
  },
  {
    step: "Step 3",
    title: "Confirm in Seconds",
    description: "Receive your instant MediSlot confirmation ID and arrive stress-free."
  }
];

var QUICK_DOCTORS_DATA = [
  { id: "dr-ayesha-khan", name: "Dr. Ayesha Khan", specialty: "General Consultation" },
  { id: "dr-bilal-tariq", name: "Dr. Bilal Tariq", specialty: "Cardiology" },
  { id: "dr-sara-ahmed", name: "Dr. Sara Ahmed", specialty: "Vaccination & Pediatrics" },
  { id: "dr-usman-farooq", name: "Dr. Usman Farooq", specialty: "Lab Diagnostics" }
];

var TESTIMONIALS_DATA = [
  {
    patient: "Hina Mansoor",
    visitType: "General Consultation",
    rating: 5,
    quote: "I booked my consultation in less than two minutes and met Dr. Ayesha right on time."
  },
  {
    patient: "Kamran Siddiqui",
    visitType: "Cardiology",
    rating: 5,
    quote: "The clinic is spotless, the staff is attentive, and my ECG follow-up was seamless."
  },
  {
    patient: "Nadia Qureshi",
    visitType: "Vaccination",
    rating: 4,
    quote: "Very smooth family vaccination visit. Clear instructions and zero waiting room confusion."
  },
  {
    patient: "Tariq Mahmood",
    visitType: "Lab Tests",
    rating: 5,
    quote: "Lab sample collection took ten minutes and my test summary was explained clearly."
  },
  {
    patient: "Sana Javed",
    visitType: "Pediatrics",
    rating: 5,
    quote: "Dr. Sara made my son feel completely comfortable. Best clinic experience in Health City."
  }
];


