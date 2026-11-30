// Every fact about Sulaiman Polyclinic lives in this one file.
// Change it here and the whole site updates. Never hard-code these anywhere else.

/** 0 = Sunday, 1 = Monday ... 6 = Saturday (same as JavaScript's getDay()). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** One OPD sitting. Times are 24-hour "HH:mm" in clinic time (Asia/Kolkata). */
export type OpdSession = {
  day: Weekday;
  start: string;
  end: string;
  recurrence?: "weekly" | "first-of-month" | "alternate";
  note?: string;
};

export type DoctorCategory =
  | "skin"
  | "brain"
  | "plastic"
  | "urology"
  | "children"
  | "women"
  | "ortho"
  | "general";

export type Doctor = {
  id: string;
  /** null = name not confirmed yet; the site shows the speciality only. */
  name: string | null;
  speciality: string;
  category: DoctorCategory;
  /** Shown on the filter chip and card, in patient words. */
  categoryLabel: string;
  degree: string;
  experienceYears: number | null;
  /** Empty list = OPD days by appointment / camp schedule; the site tells patients to call. */
  opd: OpdSession[];
  slotMinutes: number;
  /** Path under /public, or null to show the DoctorMark tile (initial + speciality icon). */
  photo: string | null;
  /**
   * Common reasons patients see this kind of specialist, in patient words. General guidance for
   * "What brings you in?" and search, not a promise of treatment.
   */
  concerns: string[];
  /** Optional: signs that need emergency care instead of a booking, shown on the doctor's page. */
  emergencyHint?: string;
  /** Title, hospital post or academic affiliation. */
  designation?: string;
  /** Key honors, fellowships or former consultant positions. */
  credentials?: string;
  /** Specialized procedures or diagnostic facilities offered by this doctor. */
  facilities?: string[];
  /** When OPD days aren't fixed weekly (e.g. by appointment or camp dates). */
  availability?: string;
};

export const clinic = {
  name: "Sulaiman Polyclinic",
  legalName: "Suliman Polyclinic — Chemists & Druggists",
  tagline: "Your Health, Our Priority",
  subTagline: "Health Today... Health Tomorrow",
  registration: "Reg. RLF2 • Est. 2021",
  /**
   * Switch ON only after the WhatsApp Business API is connected and a test message has arrived
   * (docs/whatsapp-setup.md). While false, no page promises an automatic WhatsApp confirmation:
   * patients are told to keep the on-screen token instead. Booking itself works either way.
   */
  whatsappAutoConfirm: false,
  /** The live address. Cloudflare Pages project "sulaiman-polyclinic". */
  siteUrl: "https://sulaimanpolyclinic.com",
  founder: "Sulaiman Polyclinic Panel",
  address: "Shah Mohalla, Nawabazar, Near Superspeciality Hospital, Srinagar, J&K 190002",
  /** Primary Hair Transplant, Laser & Booking Desk line (from clinic signage & Instagram) */
  phone: "+918899991576",
  phoneDisplay: "88999 91576",
  /** Reception & In-House Pharmacy Desk (from clinic signboard) */
  pharmacyPhone: "+916006919389",
  pharmacyPhoneDisplay: "60069 19389",
  /** Official WhatsApp appointment & enquiry desk */
  whatsapp: "918899991576",
  whatsappDisplay: "88999 91576",
  ownerPhone: "+918899991576",
  ownerPhoneDisplay: "88999 91576",
  /** Lab & Diagnostic report desk */
  labTechPhone: "+916006919389",
  labTechPhoneDisplay: "60069 19389",
  hours: { open: "08:00", close: "22:00" },
  timeZone: "Asia/Kolkata",
  /**
   * Clinic spot in Shah Mohalla, Nawabazar / Shireen Bagh corridor (Plus Code 3QQX+FXF, Srinagar).
   * Always link by coordinates so navigation lands directly at the Nawabazar clinic.
   */
  location: {
    name: "Shah Mohalla, Nawabazar (Near Superspeciality Hospital / Shireen Bagh)",
    lat: 34.0886,
    lng: 74.7997,
  },
  /** Real clinic interior & exterior photos in public/photos/ */
  receptionPhoto: {
    src: "/photos/pharmacy.jpg",
    alt: "Sulaiman Polyclinic & In-House Pharmacy counter in Nawabazar, Srinagar",
    width: 1200,
    height: 900,
  },
  storefrontPhoto: {
    src: "/photos/storefront-modern.jpg",
    alt: "Sulaiman Polyclinic illuminated storefront at Shah Mohalla, Nawabazar, Srinagar",
    width: 1080,
    height: 1180,
  },
  laserRoomPhoto: {
    src: "/photos/laser-room.jpg",
    alt: "Sulaiman Polyclinic Laser Room equipped with advanced medical laser systems",
    width: 1080,
    height: 1180,
  },
  mapUrl: "https://www.google.com/maps/dir/?api=1&destination=34.0886,74.7997",
  mapEmbedUrl: "https://maps.google.com/maps?q=34.0886,74.7997&z=17&output=embed",
  /** Pre-filled WhatsApp message to share clinic location with patients & drivers */
  locationShareUrl: `https://wa.me/?text=${encodeURIComponent(
    `*Sulaiman Polyclinic — Chemists & Druggists*\n` +
      `Shah Mohalla, Nawabazar, Near Superspeciality Hospital (Shireen Bagh), Srinagar 190002\n` +
      `Plus Code: 3QQX+FXF, Srinagar\n\n` +
      `🗺️ Google Maps Directions:\n` +
      `https://www.google.com/maps/dir/?api=1&destination=34.0886,74.7997\n\n` +
      `📞 Appointment & Hair/Laser Desk: 88999 91576\n` +
      `💊 Pharmacy & Reception: 60069 19389`,
  )}`,
  /** Pre-filled WhatsApp message for requesting lab or scan PDF reports */
  reportRequestUrl: `https://wa.me/918899991576?text=${encodeURIComponent(
    `*Report Request | Sulaiman Polyclinic*\n` +
      `Hello, I would like to receive my diagnostic report on WhatsApp.\n\n` +
      `• Patient Name: \n` +
      `• Bill / Token No: \n` +
      `• Test Name: \n\n` +
      `(Attaching a photo of my clinic receipt)`,
  )}`,
  /** Clinic highlights & verified operational stats */
  metrics: [
    { value: "10+", label: "Super-Specialists" },
    { value: "Since 2021", label: "Thousands Treated" },
    { value: "8 AM – 10 PM", label: "Open All 7 Days" },
    { value: "Laser & FUE", label: "Dedicated Aesthetic Suite" },
  ],
  /** Not an emergency room; nearby SMHS / Superspeciality Hospital provides 24-hour trauma & emergency care. */
  emergency: {
    phone: "112",
    place: "the 24-hour emergency department at SMHS / Superspeciality Hospital (Shireen Bagh), right nearby",
  },
} as const;

export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  lead: string | null;
  photo?: string;
};

export const services: Service[] = [
  {
    id: "laser-room",
    short: "Laser Suite",
    name: "Advanced Laser Room",
    description:
      "Healthy Skin... Confident You... Equipped with medical-grade Diode Laser Hair Reduction, Fractional CO2 Laser for acne scars, Q-Switched pigment laser, and HydraFacial MD.",
    lead: "Dr. Peerzada Sajad (MD DVL)",
    photo: "/photos/laser-room.jpg",
  },
  {
    id: "hair-transplant",
    short: "Hair Transplant",
    name: "Hair Transplant & Restoration Center",
    description:
      "Restore • Regain • Rejoice. Advanced FUE/DHT hair restoration and PRP therapy performed by our surgical team and visiting specialists from Delhi. Thousands treated since 2021.",
    lead: "Dr. Peerzada Sajad & Dr. Bashir Ahmad Bhat",
    photo: "/photos/hair-transplant-camp.jpg",
  },
  {
    id: "pharmacy",
    short: "Pharmacy",
    name: "Chemists & Druggists (In-House Pharmacy)",
    description:
      "Health Today... Health Tomorrow. Full-service registered pharmacy open daily 8 AM – 10 PM stocking authentic dermatology, neuro, surgical, pediatric, and general prescriptions. Direct desk: 60069 19389.",
    lead: "Pharmacy & Dispensing Desk (60069 19389)",
    photo: "/photos/pharmacy.jpg",
  },
  {
    id: "neurosurgery",
    short: "Brain & Spine",
    name: "Neurosurgery & Spine Clinic",
    description:
      "Expert Care... Better Tomorrow. Dedicated consultation chamber for slipped disc, sciatica, cervical spondylosis, brain & spine trauma, and neuro-oncology evaluations.",
    lead: "Dr. Syed Shafiq Alam (MCh Neurosurgery)",
    photo: "/photos/cabin-neuro.jpg",
  },
  {
    id: "dermatology",
    short: "Skin & Aesthetic",
    name: "Clinical Dermatology & Aesthetics",
    description:
      "Comprehensive skin, hair, and nail care including melasma, eczema, psoriasis, vitiligo, chemical peels, and anti-aging aesthetic procedures.",
    lead: "Dr. Peerzada Sajad (MD DVL)",
    photo: "/photos/cabin-dermo.jpg",
  },
  {
    id: "lab",
    short: "Lab & Reports",
    name: "Diagnostic Sample Collection & Digital Reports",
    description:
      "Routine blood work, pre-procedure screening, hormone profiles, and skin/histopathology sample dispatch with encrypted online PDF report access.",
    lead: "Diagnostic Desk (60069 19389)",
  },
];

export function serviceActions(service: Service): {
  whatsappUrl: string;
  whatsappLabel: string;
  phoneHref: string;
  phoneLabel: string;
} {
  if (service.id === "pharmacy") {
    const text =
      `*Pharmacy Inquiry | ${clinic.name}*\n` +
      `Hello, I would like to check medicine availability at Sulaiman Polyclinic Pharmacy.\n\n` +
      `• Medicine / Prescription: `;
    return {
      whatsappUrl: `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`,
      whatsappLabel: "Check Medicine on WhatsApp",
      phoneHref: `tel:${clinic.pharmacyPhone}`,
      phoneLabel: `Call ${clinic.pharmacyPhoneDisplay}`,
    };
  }

  if (service.id === "lab") {
    const text =
      `*Lab & Diagnostic Inquiry | ${clinic.name}*\n` +
      `Hello, I would like to ask about blood tests or diagnostic reports.\n\n` +
      `• Patient Name: \n` +
      `• Test Name: `;
    return {
      whatsappUrl: `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`,
      whatsappLabel: "Ask Lab on WhatsApp",
      phoneHref: `tel:${clinic.labTechPhone}`,
      phoneLabel: `Call ${clinic.labTechPhoneDisplay}`,
    };
  }

  const text =
    `*Service Inquiry | ${clinic.name}*\n` +
    `Hello, I would like to book or ask about *${service.name}*.`;
  return {
    whatsappUrl: `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`,
    whatsappLabel: "Book / Ask on WhatsApp",
    phoneHref: `tel:${clinic.phone}`,
    phoneLabel: `Call ${clinic.phoneDisplay}`,
  };
}

export const categories: { id: DoctorCategory; label: string }[] = [
  { id: "skin", label: "Skin, Laser & Hair" },
  { id: "brain", label: "Brain & Spine" },
  { id: "plastic", label: "Plastic & Transplant" },
  { id: "urology", label: "Urology & Kidney" },
  { id: "children", label: "Pediatric Surgery" },
  { id: "women", label: "Women & Fertility" },
  { id: "ortho", label: "Ortho & Joints" },
];

export const isCategory = (v: unknown): v is DoctorCategory => categories.some((c) => c.id === v);

export const doctors: Doctor[] = [
  {
    id: "peerzada-sajad",
    name: "Dr. Peerzada Sajad",
    speciality: "Consultant Dermatologist, Laser & Hair Transplant Specialist",
    category: "skin",
    categoryLabel: "Skin, Laser & Hair",
    degree: "MD (DVL)",
    experienceYears: 12,
    designation: "Consultant Dermatologist & Skin Specialist • Sulaiman Polyclinic Laser Suite",
    credentials: "Lead Aesthetic Dermatologist & Hair Restoration Specialist (Healthy Skin... Confident You...)",
    facilities: [
      "Advanced Diode Laser Hair Reduction",
      "Fractional CO2 Laser (Acne Scars)",
      "Q-Switch Laser & Melasma Care",
      "FUE Hair Transplant & PRP Therapy",
      "HydraFacial & Chemical Peels",
    ],
    opd: [
      { day: 1, start: "16:00", end: "20:00" },
      { day: 3, start: "16:00", end: "20:00" },
      { day: 4, start: "16:00", end: "20:00" },
      { day: 6, start: "16:00", end: "20:00" },
    ],
    slotMinutes: 20,
    concerns: [
      "Hair fall, thinning & hair transplant consultation",
      "Acne, pimples & deep acne scars",
      "Laser hair reduction & unwanted facial hair",
      "Pigmentation, melasma & dark spots",
      "Eczema, psoriasis, vitiligo & fungal infections",
      "Aesthetic skin rejuvenation & anti-aging",
    ],
    photo: "/photos/cabin-dermo.jpg",
  },
  {
    id: "syed-shafiq-alam",
    name: "Dr. Syed Shafiq Alam",
    speciality: "Consultant Neurosurgeon",
    category: "brain",
    categoryLabel: "Brain & Spine",
    degree: "MBBS, MS, MCh (Neurosurgery)",
    experienceYears: 20,
    designation: "Professor & Head, Department of Neurosurgery (GMC / SMHS Hospital Srinagar)",
    credentials: "Senior Consultant Brain & Spine Surgeon • Expert Care... Better Tomorrow",
    facilities: [
      "Spine & Disc Prolapse Evaluation",
      "Microscopic & Endoscopic Spine Surgery Consultation",
      "Brain Tumor & Vascular Neuro-Evaluation",
      "Head Injury & Neuro-Trauma Follow-up",
    ],
    opd: [
      { day: 2, start: "16:00", end: "20:00" },
      { day: 4, start: "16:00", end: "20:00" },
      { day: 6, start: "16:00", end: "20:00" },
    ],
    slotMinutes: 20,
    concerns: [
      "Slipped disc, sciatica & radiating leg pain",
      "Chronic neck & lower back pain with numbness",
      "Brain tumor & cranial nerve evaluation",
      "Head injury & post-trauma follow-up",
      "Spinal stenosis & cervical spondylosis",
      "Hydrocephalus & trigeminal neuralgia",
    ],
    emergencyHint:
      "A head injury with fainting, vomiting, confusion, a sudden thunderclap headache, or sudden limb weakness requires immediate emergency care at SMHS / Superspeciality Hospital.",
    photo: "/photos/cabin-neuro.jpg",
  },
  {
    id: "bashir-ahmad-bhat",
    name: "Dr. Bashir Ahmad Bhat",
    speciality: "Consultant Plastic, Reconstructive & Hair Transplant Surgeon",
    category: "plastic",
    categoryLabel: "Plastic & Transplant",
    degree: "MBBS, MS, MCh (Plastic & Reconstructive Surgery)",
    experienceYears: 14,
    designation: "Consultant Plastic, Cosmetic & Hair Restoration Surgeon",
    credentials: "Lead Surgeon — Sulaiman Polyclinic Hair Transplant & Reconstructive Wing (Since 2021)",
    facilities: [
      "FUE / DHT Hair Transplant Surgery",
      "Scar Revision & Keloid Management",
      "Burn Contracture & Reconstructive Surgery",
      "Cosmetic & Aesthetic Procedures",
    ],
    opd: [
      { day: 1, start: "16:00", end: "19:30" },
      { day: 5, start: "16:00", end: "19:30" },
    ],
    slotMinutes: 20,
    concerns: [
      "Hair transplant (male & female pattern baldness)",
      "Beard & eyebrow restoration",
      "Facial scar & post-traumatic deformity repair",
      "Burn reconstruction & skin grafting",
      "Lipoma, cyst & benign tumor excision",
      "Congenital hand & cleft care",
    ],
    photo: "/photos/hair-transplant-camp.jpg",
  },
  {
    id: "riyaz-ahmad-daga",
    name: "Dr. Riyaz Ahmad Daga",
    speciality: "Consultant Paediatric Surgeon",
    category: "children",
    categoryLabel: "Pediatric Surgery",
    degree: "MBBS, MS, MCh (Paediatric Surgery)",
    experienceYears: 12,
    designation: "Consultant Paediatric Surgery, Superspeciality Hospital (S.S. Hospital) Srinagar",
    facilities: [
      "Paediatric & Neonatal Surgical Consultation",
      "Laparoscopic Paediatric Procedures",
      "Congenital Surgical Anomaly Evaluation",
    ],
    opd: [
      { day: 0, start: "10:00", end: "14:00" },
      { day: 3, start: "16:00", end: "19:00" },
    ],
    slotMinutes: 20,
    concerns: [
      "Inguinal hernia & hydrocele in children",
      "Undescended testis & phimosis",
      "Newborn & infant surgical conditions",
      "Childhood abdominal pain & appendicitis",
      "Pediatric urinary & congenital anomalies",
    ],
    photo: null,
  },
  {
    id: "nadia-bashir",
    name: "Dr. Nadia Bashir",
    speciality: "Consultant Obstetrics & Gynaecology",
    category: "women",
    categoryLabel: "Women & Fertility",
    degree: "MBBS, MD (Obstetrics & Gynaecology)",
    experienceYears: 10,
    designation: "Consultant Obstetrician & Gynaecologist",
    facilities: [
      "Antenatal & High-Risk Pregnancy Care",
      "PCOS & Hormonal Disorder Management",
      "Gynaecological Ultrasound Review & Infertility Workup",
    ],
    opd: [
      { day: 2, start: "16:00", end: "19:30" },
      { day: 5, start: "16:00", end: "19:30" },
    ],
    slotMinutes: 20,
    concerns: [
      "Pregnancy checkups & antenatal care",
      "Irregular periods & heavy menstrual bleeding",
      "PCOS / PCOD & hormonal balance",
      "Pelvic pain, ovarian cysts & fibroids",
      "Infertility consultation & preconception guidance",
      "Menopause & women's preventive screening",
    ],
    photo: null,
  },
  {
    id: "azhar",
    name: "Dr. Azhar Ajaz Khan",
    speciality: "Consultant Urologist, Andrologist & Transplant Surgeon",
    category: "urology",
    categoryLabel: "Urology & Kidney",
    degree: "MBBS, MS (Surgery), DrNB (Genito-Urinary Surgery)",
    experienceYears: 14,
    designation: "Senior Consultant Urologist & Andrologist",
    facilities: [
      "Kidney & Ureteric Stone Management (RIRS / PCNL)",
      "Prostate Enlargement (BPH) & Laser TURP",
      "Andrology & Male Infertility Evaluation",
    ],
    opd: [
      { day: 1, start: "16:30", end: "19:30" },
      { day: 4, start: "16:30", end: "19:30" },
    ],
    slotMinutes: 20,
    concerns: [
      "Kidney stones & ureteric colic",
      "Prostate enlargement & difficulty urinating",
      "Urinary tract infections (UTI) & burning",
      "Blood in urine (hematuria)",
      "Male infertility & erectile dysfunction",
    ],
    photo: null,
  },
  {
    id: "yasir-lone",
    name: "Dr. Yasir Iqbal Lone",
    speciality: "Consultant Urologist & Renal Transplant Surgeon",
    category: "urology",
    categoryLabel: "Urology & Kidney",
    degree: "MBBS, MS, MCh (Urology)",
    experienceYears: 12,
    designation: "Consultant Urologist, Andrologist & Renal Transplant Surgeon",
    facilities: [
      "Endourology & Laser Stone Surgery",
      "Reconstructive Urology & Urethroplasty",
      "Renal Transplant & CKD Access Guidance",
    ],
    opd: [
      { day: 3, start: "16:30", end: "19:30" },
      { day: 6, start: "16:30", end: "19:30" },
    ],
    slotMinutes: 20,
    concerns: [
      "Renal & bladder stones",
      "Urethral stricture & urinary flow issues",
      "Kidney transplant evaluation & follow-up",
      "Prostate disorders & bladder health",
      "Varicocele & hydrocele in adults",
    ],
    photo: null,
  },
  {
    id: "jitender-singh",
    name: "Dr. Jitender Singh",
    speciality: "Consultant Orthopaedic & Joint Replacement Surgeon",
    category: "ortho",
    categoryLabel: "Ortho & Joints",
    degree: "MBBS, MS / D-Ortho, DNB (Orthopaedics)",
    experienceYears: 14,
    designation: "Consultant Orthopaedic, Trauma & Joint Replacement Surgeon",
    facilities: [
      "Knee & Hip Joint Replacement Consultation",
      "Arthroscopy & Sports Ligament Injuries",
      "Fracture & Trauma Care",
    ],
    opd: [
      { day: 2, start: "16:00", end: "19:00" },
      { day: 6, start: "16:00", end: "19:00" },
    ],
    slotMinutes: 20,
    concerns: [
      "Knee osteoarthritis & joint replacement advice",
      "Fractures, sprains & sports injuries",
      "Shoulder, hip & ankle pain",
      "Bone weakness, osteoporosis & gout",
      "Back pain & orthopaedic trauma follow-up",
    ],
    photo: null,
  },
  {
    id: "yawar-ahmed",
    name: "Dr. Yawar Nissar (Yawar Ahmed)",
    speciality: "Cosmetic, Plastic & Reconstructive Surgeon",
    category: "plastic",
    categoryLabel: "Plastic & Transplant",
    degree: "MBBS, MS, MCh (Plastic & Reconstructive Surgery)",
    experienceYears: 10,
    designation: "Consultant Cosmetic & Reconstructive Surgeon",
    facilities: [
      "Rhinoplasty & Facial Aesthetics",
      "Gynecomastia & Body Contouring",
      "Microvascular & Hand Trauma Repair",
    ],
    opd: [
      { day: 0, start: "11:00", end: "14:00" },
      { day: 4, start: "16:00", end: "19:00" },
    ],
    slotMinutes: 20,
    concerns: [
      "Cosmetic facial surgery & rhinoplasty",
      "Gynecomastia & scar correction",
      "Post-burn deformities & wound care",
      "Eyelid surgery (blepharoplasty) & ear repair",
      "Reconstructive surgery for trauma",
    ],
    photo: null,
  },
  {
    id: "nishi-singh",
    name: "Dr. Nishi Singh",
    speciality: "Visiting Fertility & IVF Specialist",
    category: "women",
    categoryLabel: "Women & Fertility",
    degree: "MBBS, MD (Reproductive Medicine & IVF)",
    experienceYears: 15,
    designation: "Visiting Senior Fertility & IVF Consultant (Delhi-NCR Team)",
    availability:
      "Visits during scheduled specialty & fertility camps. Call 88999 91576 or 60069 19389 to confirm upcoming camp dates.",
    facilities: [
      "IVF & IUI Fertility Consultation",
      "Recurrent Pregnancy Loss Evaluation",
      "Ovulation Induction & Reproductive Endocrinology",
    ],
    opd: [],
    slotMinutes: 20,
    concerns: [
      "Primary & secondary infertility evaluation",
      "IVF & IUI treatment planning",
      "PCOS-related fertility challenges",
      "Low ovarian reserve & male factor coordination",
      "Recurrent miscarriage workup",
    ],
    photo: null,
  },
];
