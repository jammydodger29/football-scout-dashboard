import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Player } from "../types/player";
import type { Team } from "../types/team";

const FOOTBALL_API_TOKEN = import.meta.env.VITE_FOOTBALL_API_TOKEN;
const API_FOOTBALL_API_TOKEN = import.meta.env.VITE_API_FOOTBALL_API_TOKEN;

export const getApiSportsPlayerImageUrl = (playerId: number) =>
  `https://media.api-sports.io/football/players/${playerId}.png`;

export type ApiSportsPlayerSearchResponse = {
  response?: Array<{
    player?: {
      id?: number;
      name?: string;
      age?: number;
      nationality?: string;
      injured?: boolean;
    };
    statistics?: Array<{
      team?: {
        name?: string;
      };
      league?: {
        name?: string;
      };
      games?: {
        appearences?: number;
        minutes?: number;
        rating?: string;
      };
      goals?: {
        total?: number;
        assists?: number;
      };
    }>;
  }>;
};

export type ApiSportsLeagueStanding = {
  rank: number;
  team: {
    id: number;
    name: string;
    logo?: string;
  };
  points: number;
  goalsDiff: number;
  all: {
    played: number;
    win: number;
    draw: number;
    lose: number;
    goals: {
      for: number;
      against: number;
    };
  };
};

export type ApiSportsLeagueTableResponse = {
  response?: Array<{
    league?: {
      standings?: ApiSportsLeagueStanding[][];
    };
    standings?: ApiSportsLeagueStanding[][];
  }>;
};

export type FootballDataTeam = Team & {
  squad?: Player[];
  runningCompetitions?: Array<{
    code?: string;
  }>;
  clubColors?: string;
  coach?: {
    name?: string;
  };
};

export const footballApi = createApi({
  reducerPath: "footballApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api/",

    prepareHeaders: (headers) => {
      headers.set("X-Auth-Token", FOOTBALL_API_TOKEN);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    getTeamsByCompetition: builder.query<
      { teams?: FootballDataTeam[] },
      string
    >({
      query: (competitionCode) => `competitions/${competitionCode}/teams`,
    }),

    getCompetitions: builder.query<unknown, void>({
      query: () => "competitions",
    }),

    getTeamById: builder.query<FootballDataTeam, number>({
      query: (teamId) => `teams/${teamId}`,
    }),
  }),
});

export const apiFootballApi = createApi({
  reducerPath: "apiFootballApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://v3.football.api-sports.io/",

    prepareHeaders: (headers) => {
      headers.set("x-apisports-key", API_FOOTBALL_API_TOKEN);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    getPremierLeagueTable: builder.query<ApiSportsLeagueTableResponse, void>({
      query: () => "standings?league=39&season=2024",
    }),

    getLeagueTable: builder.query<
      ApiSportsLeagueTableResponse,
      {
        leagueId: number;
        season: number;
      }
    >({
      query: ({ leagueId, season }) =>
        `standings?league=${leagueId}&season=${season}`,
    }),

    getPlayerStatistics: builder.query<
      unknown,
      { playerId: number; season: number }
    >({
      query: ({ playerId, season }) =>
        `players?id=${playerId}&season=${season}`,
    }),

    searchPlayers: builder.query<
      ApiSportsPlayerSearchResponse,
      {
        search: string;
        season: number;
        leagueId?: number;
        page?: number;
      }
    >({
      query: ({ search, season, leagueId, page = 1 }) => {
        const params = new URLSearchParams({
          search,
          season: String(season),
          page: String(page),
        });

        if (leagueId) {
          params.set("league", String(leagueId));
        }

        return `players?${params.toString()}`;
      },
    }),
  }),
});

export const {
  useGetTeamsByCompetitionQuery,
  useGetCompetitionsQuery,
  useGetTeamByIdQuery,
} = footballApi;

export const {
  useGetPremierLeagueTableQuery,
  useGetPlayerStatisticsQuery,
  useSearchPlayersQuery,
  useGetLeagueTableQuery,
} = apiFootballApi;