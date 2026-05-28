import { configureStore } from "@reduxjs/toolkit";
import { footballApi } from "./api/footballApi";

import shortlistReducer from "./features/shortlist/shortlistSlice";
import scoutReducer from "./features/scout/scoutSlice";

export const store = configureStore({
  reducer: {
    [footballApi.reducerPath]: footballApi.reducer,

    scout: scoutReducer,
    shortlist: shortlistReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(footballApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;