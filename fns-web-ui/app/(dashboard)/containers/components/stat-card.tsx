"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatCard({
  icon,
  value,
  label,
  onClick,
  iconClassName,
}: {
  icon: ReactNode;
  value: ReactNode;
  label: string;
  onClick?: () => void;
  iconClassName?: string;
}) {
  const content = (
    <>
      <div
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg",
          iconClassName
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </>
  );

  if (onClick) {
    return (
      <Button
        variant="ghost"
        className="h-auto w-full gap-4 rounded-xl px-6 py-6 ring-1 ring-foreground/10 bg-card text-card-foreground shadow-xs hover:bg-muted/50 text-left justify-start"
        onClick={onClick}
      >
        {content}
      </Button>
    );
  }

  return (
    <Card>
      <CardContent className="flex min-w-0 items-center gap-4 pt-6">
        {content}
      </CardContent>
    </Card>
  );
}
