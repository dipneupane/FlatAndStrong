"use client";

import { Controller, useFormContext } from "react-hook-form";
import Image from "next/image";
import { ChevronDownIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useGetCountriesQuery } from "@/store/slices/master";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

// Country code to flag mapping
const FLAG_MAP: Record<string, string> = {
  "United States": "/flags/us.svg",
  "China": "/flags/cn.svg",
};

function getFlagForCountry(countryName: string): string {
  return FLAG_MAP[countryName] ?? "/flags/cn.svg";
}

export function CountryPhoneInput({
  countryName = "country",
  phoneName = "phoneNumber",
  placeholder,
  disabled = false,
  className,
}: {
  countryName?: string;
  phoneName?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}) {
  const tForms = useTranslations("Forms");
  const { control } = useFormContext();
  const { data: countries = [], isLoading: isLoadingCountries } = useGetCountriesQuery();

  return (
    <Controller
      control={control}
      name={phoneName}
      render={({ field: phoneField }) => (
        <Controller
          control={control}
          name={countryName}
          render={({ field: countryField }) => {
            const selectedCountry =
              countries.find((c) => c.name === (countryField.value ?? "China")) ??
              countries.find((c) => c.name === "China") ??
              { code: "CN", name: "China", dialCode: "+86", id: 0 };

            const flag = getFlagForCountry(selectedCountry.name);

            return (
              <InputGroup
                className={cn("w-full min-w-0 overflow-hidden", className)}
              >
                <InputGroupAddon
                  align="inline-start"
                  className="shrink-0 pl-2 pr-0"
                >
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      type="button"
                      disabled={disabled || isLoadingCountries}
                      className={cn(
                        "h-7 min-w-0 w-20 border-0 bg-transparent shadow-none",
                        "focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                        "rounded-r-none border-r border-input/60 pl-2 pr-2",
                        "flex items-center justify-between gap-1"
                      )}
                    >
                      <div className="flex min-w-0 shrink-0 items-center gap-1">
                        <Image
                          src={flag}
                          alt=""
                          width={16}
                          height={16}
                          className="size-4 shrink-0 rounded-full object-cover ring-1 ring-foreground/10"
                        />
                        <span className="truncate text-xs font-medium tabular-nums">
                          {selectedCountry.dialCode}
                        </span>
                      </div>
                      <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      {countries.map((c) => (
                        <DropdownMenuItem
                          key={c.id}
                          onClick={() => countryField.onChange(c.name)}
                        >
                          <div className="flex items-center gap-2">
                            <Image
                              src={getFlagForCountry(c.name)}
                              alt=""
                              width={18}
                              height={18}
                              className="size-[18px] shrink-0 rounded-full object-cover ring-1 ring-foreground/10"
                            />
                            <span className="whitespace-nowrap">
                              {c.name}
                            </span>
                            <span className="shrink-0 text-muted-foreground tabular-nums text-xs">
                              {c.dialCode}
                            </span>
                          </div>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </InputGroupAddon>
                <InputGroupInput
                  type="tel"
                  value={phoneField.value ?? ""}
                  onChange={(e) => {
                    const v = e.target.value.replace(/[^\d-]/g, "");
                    phoneField.onChange(v);
                  }}
                  placeholder={placeholder ?? tForms("phoneNumber")}
                  disabled={disabled}
                  maxLength={15}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  className="min-w-0"
                />
              </InputGroup>
            );
          }}
        />
      )}
    />
  );
}
