"use client";
import Link from "next/link";
import clsx from "clsx";
import { linkProps } from "@/lib/site";

type Variant = "ink" | "outline" | "paper" | "outline-paper" | "stamp";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  icon?: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const styles: Record<Variant, string> = {
  ink: "bg-white text-black hover:bg-white/85 shadow-[0_0_0_1px_rgba(255,255,255,.4),0_0_40px_-8px_rgba(255,255,255,.35)]",
  outline: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-black",
  paper: "bg-white text-black hover:bg-white/85",
  "outline-paper": "border border-white/25 text-white hover:border-white hover:bg-white hover:text-black",
  stamp: "bg-stamp text-white hover:bg-[#c7361f]",
};

export default function Button({ href, onClick, children, variant = "ink", size = "md", arrow, icon, className, type = "button", disabled }: Props) {
  const cls = clsx(
    "group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-medium transition-[background,color,border,transform,box-shadow] duration-300 active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-40",
    size === "lg" ? "h-[56px] px-7 text-[16px]" : "h-11 px-5 text-[15px]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  if (href) {
    const ext = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (ext)
      return (
        <a href={href} className={cls} {...linkProps(href)}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}
