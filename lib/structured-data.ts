// schema.org data for search engines (JSON-LD). Built only from data/clinic.ts, so it can't drift
// from what the pages say.

import { clinic, doctors, services, type Doctor, type DoctorCategory } from "@/data/clinic";

const CLINIC_ID = `${clinic.siteUrl}/#clinic`;

/** schema.org MedicalSpecialty values for each speciality on the site. */
const SPECIALTY: Record<DoctorCategory, string[]> = {
  skin: ["Dermatology"],
  plastic: ["PlasticSurgery"],
  general: ["PrimaryCare"],
  brain: ["Neurologic", "Surgical"],
  urology: ["Urologic", "Renal"],
  children: ["Pediatric"],
  women: ["Gynecologic", "Obstetric"],
  ortho: ["Orthopedic"],
};

/** In-house tests and clinical procedures (excluding retail pharmacy). */
const CLINICAL_SERVICES = new Set(["laser-room", "hair-transplant", "neurosurgery", "dermatology", "lab"]);

/** Areas patients travel from across Srinagar and Kashmir Valley. */
export const AREAS_SERVED = [
  "Nawabazar",
  "Shireen Bagh",
  "Karan Nagar",
  "Srinagar",
  "Budgam",
  "Ganderbal",
  "Kashmir",
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const doctorUrl = (d: Doctor) => `${clinic.siteUrl}/doctors/${d.id}`;

export function clinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": CLINIC_ID,
    name: clinic.name,
    alternateName: clinic.legalName,
    url: clinic.siteUrl,
    logo: `${clinic.siteUrl}/icons/icon-512.png`,
    image: `${clinic.siteUrl}/photos/storefront-modern.jpg`,
    telephone: clinic.phone,
    founder: { "@type": "Organization", name: clinic.name },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shah Mohalla, Nawabazar, Near Superspeciality Hospital",
      addressLocality: "Srinagar",
      addressRegion: "Jammu and Kashmir",
      postalCode: "190002",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: clinic.location.lat, longitude: clinic.location.lng },
    hasMap: clinic.mapUrl,
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "AdministrativeArea", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS,
      opens: clinic.hours.open,
      closes: clinic.hours.close,
    },
    currenciesAccepted: "INR",
    priceRange: "₹₹",
    medicalSpecialty: [...new Set(doctors.flatMap((d) => SPECIALTY[d.category]))],
    availableService: services
      .filter((s) => CLINICAL_SERVICES.has(s.id))
      .map((s) => ({ "@type": "MedicalProcedure", name: s.name, description: s.description })),
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book an appointment",
      target: { "@type": "EntryPoint", urlTemplate: `${clinic.siteUrl}/book` },
    },
  };
}

/** One doctor, linked to the clinic. Null for a doctor whose name isn't confirmed yet. */
export function doctorSchema(d: Doctor) {
  if (!d.name) return null;
  return {
    "@context": "https://schema.org",
    "@type": "IndividualPhysician",
    "@id": `${doctorUrl(d)}#physician`,
    name: d.name,
    url: doctorUrl(d),
    description: `${d.speciality} (${d.degree}) at ${clinic.name}, Shah Mohalla, Nawabazar, Srinagar.`,
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "AdministrativeArea", name })),
    medicalSpecialty: SPECIALTY[d.category],
    knowsAbout: d.concerns,
    practicesAt: { "@id": CLINIC_ID },
    telephone: clinic.phone,
  };
}

/** Home > Doctors > this doctor. */
export function doctorBreadcrumbs(d: Doctor) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: clinic.siteUrl },
      { "@type": "ListItem", position: 2, name: "Doctors", item: `${clinic.siteUrl}/doctors` },
      { "@type": "ListItem", position: 3, name: d.name ?? d.speciality, item: doctorUrl(d) },
    ],
  };
}

/** For a <script type="application/ld+json">: "<" escaped so the data can never close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
