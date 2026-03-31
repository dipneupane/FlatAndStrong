const CORE_TIMEZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Asia/Shanghai",
] as const;

type Timezone = (typeof CORE_TIMEZONES)[number];

function getTimezones(): readonly Timezone[] {
  return CORE_TIMEZONES;
}

function getSystemTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

export const TIMEZONES: readonly Timezone[] = Object.freeze(getTimezones());
export const SYSTEM_TIMEZONE: string = getSystemTimezone();
