import Image from "next/image";
import type { ResolvedImage } from "@/types";

/** Fills its nearest positioned parent. Safe to use in server and client components. */
export function Picture({
  image,
  alt,
  priority,
  sizes,
  className = "",
}: {
  image: ResolvedImage;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (!image.ready) {
    return <div role="img" aria-label={alt ?? image.alt} className="absolute inset-0 bg-linear-to-br from-navy to-brand/60" />;
  }
  return <Image src={image.src} alt={alt ?? image.alt} fill priority={priority} sizes={sizes} className={`object-cover ${className}`} />;
}
