import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement>;
type SectionProps = HTMLAttributes<HTMLElement>;

const baseCardClass =
  "dream-card overflow-hidden rounded-[1.6rem] border border-white/85 shadow-cardSoft sm:rounded-[2rem]";

export function Card({ className, ...props }: CardProps) {
  return <div className={cn(baseCardClass, className)} {...props} />;
}

export function SectionCard({ className, ...props }: SectionProps) {
  return <section className={cn(baseCardClass, className)} {...props} />;
}
