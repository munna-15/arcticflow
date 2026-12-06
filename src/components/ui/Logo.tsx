import Image from "next/image";
import { site } from "@config/site";

export function Logo() {
  if (site.logoImage) {
    const l = site.logoImage;
    return <Image src={l.src} width={l.width} height={l.height} alt={l.alt} />;
  }
  return (
    <>
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="none"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="4" fill="var(--c-accent)" />
        <path
          d="M16 6v20M7.3 11l17.4 10M24.7 11 7.3 21"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-head text-[1.45rem] font-normal leading-none tracking-tight">
        <em className="font-light italic text-brand-soft">
          {site.logoText.primary}
        </em>
        {site.logoText.secondary}
      </span>
    </>
  );
}
