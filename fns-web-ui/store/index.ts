
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { rtkQueryErrorLogger } from "./rtkQueryErrorLogger";
import { intermediariesApi } from "./slices/intermediaries";
import { suppliersApi } from "./slices/suppliers";
import { containersApi } from "./slices/containers";
import { commitmentsApi } from "./slices/commitments";
import { sellerLocationsApi } from "./slices/seller-locations";
import { sellerSettingsApi } from "./slices/seller-settings";
import { dashboardApi } from "./slices/dashboard";
import { masterApi } from "./services/master";
import { exerciseCatalogApi } from "./services/exerrciseCatalog";
import { settingsReducer } from "./slices/settings";

export const store = configureStore({
  reducer: {
    [intermediariesApi.reducerPath]: intermediariesApi.reducer,
    [suppliersApi.reducerPath]: suppliersApi.reducer,
    [containersApi.reducerPath]: containersApi.reducer,
    [commitmentsApi.reducerPath]: commitmentsApi.reducer,
    [sellerLocationsApi.reducerPath]: sellerLocationsApi.reducer,
    [sellerSettingsApi.reducerPath]: sellerSettingsApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [masterApi.reducerPath]: masterApi.reducer,
    [exerciseCatalogApi.reducerPath]: exerciseCatalogApi.reducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      rtkQueryErrorLogger,
      intermediariesApi.middleware,
      suppliersApi.middleware,
      containersApi.middleware,
      commitmentsApi.middleware,
      sellerLocationsApi.middleware,
      sellerSettingsApi.middleware,
      dashboardApi.middleware,
      exerciseCatalogApi.middleware,
      masterApi.middleware,
    ]),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
