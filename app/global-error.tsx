"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex items-center justify-center p-4 font-sans antialiased bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="size-5" />
              Something went wrong
            </CardTitle>
            <CardDescription>
              An unexpected error occurred. You can try again or return to the
              home page.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-2">
            <Button onClick={reset}>Try again</Button>
            <ButtonLink variant="outline" href="/">
              Go to Home
            </ButtonLink>
          </CardContent>
        </Card>
      </body>
    </html>
  );
}
