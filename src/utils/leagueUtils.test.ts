import {
  DEFAULT_LEAGUE_ID,
  DEFAULT_SEASON,
  LEAGUE_OPTIONS,
  getApiSportsLeagueIdFromCode,
  getLeagueName,
} from "./leagueUtils";

describe("leagueUtils", () => {
  it("returns league name for known code and falls back for unknown code", () => {
    expect(getLeagueName("PL")).toBe("Premier League");
    expect(getLeagueName("UNKNOWN")).toBe("UNKNOWN");
  });

  it("maps known codes to API-Sports IDs", () => {
    expect(getApiSportsLeagueIdFromCode("PL")).toBe(39);
    expect(getApiSportsLeagueIdFromCode("PD")).toBe(140);
  });

  it("returns undefined for missing/unknown codes", () => {
    expect(getApiSportsLeagueIdFromCode()).toBeUndefined();
    expect(getApiSportsLeagueIdFromCode("XX")).toBeUndefined();
  });

  it("exports stable defaults and options", () => {
    expect(DEFAULT_LEAGUE_ID).toBe(39);
    expect(DEFAULT_SEASON).toBe(2024);
    expect(LEAGUE_OPTIONS).toHaveLength(5);
  });
});
