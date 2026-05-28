import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonTone = "plum" | "ghost" | "boy" | "girl";
type ButtonSize = "md" | "lg";

const toneClasses: Record<ButtonTone, string> = {
  plum: "bg-plum text-white shadow-buttonLift hover:bg-charcoal",
  ghost:
    "border border-white/85 bg-white/72 text-plum shadow-lg hover:bg-white hover:shadow-buttonLift",
  boy: "bg-gradient-to-br from-bubble via-[#68b9f5] to-bubbleDeep text-white shadow-glowBlue",
  girl: "bg-gradient-to-br from-blush via-[#ff74ad] to-blushDeep text-white shadow-glowPink"
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-6 py-2.5 text-sm sm:min-h-12 sm:px-7 sm:py-3 sm:text-base",
  lg: "min-h-14 px-4 py-3 text-lg sm:min-h-20 sm:px-5 sm:py-4 sm:text-xl"
};

export function buttonClassName({
  tone = "plum",
  size = "md",
  className
}: {
  tone?: ButtonTone;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-black transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70",
    toneClasses[tone],
    sizeClasses[size],
    className
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: ButtonTone;
  size?: ButtonSize;
};

export function Button({ tone, size, className, ...props }: ButtonProps) {
  return (
    <button className={buttonClassName({ tone, size, className })} {...props} />
  );
}

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: ButtonTone;
  size?: ButtonSize;
  children: ReactNode;
};

export function LinkButton({
  href,
  tone,
  size,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClassName({ tone, size, className })} {...props}>
      {children}
    </Link>
  );
}
