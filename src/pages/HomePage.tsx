import { useState } from "react";
import { useGetLeagueTableQuery } from "@/api/footballApi";
import {
  LEAGUE_OPTIONS,
  DEFAULT_LEAGUE_ID,
  DEFAULT_SEASON,
} from "../utils/leagueUtils";

export default function HomePage() {
  const [selectedLeagueId, setSelectedLeagueId] = useState(DEFAULT_LEAGUE_ID);
  const selectedLeagueName =
    LEAGUE_OPTIONS.find((league) => league.leagueId === selectedLeagueId)
      ?.label ?? "League";

  const {
    data: standingsData,
    isLoading,
    error,
  } = useGetLeagueTableQuery({
    leagueId: selectedLeagueId,
    season: DEFAULT_SEASON,
  });

  const standings =
    standingsData?.response?.[0]?.league?.standings?.[0] ??
    standingsData?.response?.[0]?.standings?.[0] ??
    [];

  return (
    <section>
      <h2 className="text-3xl font-bold">Scout Dashboard</h2>

      <p className="mt-2 text-zinc-400">
        Football Manager inspired scouting dashboard.
      </p>

      <div className="mt-8">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-2xl font-semibold">
            {selectedLeagueName} Standings
          </h3>

          <label className="flex w-full max-w-xs flex-col gap-1 text-sm text-zinc-300">
            <span>League</span>
            <select
              value={selectedLeagueId}
              onChange={(event) =>
                setSelectedLeagueId(Number(event.target.value))
              }
              className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 outline-none ring-0 transition focus:border-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
            >
              {LEAGUE_OPTIONS.map((league) => (
                <option key={league.leagueId} value={league.leagueId}>
                  {league.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {isLoading && (
          <p className="text-zinc-400" role="status" aria-live="polite">
            Loading standings...
          </p>
        )}

        {error && (
          <p className="text-red-500" role="alert">
            Failed to load {selectedLeagueName.toLowerCase()} standings. Please
            try again later.
          </p>
        )}

        {standings.length > 0 && (
          <div className="overflow-x-auto rounded-lg border border-zinc-700">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="bg-zinc-800/90 text-zinc-200">
                  <th className="px-3 py-2 text-left font-semibold">Pos</th>
                  <th className="px-3 py-2 text-left font-semibold">Team</th>
                  <th className="px-3 py-2 text-center font-semibold">P</th>
                  <th className="px-3 py-2 text-center font-semibold">W</th>
                  <th className="px-3 py-2 text-center font-semibold">D</th>
                  <th className="px-3 py-2 text-center font-semibold">L</th>
                  <th className="px-3 py-2 text-center font-semibold">GF</th>
                  <th className="px-3 py-2 text-center font-semibold">GA</th>
                  <th className="px-3 py-2 text-center font-semibold">GD</th>
                  <th className="px-3 py-2 text-center font-semibold">Pts</th>
                </tr>
              </thead>

              <tbody>
                {standings.map((team, index: number) => (
                  <tr
                    key={team.team.id}
                    className={`border-t border-zinc-700 ${
                      index % 2 === 0 ? "bg-zinc-900/70" : "bg-zinc-950/70"
                    } hover:bg-zinc-800/80 transition-colors`}
                  >
                    <td className="px-3 py-2 font-semibold">{team.rank}</td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        {team.team.logo && (
                          <img
                            src={team.team.logo}
                            alt={team.team.name}
                            className="h-5 w-5 shrink-0"
                          />
                        )}
                        <span className="whitespace-nowrap">
                          {team.team.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-center">{team.all.played}</td>
                    <td className="px-3 py-2 text-center text-green-400">
                      {team.all.win}
                    </td>
                    <td className="px-3 py-2 text-center text-yellow-400">
                      {team.all.draw}
                    </td>
                    <td className="px-3 py-2 text-center text-red-400">
                      {team.all.lose}
                    </td>
                    <td className="px-3 py-2 text-center">
                      {team.all.goals.for}
                    </td>
                    <td className="px-3 py-2 text-center">
                      {team.all.goals.against}
                    </td>
                    <td className="px-3 py-2 text-center font-semibold">
                      {team.goalsDiff}
                    </td>
                    <td className="px-3 py-2 text-center text-base font-bold">
                      {team.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && !error && standings.length === 0 && (
          <p className="text-zinc-400">
            No standings data available for {selectedLeagueName} in{" "}
            {DEFAULT_SEASON}.
          </p>
        )}
      </div>
    </section>
  );
}
