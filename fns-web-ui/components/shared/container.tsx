import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full max-w-none flex-col gap-6 sm:gap-8",
        className
      )}
    >
      {children}
    </div>
  );
}
