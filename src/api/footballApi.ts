import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_TOKEN = import.meta.env.VITE_FOOTBALL_API_TOKEN;

export const footballApi = createApi({
  reducerPath: "footballApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/api/",

    prepareHeaders: (headers) => {
      headers.set("X-Auth-Token", API_TOKEN);
      return headers;
    },
  }),

  endpoints: (builder) => ({
    // 🔥 NEW: scalable competition-based teams
    getTeamsByCompetition: builder.query<any, string>({
      query: (competitionCode) =>
        `competitions/${competitionCode}/teams`,
    }),

    // Optional: competitions list (for future expansion)
    getCompetitions: builder.query<any, void>({
      query: () => "competitions",
    }),

    // Keep your existing team details endpoint
    getTeamById: builder.query<any, number>({
      query: (teamId) => `teams/${teamId}`,
    }),
  }),
});

export const {
  useGetTeamsByCompetitionQuery,
  useGetCompetitionsQuery,
  useGetTeamByIdQuery,
} = footballApi;