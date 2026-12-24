import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { title: string; children?: ReactNode; className?: string; size?: "title" | "heading" };

export function SectionHeading({ title, children, className, size = "title" }: Props) {
  return (
    <div className={className}>
      <h2 className={cn(size === "title" ? "text-title" : "text-heading")}>{title}</h2>
      {children && <p className="mt-6 max-w-[54ch] text-lead opacity-85">{children}</p>}
    </div>
  );
}
