import type { Player } from "../types/player";
import { calculateAge, flattenPlayers } from "./playerUtils";

describe("playerUtils", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("flattens team squads and enriches player team/league fields", () => {
    const squadPlayer: Player = {
      id: 1,
      name: "Player One",
      position: "Midfielder",
      nationality: "Spain",
      dateOfBirth: "2000-01-01",
    };

    const result = flattenPlayers(
      [
        { id: 10, name: "Team A", squad: [squadPlayer] },
        { id: 11, name: "Team B", squad: [] },
      ],
      "PD",
    );

    expect(result).toEqual([
      {
        ...squadPlayer,
        currentTeam: "Team A",
        currentTeamId: 10,
        leagueCode: "PD",
      },
    ]);
  });

  it("calculates age correctly around birthday boundaries", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-02T12:00:00Z"));

    expect(calculateAge("2000-06-02")).toBe(26);
    expect(calculateAge("2000-06-03")).toBe(25);
  });
});
