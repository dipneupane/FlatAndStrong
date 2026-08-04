"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { AppSidebar } from "@/app/(dashboard)/(components)/sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import { Container } from "@/components/shared/container";
import { AutoBreadcrumb } from "@/components/shared/auto-breadcrumb";

function DashboardHeader() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) {
    return (
      <h1 className="text-lg font-semibold font-display truncate">
        Fitness Management System
      </h1>
    );
  }

  return (
    <div className="flex-1 min-w-0 overflow-hidden">
      <AutoBreadcrumb />
    </div>
  );
}

export function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session?.error === "RefreshTokenExpired") {
      router.replace("/login?error=SessionExpired");
    }
  }, [session?.error, router]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b px-4 md:px-6 lg:px-8">
          <div className="min-w-0 flex-1">
            <DashboardHeader />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <SidebarTrigger
              className="md:hidden"
              aria-label="Toggle sidebar"
            >
              <Menu className="size-4" aria-hidden="true" />
            </SidebarTrigger>
          </div>
        </header>
        <main className="flex min-h-0 flex-1 flex-col">
          <div className="mx-auto w-full max-w-480 flex-1 px-4 py-6 md:px-6 md:py-8 lg:px-8 lg:py-10">
            <Container>{children}</Container>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
