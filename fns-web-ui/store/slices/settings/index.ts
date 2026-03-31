import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export const LOCALES = ["en", "cn"] as const;
export type Locale = (typeof LOCALES)[number];

interface SettingsState {
  locale: Locale;
}

const initialState: SettingsState = {
  locale: "en",
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setLocale: (state, action: PayloadAction<Locale>) => {
      state.locale = action.payload;
    },
  },
});

export const { setLocale } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
