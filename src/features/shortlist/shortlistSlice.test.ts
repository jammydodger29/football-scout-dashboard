import type { Player } from "../../types/player";
import type { Team } from "../../types/team";

const team: Team = {
  id: 1,
  name: "Arsenal",
  shortName: "Arsenal",
  founded: 1886,
  venue: "Emirates Stadium",
  crest: "arsenal.png",
  tla: "ARS",
};

const player: Player = {
  id: 10,
  name: "Bukayo Saka",
  position: "Attacker",
  nationality: "England",
  dateOfBirth: "2001-09-05",
};

describe("shortlistSlice", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it("uses an empty initial state when localStorage is empty", async () => {
    const { default: reducer } = await import("./shortlistSlice");

    expect(reducer(undefined, { type: "@@INIT" })).toEqual({
      teams: [],
      players: [],
    });
  });

  it("loads valid shortlist data from localStorage and filters null values", async () => {
    localStorage.setItem(
      "shortlist",
      JSON.stringify({
        teams: [team, null],
        players: [player, null],
      }),
    );

    const { default: reducer } = await import("./shortlistSlice");

    expect(reducer(undefined, { type: "@@INIT" })).toEqual({
      teams: [team],
      players: [player],
    });
  });

  it("recovers from corrupted localStorage data", async () => {
    localStorage.setItem("shortlist", "{broken-json");

    const { default: reducer } = await import("./shortlistSlice");

    expect(reducer(undefined, { type: "@@INIT" })).toEqual({
      teams: [],
      players: [],
    });
    expect(localStorage.getItem("shortlist")).toBeNull();
  });

  it("adds and removes teams/players while persisting changes", async () => {
    const {
      default: reducer,
      addTeamToShortlist,
      removeTeamFromShortlist,
      addPlayerToShortlist,
      removePlayerFromShortlist,
    } = await import("./shortlistSlice");

    let state = reducer(undefined, { type: "@@INIT" });

    state = reducer(state, addTeamToShortlist(team));
    state = reducer(state, addTeamToShortlist(team));

    expect(state.teams).toEqual([team]);

    state = reducer(state, addPlayerToShortlist(player));
    state = reducer(state, addPlayerToShortlist(player));

    expect(state.players).toEqual([player]);

    state = reducer(state, removeTeamFromShortlist(team.id));
    state = reducer(state, removePlayerFromShortlist(player.id));

    expect(state).toEqual({ teams: [], players: [] });
    expect(JSON.parse(localStorage.getItem("shortlist") || "{}")).toEqual({
      teams: [],
      players: [],
    });
  });
});
