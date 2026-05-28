import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Team } from "../../types/team";
import type { Player } from "../../types/player";

type ShortlistState = {
  teams: Team[];
  players: Player[];
};

const loadInitialState =
  (): ShortlistState => {
    const stored =
      localStorage.getItem("shortlist");

    if (!stored) {
      return {
        teams: [],
        players: [],
      };
    }

    const parsed = JSON.parse(stored);

    return {
      teams: parsed.teams ?? [],
      players: parsed.players ?? [],
    };
  };

const saveToLocalStorage = (
  state: ShortlistState,
) => {
  localStorage.setItem(
    "shortlist",
    JSON.stringify(state),
  );
};

const initialState: ShortlistState =
  loadInitialState();

const shortlistSlice = createSlice({
  name: "shortlist",

  initialState,

  reducers: {
    addTeamToShortlist(
      state,
      action: PayloadAction<Team>,
    ) {
      const exists = state.teams.some(
        (team) =>
          team.id === action.payload.id,
      );

      if (!exists) {
        state.teams.push(
          action.payload,
        );
      }

      saveToLocalStorage(state);
    },

    removeTeamFromShortlist(
      state,
      action: PayloadAction<number>,
    ) {
      state.teams = state.teams.filter(
        (team) =>
          team.id !== action.payload,
      );

      saveToLocalStorage(state);
    },

    addPlayerToShortlist(
      state,
      action: PayloadAction<Player>,
    ) {
      const exists =
        state.players.some(
          (player) =>
            player.id ===
            action.payload.id,
        );

      if (!exists) {
        state.players.push(
          action.payload,
        );
      }

      saveToLocalStorage(state);
    },

    removePlayerFromShortlist(
      state,
      action: PayloadAction<number>,
    ) {
      state.players =
        state.players.filter(
          (player) =>
            player.id !==
            action.payload,
        );

      saveToLocalStorage(state);
    },
  },
});

export const {
  addTeamToShortlist,
  removeTeamFromShortlist,
  addPlayerToShortlist,
  removePlayerFromShortlist,
} = shortlistSlice.actions;

export default shortlistSlice.reducer;