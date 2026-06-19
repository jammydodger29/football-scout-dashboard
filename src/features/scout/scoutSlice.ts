import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type SortOption =
  | "name-asc"
  | "name-desc"
  | "founded-asc"
  | "founded-desc";

type ScoutMode = "teams" | "players";

type ScoutState = {
  search: string;
  sort: SortOption;
  league: string;
  mode: ScoutMode;
};

const initialState: ScoutState = {
  search: "",
  sort: "name-asc",
  league: "PL", // default Premier League
  mode: "teams",
};

const scoutSlice = createSlice({
  name: "scout",

  initialState,

  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },

    setLeague(state, action: PayloadAction<string>) {
      state.league = action.payload;
    },

    setSort(state, action: PayloadAction<SortOption>) {
      state.sort = action.payload;
    },

    setMode(state, action: PayloadAction<ScoutMode>) {
      state.mode = action.payload;
    },
  },
});

export const { setSearch, setSort, setLeague, setMode } = scoutSlice.actions;

export default scoutSlice.reducer;
