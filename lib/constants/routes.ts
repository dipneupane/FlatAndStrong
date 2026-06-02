const ROOT = "/";

export const RouteSearchParams = {
  id: "id",
  tab: "tab",
  page: "page",
  search: "search",
} as const;

export const ROUTES = {
  ROOT,
  HOME: ROOT,
  EXERCISE_MANAGEMENT: {
    LIST: `/exercise-management`,
    UPDATE: (id: number | string) => `/exercise-management/${id}/edit`,
    CREATE: `/exercise-management/create`,
    BASIC_INFORMATION: (id: number | string) => `/exercise-management/${id}/edit/basic-information`,
  },
} as const;

export const ROUTE_SEGMENT_LABELS: Record<string, string> = {
  "exercise-management": "Exercise Management",
  update: "Update",
  create: "Create",
  dashboard: "Dashboard",
};

export const APP_PATHS = {
  ROOT,
  EXERCISE_MANAGEMENT: `/exercise-management`,
  EXERCISE_MANAGEMENT_CREATE: `/exercise-management/create`,
  EXERCISE_MANAGEMENT_EDIT: `/exercise-management/[id]/edit`,
} as const;

export type AppPath = (typeof APP_PATHS)[keyof typeof APP_PATHS];
