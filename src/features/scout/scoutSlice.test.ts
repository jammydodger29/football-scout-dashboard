import reducer, { setLeague, setMode, setSearch, setSort } from "./scoutSlice";

describe("scoutSlice", () => {
  it("returns the expected initial state", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual({
      search: "",
      sort: "name-asc",
      league: "PL",
      mode: "teams",
    });
  });

  it("updates each filter field via actions", () => {
    let state = reducer(undefined, { type: "@@INIT" });

    state = reducer(state, setSearch("ars"));
    state = reducer(state, setLeague("PD"));
    state = reducer(state, setSort("founded-desc"));
    state = reducer(state, setMode("players"));

    expect(state).toEqual({
      search: "ars",
      sort: "founded-desc",
      league: "PD",
      mode: "players",
    });
  });
});
