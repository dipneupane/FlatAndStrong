
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { rtkQueryErrorLogger } from "./rtkQueryErrorLogger";
import { dashboardApi } from "./slices/dashboard";
import { masterApi } from "./services/master";
import { exerciseCatalogApi } from "./services/exerrciseCatalog";
import { accountApi } from "./services/account";
import { onboardingApi } from "./services/onboarding";
export const store = configureStore({
  reducer: {
    [dashboardApi.reducerPath]:      dashboardApi.reducer,
    [masterApi.reducerPath]:         masterApi.reducer,
    [exerciseCatalogApi.reducerPath]: exerciseCatalogApi.reducer,
    [accountApi.reducerPath]:        accountApi.reducer,
    [onboardingApi.reducerPath]:     onboardingApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      rtkQueryErrorLogger,
      dashboardApi.middleware,
      exerciseCatalogApi.middleware,
      masterApi.middleware,
      accountApi.middleware,
      onboardingApi.middleware,
    ]),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
