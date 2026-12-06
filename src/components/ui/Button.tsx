import Link from "next/link";
import type { IconName } from "@/types";
import { Icon } from "./Icon";

const base =
  "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-brand border-2 font-semibold tracking-[0.01em] no-underline " +
  "transition-[color,border-color,scale,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] active:scale-[.97] " +
  "before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:transition-[translate] before:duration-500 before:ease-[cubic-bezier(.22,1,.36,1)] " +
  "hover:before:translate-y-0 focus-visible:before:translate-y-0";

const variants = {
  primary:
    "border-accent bg-accent text-white before:bg-accent-dark hover:border-accent-dark hover:shadow-[0_10px_24px_-10px_rgba(232,96,28,.7)]",
  ghost:
    "border-white/45 text-white before:bg-white hover:border-white hover:text-navy focus-visible:text-navy",
  outline:
    "border-navy text-navy before:bg-navy hover:text-white focus-visible:text-white",
};

const sizes = {
  md: "min-h-12 px-6 py-3",
  sm: "min-h-11 px-4 py-2 text-[.95rem]",
};

export function buttonClass(
  variant: keyof typeof variants = "primary",
  size: keyof typeof sizes = "md",
  className = "",
) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: IconName;
  className?: string;
}) {
  const cls = buttonClass(variant, size, className);
  const content = (
    <>
      {children}
      {icon && (
        <Icon
          name={icon}
          size={18}
          className={
            icon === "arrow"
              ? "transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
              : ""
          }
        />
      )}
    </>
  );
  return /^(tel|mailto):/.test(href) ? (
    <a href={href} className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
