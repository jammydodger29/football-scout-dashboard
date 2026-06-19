import { buildPlayerRoute } from "./playerRoute";

describe("buildPlayerRoute", () => {
  it("builds a route with the surname and league code", () => {
    const route = buildPlayerRoute({
      playerId: 7,
      playerName: "Cristiano Ronaldo",
      leagueCode: "SA",
    });

    expect(route).toBe("/players/7?name=Ronaldo&league=SA");
  });

  it("handles extra spacing and no league code", () => {
    const route = buildPlayerRoute({
      playerId: 9,
      playerName: "  Erling   Haaland  ",
    });

    expect(route).toBe("/players/9?name=Haaland");
  });
});
