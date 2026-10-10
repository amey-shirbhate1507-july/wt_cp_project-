import { configureStore } from "@reduxjs/toolkit";
import travelTypeReducer from "./travelTypeSlice";
import sectionReducer from "./sectionSlice";

export const store = configureStore({
  reducer: {
    travelType: travelTypeReducer,
    section: sectionReducer,
  },
});

// Types for later use in hooks and components (TypeScript)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
