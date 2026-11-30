// FAQ answers. Clinic facts come from clinic.ts so they never drift apart.

import { clinic, services } from "./clinic";
import { formatProseItem } from "@/lib/schedule";

export type Faq = { question: string; answer: string };

const serviceList = services
  .map((s) => formatProseItem(s.name))
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1");

export const faqs: Faq[] = [
  {
    question: "Which specialist doctor should I see?",
    answer: `On the Doctors page, search by your concern or tap a speciality (Skin, Laser & Hair, Brain & Spine, Plastic & Transplant, Urology, Pediatric Surgery, Women & Fertility, Ortho). If you're unsure, call ${clinic.phoneDisplay} or ${clinic.pharmacyPhoneDisplay} and reception will guide you.`,
  },
  {
    question: "What if it's a medical emergency?",
    answer: `Don't book online. ${clinic.name} is an outpatient polyclinic and pharmacy, not a 24-hour emergency trauma ward. Go to ${clinic.emergency.place}, or call ${clinic.emergency.phone}.`,
  },
  {
    question: "How do I book an appointment or laser session?",
    answer: `Visit the Book page to pick your doctor, sitting day, and time slot in under 60 seconds with no account required, or message us directly on WhatsApp at ${clinic.whatsappDisplay} (or call ${clinic.pharmacyPhoneDisplay}).`,
  },
  {
    question: "Do you offer Laser treatments and Hair Transplants?",
    answer: `Yes! Sulaiman Polyclinic features an in-house Laser Room ("Healthy Skin... Confident You...") led by Dr. Peerzada Sajad (MD DVL) for Diode laser hair reduction, CO2 fractional laser, Q-Switch pigment removal, and HydraFacial, alongside our Hair Transplant wing with Dr. Bashir Ahmad Bhat and visiting surgical teams from Delhi.`,
  },
  {
    question: "Is there an in-house pharmacy (Chemists & Druggists)?",
    answer: `Yes. Our registered pharmacy ("Health Today... Health Tomorrow") is open daily from 8:00 AM to 10:00 PM at Shah Mohalla, Nawabazar. Call the pharmacy desk directly on ${clinic.pharmacyPhoneDisplay}.`,
  },
  {
    question: "What privacy do I have when booking online?",
    answer:
      "Our booking form asks only for your name, mobile number, optional area, doctor, and preferred slot — never your medical reason for visiting. Patient records and lab report PDFs are stored privately on Cloudflare with encrypted tokens.",
  },
  {
    question: "Can I get my diagnostic reports online or on WhatsApp?",
    answer: `Yes! You can open your encrypted PDF report through our secure Report Portal using the private link and last 4 digits of your registered mobile number, or message our desk on WhatsApp (${clinic.whatsappDisplay}) with your receipt number.`,
  },
  {
    question: "What should I bring to my consultation?",
    answer: "Please bring old prescriptions, recent MRI/CT/blood reports, and a list of any medicines you are currently taking.",
  },
  {
    question: "Where exactly is Sulaiman Polyclinic located?",
    answer: `${clinic.address} (${clinic.location.name}). The Contact page includes an interactive map and one-tap directions. Call ${clinic.phoneDisplay} or ${clinic.pharmacyPhoneDisplay} if you need landmarks.`,
  },
  {
    question: "What facilities are available in-house?",
    answer: `The clinic offers ${serviceList}. Call ${clinic.phoneDisplay} for procedure timings and pre-visit preparation.`,
  },
];
