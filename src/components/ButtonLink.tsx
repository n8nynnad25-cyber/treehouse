import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  gold: "bg-gold text-deep hover:bg-beige",
  forest: "bg-forest text-soft hover:bg-deep",
  outline: "border border-current hover:bg-soft hover:text-deep hover:border-soft",
};

export const buttonClass = (variant: keyof typeof styles = "gold", className?: string) =>
  cn(
    "inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3 text-center font-semibold leading-tight transition-colors duration-300",
    styles[variant],
    className,
  );

type Props = { href: string; children: ReactNode; variant?: keyof typeof styles; className?: string };

/** Internal addresses use client navigation; external ones open a new tab. */
export function ButtonLink({ href, children, variant, className }: Props) {
  const classes = buttonClass(variant, className);
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{children}</a>
  );
}
