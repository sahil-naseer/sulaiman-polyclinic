import type { MetadataRoute } from "next";
import { clinic } from "@/data/clinic";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${clinic.name}, Nawabazar, Srinagar`,
    short_name: "Sulaiman",
    description: `Book super-specialist doctors, laser treatments, hair transplant & pharmacy services at ${clinic.name}, ${clinic.address}.`,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#0B3B8C",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Book an appointment", url: "/book" },
      { name: "Doctors and days", url: "/doctors" },
      { name: "Laser & Services", url: "/services" },
    ],
  };
}
