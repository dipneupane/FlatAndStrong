"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function RowActionsMenu({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-muted-foreground data-[popup-open]:bg-accent"
            />
          }
        >
          <MoreHorizontal className="size-4" />
          <span className="sr-only">Actions</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[160px]">
          {children}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function RowActionLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <DropdownMenuItem render={<Link href={href} />}>
      {icon}
      {children}
    </DropdownMenuItem>
  );
}

export function RowActionButton({
  onClick,
  icon,
  variant = "default",
  disabled,
  children,
}: {
  onClick: () => void;
  icon: ReactNode;
  variant?: "default" | "destructive";
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <DropdownMenuItem onClick={onClick} variant={variant} disabled={disabled}>
      {icon}
      {children}
    </DropdownMenuItem>
  );
}

export { DropdownMenuSeparator as RowActionSeparator };
