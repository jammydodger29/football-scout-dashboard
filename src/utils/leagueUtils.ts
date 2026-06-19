import { leagues } from "../constants/leagues";

export const getLeagueName = (code: string) => {
  return (
    leagues.find((l) => l.code === code)?.name ??
    code
  );
};

export const LEAGUE_OPTIONS = [
  { label: "Premier League", leagueId: 39 },
  { label: "La Liga", leagueId: 140 },
  { label: "Bundesliga", leagueId: 78 },
  { label: "Serie A", leagueId: 135 },
  { label: "Ligue 1", leagueId: 61 },
];

const LEAGUE_CODE_TO_API_SPORTS_ID: Record<string, number> = {
  PL: 39,
  PD: 140,
  BL1: 78,
  SA: 135,
  FL1: 61,
};

export const getApiSportsLeagueIdFromCode = (
  code?: string,
) => {
  if (!code) {
    return undefined;
  }

  return LEAGUE_CODE_TO_API_SPORTS_ID[code];
};

export const DEFAULT_LEAGUE_ID = 39;
export const DEFAULT_SEASON = 2024;