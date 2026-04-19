"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, Home, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";

export function UnauthorizedContent({ error }: { error: string | null }) {
  const isInvalidRole = error === "unauthorized_role";
  const equipBidUrl =
    process.env.NEXT_PUBLIC_EB_SITE_URL || "https://www.equip-bid.com";

  return (
    <Card className="max-w-md w-full border-destructive/20 shadow-lg animate-in fade-in zoom-in duration-300">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
          <AlertCircle className="size-6 text-destructive" />
        </div>
        <CardTitle className="text-2xl font-display">Access Denied</CardTitle>
        <CardDescription className="text-base">
          {isInvalidRole
            ? "Your account role is not authorized to access the Supplier Management System."
            : "You don't have permission to access this page."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Card className="rounded-lg border-border bg-muted">
          <CardContent className="p-4 text-sm text-muted-foreground">
            <p>
              {isInvalidRole
                ? "Are you looking for the Equip-Bid Bidder platform? Please use the main platform."
                : "Please contact your administrator if you believe this is an error."}
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-2">
          <ButtonLink
            href={isInvalidRole ? equipBidUrl : "/login"}
            variant="default"
            className="w-full gap-2"
            {...(isInvalidRole && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Home className="size-4" />
            {isInvalidRole ? "Return to Equip-Bid" : "Return to Login"}
          </ButtonLink>

          <Button
            variant="outline"
            className="w-full gap-2 text-destructive hover:bg-destructive/5 hover:text-destructive"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="size-4" />
            Sign Out
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
