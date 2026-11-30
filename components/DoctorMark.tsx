// Doctor Identity Tile: shows real consultation suite photo when available,
// or an architectural clinical monogram with specialty icon.

import type { Doctor } from "@/data/clinic";
import { CategoryIcon } from "./Icons";

export function DoctorMark({
  doctor,
  className = "size-12 rounded-xl text-lg",
}: {
  doctor: Doctor;
  className?: string;
}) {
  const initial = doctor.name?.replace(/^Dr\.?\s*/, "").charAt(0) || "D";

  if (doctor.photo) {
    return (
      <span
        aria-hidden="true"
        className={`relative flex shrink-0 items-center justify-center bg-brand-tint select-none overflow-hidden ring-1 ring-brand-line/80 ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={doctor.photo}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center font-bold bg-gradient-to-br from-[#EFF6FF] to-[#ECFDF5] text-brand ring-1 ring-brand-line/70 select-none overflow-hidden ${className}`}
    >
      <span className="relative z-10 flex flex-col items-center justify-center leading-none">
        <span className="font-display font-bold tracking-tight">{initial}</span>
        <span className="mt-0.5 opacity-80">
          <CategoryIcon category={doctor.category} className="size-3 text-accent" />
        </span>
      </span>
    </span>
  );
}
