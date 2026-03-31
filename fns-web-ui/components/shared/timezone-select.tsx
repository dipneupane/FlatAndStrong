"use client";

import { useTranslations } from "next-intl";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getTzNameAndTime } from "@/lib/utils/date";
import { TIMEZONES } from "@/lib/constants/timezones";

export function TimezoneSelect({
  value = "",
  onChange,
  placeholder,
  disabled = false,
  showTimeTooltip = false,
  className,
}: {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  showTimeTooltip?: boolean;
  className?: string;
}) {
  const t = useTranslations("Timezone");
  const anchorRef = useComboboxAnchor();

  return (
    <div ref={anchorRef} className={className}>
      <Combobox
        value={value || null}
        onValueChange={(v) => onChange?.(v ?? "")}
        items={TIMEZONES}
        disabled={disabled}
      >
        <ComboboxInput
          className="w-full"
          placeholder={placeholder ?? t("placeholder")}
          showClear={!!value}
        />
        <ComboboxContent anchor={anchorRef}>
          <ComboboxList>
            {(item: string) => {
              if (!showTimeTooltip) {
                return (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                );
              }
              const { timezoneName, currentTime } = getTzNameAndTime(item);
              return (
                <Tooltip key={item}>
                  <TooltipTrigger
                    render={
                      <ComboboxItem value={item}>{item}</ComboboxItem>
                    }
                  />
                  <TooltipContent side="right" className="max-w-64">
                    <div className="space-y-1">
                      <p className="font-medium">{timezoneName}</p>
                      <p className="text-background/80">
                        {t("currentTime")}: {currentTime}
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              );
            }}
          </ComboboxList>
          <ComboboxEmpty>{t("empty")}</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
