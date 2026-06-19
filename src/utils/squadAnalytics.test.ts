import {
  getAverageAge,
  getNationalityBreakdown,
  getPositionBreakdown,
} from "./squadAnalytics";

describe("squadAnalytics", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns 0 average age for empty squad", () => {
    expect(getAverageAge([])).toBe(0);
  });

  it("computes rounded average age", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-02T12:00:00Z"));

    const squad = [
      {
        id: 1,
        name: "A",
        position: "Midfielder",
        nationality: "England",
        dateOfBirth: "2000-06-02",
      },
      {
        id: 2,
        name: "B",
        position: "Defender",
        nationality: "Spain",
        dateOfBirth: "2006-06-02",
      },
    ];

    expect(getAverageAge(squad)).toBe(23);
  });

  it("classifies positions into broad buckets", () => {
    const squad = [
      { id: 1, name: "GK", position: "goalkeeper", nationality: "A", dateOfBirth: "2000-01-01" },
      { id: 2, name: "DF", position: "centre-back", nationality: "A", dateOfBirth: "2000-01-01" },
      { id: 3, name: "MF", position: "winger", nationality: "A", dateOfBirth: "2000-01-01" },
      { id: 4, name: "FW", position: "striker", nationality: "A", dateOfBirth: "2000-01-01" },
      { id: 5, name: "N/A", position: null, nationality: "A", dateOfBirth: "2000-01-01" },
    ];

    expect(getPositionBreakdown(squad)).toEqual([
      { name: "Goalkeepers", value: 1 },
      { name: "Defenders", value: 1 },
      { name: "Midfielders", value: 1 },
      { name: "Attackers", value: 1 },
    ]);
  });

  it("returns top 8 nationalities sorted by count", () => {
    const squad = [
      { id: 1, name: "A", position: "Midfielder", nationality: "England", dateOfBirth: "2000-01-01" },
      { id: 2, name: "B", position: "Midfielder", nationality: "England", dateOfBirth: "2000-01-01" },
      { id: 3, name: "C", position: "Midfielder", nationality: "Spain", dateOfBirth: "2000-01-01" },
    ];

    expect(getNationalityBreakdown(squad)).toEqual([
      { name: "England", value: 2 },
      { name: "Spain", value: 1 },
    ]);
  });
});
