import type { ReactElement } from "react";

import { configureStore, type PreloadedState } from "@reduxjs/toolkit";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";

import scoutReducer from "../../features/scout/scoutSlice";
import shortlistReducer from "../../features/shortlist/shortlistSlice";
import type { RootState } from "../../store";

type Options = {
  route?: string;
  preloadedState?: Partial<RootState>;
};

export function renderWithProviders(
  ui: ReactElement,
  {
    route = "/",
    preloadedState = {},
  }: Options = {},
) {
  const store = configureStore({
    reducer: {
      scout: scoutReducer,
      shortlist: shortlistReducer,
    },
    preloadedState: preloadedState as PreloadedState<RootState>,
  });

  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>,
    ),
  };
}
