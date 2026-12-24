import Image from "next/image";
import { restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";

/** The official logo when one is set in data/restaurant.ts, else a wordmark. */
export function Logo({ className }: { className?: string }) {
  if (restaurant.logo) {
    return <Image src={restaurant.logo} alt={restaurant.name} className={cn("h-12 w-auto", className)} />;
  }
  return (
    <span className={cn("block whitespace-nowrap font-display text-[1.1rem] min-[360px]:text-[1.3rem] sm:text-[1.65rem] uppercase leading-none tracking-[0.04em]", className)}>
      Tree House
      <span className="sr-only"> Maputo</span>
    </span>
  );
}
