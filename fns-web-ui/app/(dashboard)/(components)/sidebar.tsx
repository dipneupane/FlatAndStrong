"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { NavigationItem } from "@/lib/navigation/navigation-config"
import { NAVIGATION_CONFIG } from "@/lib/navigation/navigation-config"
import { cn } from "@/lib/utils"
import { ChevronRight, LogOut, Menu } from "lucide-react"
import { signOut } from "next-auth/react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export function AppSidebar() {
  const { user } = useAuth()
  // const navigationItems = getNavigationForRole(NAVIGATION_CONFIG)
  const navigationItems=NAVIGATION_CONFIG;
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()
  const tCommon = useTranslations("Common")
  // const tNav = useTranslations("Navigation")

  useEffect(() => {
    if (isMobile) {
      setOpenMobile(false)
    }
  }, [pathname, isMobile, setOpenMobile])

  return (
    <ShadcnSidebar collapsible="icon">
      <SidebarHeader
        className="border-b border-sidebar-border flex h-14 min-h-14 flex-row items-center justify-between gap-2 overflow-hidden px-3 py-2 group-data-[collapsible=icon]:justify-center"
      >
        <Tooltip>
          <TooltipTrigger className="flex h-10 w-full min-w-0 cursor-default items-center gap-2 overflow-hidden rounded-md px-2 outline-none group-data-[collapsible=icon]:hidden">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground font-display font-bold text-xs">
              EB
            </span>
            <span className="truncate text-sm font-semibold text-sidebar-foreground">
              {tCommon("productName")}
            </span>
          </TooltipTrigger>
          <TooltipContent side="right" sideOffset={8}>
            {tCommon("productName")}
          </TooltipContent>
        </Tooltip>
        <SidebarTrigger className="shrink-0" aria-label={tCommon("toggleSidebar")}>
          <Menu className="size-4" aria-hidden="true" />
        </SidebarTrigger>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 py-2 group-data-[collapsible=icon]:items-center">
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5 group-data-[collapsible=icon]:items-center">
              {navigationItems.map((item) => (
                <NavItem
                  key={item.id}
                  item={item}
                  pathname={pathname}
                  level={0}
                  // tNav={tNav}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {user ? (
        <SidebarFooter className="border-t border-sidebar-border px-3 py-2 shrink-0 group-data-[collapsible=icon]:items-center">
          <SidebarMenu className="group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:items-center">
            <SidebarMenuItem className="group-data-[collapsible=icon]:w-full group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
              <DropdownMenu
                onOpenChange={(open) => {
                  if (!open && isMobile) setOpenMobile(false)
                }}
              >
                <DropdownMenuTrigger
                  render={(props) => (
                    <Button
                      variant="ghost"
                      className="ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground gap-2 rounded-md p-2 text-left text-sm h-10 min-h-10 w-full flex items-center overflow-hidden shrink-0 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:min-w-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
                      {...props}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground font-display font-medium size-7">
                        Admin
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col items-start overflow-hidden group-data-[collapsible=icon]:hidden">
                        <span className="truncate text-sm font-medium w-full">
                         Admin
                        </span>
                        <span className="truncate text-xs text-sidebar-foreground/70 w-full">
                          {/* {role ?? ""} */}
                        </span>
                      </span>
                    </Button>
                  )}
                />
                <DropdownMenuContent
                  side={isMobile ? "top" : "right"}
                  align="end"
                  sideOffset={8}
                  className="w-56"
                  positionerClassName="z-[100]"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium truncate">
                         Admin
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          Admin
                        </p>
                        {/* {role ? (
                          <p className="text-xs text-muted-foreground truncate">
                            {role}
                          </p>
                        ) : null} */}
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    variant="destructive"
                  >
                    <LogOut className="size-4 shrink-0" aria-hidden="true" />
                    <span>{tCommon("logout")}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      ) : null}

      <SidebarRail />
    </ShadcnSidebar>
  )
}

interface NavItemProps {
  item: NavigationItem
  pathname: string
  level: number
  // tNav: NavigationTranslator
}

function NavItem({ item, pathname, level }: NavItemProps) {
  const { isMobile, setOpenMobile } = useSidebar()

  const closeMobileSidebar = () => {
    if (isMobile) setOpenMobile(false)
  }
  const children = item.children
  const hasChildren = !!children?.length
  const isParentDirectlyActive = pathname === item.href

  const isActive =
    level > 0
      ? pathname === item.href
      : pathname === item.href || pathname.startsWith(item.href + "/")

  const isChildActive = !!children?.some(
    (child) =>
      pathname === child.href || pathname.startsWith(child.href + "/")
  )

  const [isOpen, setIsOpen] = useState(isChildActive)
  const isExpanded = isChildActive || isOpen

  const menuSize = isMobile ? "lg" : "default"

  if (hasChildren) {
    return (
      <SidebarMenuItem>
        <Collapsible open={isExpanded} onOpenChange={setIsOpen}>
          <CollapsibleTrigger
            render={
              <SidebarMenuButton
                isActive={isParentDirectlyActive && !isChildActive}
                tooltip={item.labelKey}
                size={menuSize}
                className="w-full cursor-pointer min-h-10"
              />
            }
          >
            <item.icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="flex-1 truncate text-left">{item.labelKey}</span>
            {/* {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null} */}
            <ChevronRight
              className={cn(
                "size-4 shrink-0 transition-transform duration-200 text-sidebar-foreground/70",
                isExpanded && "rotate-90"
              )}
              aria-hidden="true"
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {(children ?? []).map((child) => (
                <SidebarMenuSubItem key={child.id}>
                  <SidebarMenuSubButton
                    render={(props) => (
                      <Link
                        href={child.href}
                        {...props}
                        onClick={(e) => {
                          closeMobileSidebar()
                          props.onClick?.(e)
                        }}
                      />
                    )}
                    isActive={
                      pathname === child.href ||
                      pathname.startsWith(child.href + "/")
                    }
                    size="md"
                  >
                    <child.icon className="size-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{child.labelKey}</span>
                    {/* {child.badge ? <SidebarMenuBadge>{child.badge}</SidebarMenuBadge> : null} */}
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={(props) => (
          <Link
            href={item.href}
            {...props}
            onClick={(e) => {
              closeMobileSidebar()
              props.onClick?.(e)
            }}
          />
        )}
        isActive={isActive}
        size={menuSize}
        className="min-h-10"
      >
        <item.icon className="size-4 shrink-0" aria-hidden="true" />
        <span className="flex-1 truncate">{item.labelKey}</span>
        
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}
