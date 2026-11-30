import { clinic } from "@/data/clinic";

type PhotoProps = {
  className?: string;
  sizes?: string;
  eager?: boolean;
};

/**
 * Clinic photography rendered as crisp, aspect-locked <img> tags for static export.
 */
function ClinicImage({
  src,
  alt,
  width,
  height,
  className = "",
  sizes = "(min-width: 1024px) 640px, 100vw",
  eager = false,
}: PhotoProps & {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}

/** The in-house pharmacy & reception counter. */
export function ReceptionPhoto(props: PhotoProps) {
  return (
    <ClinicImage
      src={clinic.receptionPhoto.src}
      alt={clinic.receptionPhoto.alt}
      width={clinic.receptionPhoto.width}
      height={clinic.receptionPhoto.height}
      {...props}
    />
  );
}

/** The illuminated modern clinic storefront in Nawabazar. */
export function StorefrontPhoto(props: PhotoProps) {
  return (
    <ClinicImage
      src={clinic.storefrontPhoto.src}
      alt={clinic.storefrontPhoto.alt}
      width={clinic.storefrontPhoto.width}
      height={clinic.storefrontPhoto.height}
      {...props}
    />
  );
}

/** The Sulaiman Polyclinic Laser Room. */
export function LaserRoomPhoto(props: PhotoProps) {
  return (
    <ClinicImage
      src={clinic.laserRoomPhoto.src}
      alt={clinic.laserRoomPhoto.alt}
      width={clinic.laserRoomPhoto.width}
      height={clinic.laserRoomPhoto.height}
      {...props}
    />
  );
}
