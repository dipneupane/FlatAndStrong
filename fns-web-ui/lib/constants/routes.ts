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
  INTERMEDIARIES: {
    LIST: `/intermediaries`,
    DETAIL: (id: number | string) => `/intermediaries/${id}`,
    UPDATE: (id: number | string) => `/intermediaries/${id}/edit`,
    CREATE: `/intermediaries/create`,
  },
  CONTAINERS: {
    LIST: `/containers`,
    DETAIL: (id: number | string) => `/containers/${id}`,
    UPDATE: (id: number | string) => `/containers/${id}/edit`,
    CREATE: `/containers/create`,
  },
    EXERCISE_MANAGEMENT: {
    LIST: `/exercise-management`,
    // DETAIL: (id: number | string) => `/exercise-management/${id}`,
    UPDATE: (id: number | string) => `/exercise-management/${id}/edit`,
    CREATE: `/exercise-management/create`,
  },
  ITEMS: {
    LIST: `/items`,
    DETAIL: (id: number | string) => `/containers/${id}`,
  },
  COMMITMENTS: {
    LIST: `/commitments`,
    CREATE: `/commitments/create`,
    DETAIL: (id: number | string) => `/commitments/${id}`,
    UPDATE: (id: number | string) => `/commitments/${id}/edit`,
  },
  SUPPLIERS: {
    LIST: `/suppliers`,
    CREATE: `/suppliers/create`,
    UPDATE: (id: number | string) => `/suppliers/${id}/edit`,
  },
  SETTINGS: `/settings`,
  SELLER_LOCATIONS: {
    LIST: `/seller-locations`,
    CREATE: `/seller-locations/create`,
    UPDATE: (id: number | string) => `/seller-locations/${id}/edit`,
  },
} as const;

export const ROUTE_SEGMENT_LABELS: Record<string, string> = {
  intermediaries: "intermediaries",
  suppliers: "suppliers",
  containers: "containers",
  commitments: "commitments",
  "seller-locations": "sellerLocations",
  items: "items",
  update: "update",
  create: "create",
  dashboard: "dashboard",
  settings: "settings",
  profile: "profile",
};

export const APP_PATHS = {
  ROOT,
  INTERMEDIARIES: `/intermediaries`,
  INTERMEDIARIES_DETAIL: `/intermediaries/[id]`,
  INTERMEDIARIES_EDIT: `/intermediaries/[id]/edit`,
  INTERMEDIARIES_CREATE: `/intermediaries/create`,
  SUPPLIERS: `/suppliers`,
  SUPPLIERS_CREATE: `/suppliers/create`,
  SUPPLIERS_EDIT: `/suppliers/[id]/edit`,
  CONTAINERS: `/containers`,
  CONTAINERS_DETAIL: `/containers/[id]`,
  CONTAINERS_EDIT: `/containers/[id]/edit`,
  ITEMS: `/items`,
  COMMITMENTS_DETAIL: `/commitments/[id]`,
  COMMITMENTS_EDIT: `/commitments/[id]/edit`,
  COMMITMENTS: `/commitments`,
  SELLER_LOCATIONS: `/seller-locations`,
  SELLER_LOCATIONS_CREATE: `/seller-locations/create`,
  SELLER_LOCATIONS_EDIT: `/seller-locations/[id]/edit`,
  SETTINGS: `/settings`,
} as const;

export type AppPath = (typeof APP_PATHS)[keyof typeof APP_PATHS];