"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { CheckIcon, ChevronDown } from "lucide-react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLocale, type Locale } from "@/store/slices/settings";
import { cn } from "@/lib/utils";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

const LOCALES = [
  {
    value: "en",
    label: "english",
    flagSrc: "/flags/us.svg",
    nativeName: "English",
  },
  {
    value: "cn",
    label: "chinese",
    flagSrc: "/flags/cn.svg",
    nativeName: "中文",
  },
] as const;

function FlagCircle({
  src,
  alt,
  size = "default",
}: {
  src: string;
  alt?: string;
  size?: "default" | "compact";
}) {
  const sizeClasses = {
    default: "size-6",
    compact: "size-5",
  };

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        "shadow-[0_2px_8px_-2px_rgba(0,0,0,0.12),0_1px_4px_-1px_rgba(0,0,0,0.08)]",
        "ring-1 ring-black/5 dark:ring-white/10",
        "transition-transform duration-200 group-hover:scale-105",
        sizeClasses[size],
      )}
      aria-hidden="true"
    >
      <Image
        src={src}
        alt={alt ?? ""}
        width={size === "compact" ? 20 : 24}
        height={size === "compact" ? 20 : 24}
        className={cn(
          "rounded-full object-cover",
          "transition-opacity duration-200",
        )}
      />
    </span>
  );
}

export function LocaleToggle({
  variant = "default",
  align = "end",
}: {
  variant?: "default" | "compact";
  align?: "start" | "end" | "center";
}) {
  const t = useTranslations("Locale");
  const dispatch = useAppDispatch();
  const locale = useAppSelector((state) => state.settings.locale);

  const current = LOCALES.find((l) => l.value === locale) ?? LOCALES[0];

  function handleSelect(next: Locale) {
    if (next === locale) return;
    dispatch(setLocale(next));
  }

  const renderTrigger = (props: React.HTMLAttributes<HTMLButtonElement>) => (
    <Button
      variant="ghost"
      size={variant === "compact" ? "icon-sm" : "default"}
      className={cn(
        "group relative",
        "transition-all duration-200",
        variant === "compact"
          ? "rounded-full p-0 hover:bg-accent/50"
          : "h-10 justify-between gap-3 rounded-xl border border-border/60 bg-muted/30 px-3 shadow-xs hover:bg-muted/60 hover:border-border/80",
      )}
      aria-label={t("title")}
      {...props}
    >
      <span className="flex items-center gap-2">
        <FlagCircle
          src={current.flagSrc}
          size={variant === "compact" ? "compact" : "default"}
        />
        {variant === "compact" ? null : (
          <span className="text-sm font-medium tabular-nums">
            {current.nativeName}
          </span>
        )}
      </span>
      {variant === "compact" ? null : (
        <ChevronDown
          className="size-4 text-muted-foreground/70 group-hover:text-muted-foreground transition-colors"
          aria-hidden="true"
        />
      )}
    </Button>
  );

  const dropdownMenu = (
    <DropdownMenu>
      <DropdownMenuTrigger render={renderTrigger} />
      <DropdownMenuContent align={align} className="min-w-[180px] p-1.5">
        <div className="px-2 py-1.5 mb-1">
          <p className="text-xs font-medium text-muted-foreground">
            {t("title")}
          </p>
        </div>
        {LOCALES.map((opt) => {
          const isActive = opt.value === locale;
          return (
            <DropdownMenuItem
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={cn(
                "group relative flex cursor-pointer items-center gap-3 rounded-md px-2 py-2.5",
                "transition-all duration-150",
                "focus:bg-accent focus:text-accent-foreground",
                "hover:bg-accent/30",
                isActive && "bg-accent/50",
              )}
            >
              <span className="flex items-center gap-3 flex-1 min-w-0">
                <FlagCircle src={opt.flagSrc} size="compact" />
                <span className="flex flex-col min-w-0">
                  <span className="text-sm font-medium truncate">
                    {t(opt.label)}
                  </span>
                  <span className="text-xs text-muted-foreground/70 truncate">
                    {opt.nativeName}
                  </span>
                </span>
              </span>
              <span className="ml-auto flex items-center justify-center shrink-0">
                <span
                  className={cn(
                    "flex size-4 items-center justify-center rounded-sm",
                    "transition-all duration-200",
                    isActive ? "scale-100 opacity-100" : "scale-75 opacity-0",
                  )}
                >
                  <CheckIcon
                    className={cn(
                      "size-3.5",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                </span>
              </span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
  if (variant === "compact") {
    return (
      <Tooltip>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={(triggerProps) => (
              <TooltipTrigger
                render={(tooltipProps) =>
                  renderTrigger({ ...triggerProps, ...tooltipProps })
                }
              />
            )}
          />
          <DropdownMenuContent align={align} className="min-w-[180px] p-1.5">
            <div className="px-2 py-1.5 mb-1">
              <p className="text-xs font-medium text-muted-foreground">
                {t("title")}
              </p>
            </div>
            {LOCALES.map((opt) => {
              const isActive = opt.value === locale;
              return (
                <DropdownMenuItem
                  key={opt.value}
                  onClick={() => handleSelect(opt.value)}
                  className={cn(
                    "group relative flex cursor-pointer items-center gap-3 rounded-md px-2 py-2.5",
                    "transition-all duration-150",
                    "focus:bg-accent focus:text-accent-foreground",
                    "hover:bg-accent/30",
                    isActive && "bg-accent/50",
                  )}
                >
                  <span className="flex items-center gap-3 flex-1 min-w-0">
                    <FlagCircle src={opt.flagSrc} size="compact" />
                    <span className="flex flex-col min-w-0">
                      <span className="text-sm font-medium truncate">
                        {t(opt.label)}
                      </span>
                      <span className="text-xs text-muted-foreground/70 truncate">
                        {opt.nativeName}
                      </span>
                    </span>
                  </span>
                  <span className="ml-auto flex items-center justify-center shrink-0">
                    <span
                      className={cn(
                        "flex size-4 items-center justify-center rounded-sm",
                        "transition-all duration-200",
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-75 opacity-0",
                      )}
                    >
                      <CheckIcon
                        className={cn(
                          "size-3.5",
                          isActive ? "text-primary" : "text-muted-foreground",
                        )}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
        <TooltipContent
          side="bottom"
          sideOffset={8}
          className="flex flex-col gap-0.5"
        >
          <span className="font-medium">{t("title")}</span>
          <span className="text-xs text-muted-foreground">{t("hint")}</span>
        </TooltipContent>
      </Tooltip>
    );
  }
  return dropdownMenu;
}
