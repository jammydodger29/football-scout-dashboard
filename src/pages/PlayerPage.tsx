import { skipToken } from "@reduxjs/toolkit/query";
import { useParams, useSearchParams } from "react-router-dom";

import {
  getApiSportsPlayerImageUrl,
  useSearchPlayersQuery,
} from "../api/footballApi";
import { useAppSelector } from "../hooks";
import {
  DEFAULT_LEAGUE_ID,
  DEFAULT_SEASON,
  getApiSportsLeagueIdFromCode,
} from "../utils/leagueUtils";

export default function PlayerPage() {
  const { playerId } = useParams();
  const [searchParams] = useSearchParams();

  const fallbackLeagueCode = useAppSelector((state) => state.scout.league);

  const playerName = searchParams.get("name") ?? "";

  const leagueCode = searchParams.get("league") ?? fallbackLeagueCode;

  const leagueId =
    getApiSportsLeagueIdFromCode(leagueCode) ?? DEFAULT_LEAGUE_ID;

  const { data, isLoading, isFetching, error } = useSearchPlayersQuery(
    playerName
      ? {
          search: playerName,
          season: DEFAULT_SEASON,
          leagueId,
        }
      : skipToken,
  );

  const playerResult = data?.response?.[0];
  const player = playerResult?.player;
  const statistics = playerResult?.statistics?.[0];

  return (
    <section>
      <h1 className="mb-4 text-4xl font-bold">Player Profile</h1>

      {!playerName && (
        <div
          className="
            mt-8
            rounded-xl
            border
            border-amber-500/20
            bg-amber-500/10
            p-4
            text-amber-200
          "
          role="status"
          aria-live="polite"
        >
          Missing player name in URL. Open this page by clicking a player card
          to load API stats.
        </div>
      )}

      {(isLoading || isFetching) && playerName && (
        <p className="mt-8 text-zinc-400" role="status" aria-live="polite">
          Loading player stats...
        </p>
      )}

      {error && (
        <div
          className="
            mt-8
            rounded-xl
            border
            border-red-500/20
            bg-red-500/10
            p-4
            text-red-300
          "
          role="alert"
        >
          Failed to load player data from API-SPORTS.
        </div>
      )}

      {!isLoading && !isFetching && playerName && !player && !error && (
        <div
          className="
            mt-8
            rounded-xl
            border
            border-zinc-800
            bg-zinc-900
            p-6
            text-zinc-300
          "
          role="status"
          aria-live="polite"
        >
          No matching API-SPORTS player found for "{playerName}".
        </div>
      )}

      {player && (
        <>
          <div
            className="
              mt-8
              flex
              flex-col
              gap-6
              rounded-xl
              border
              border-zinc-800
              bg-zinc-900
              p-6

              md:flex-row
              md:items-center
            "
          >
            <img
              src={
                player.id
                  ? getApiSportsPlayerImageUrl(player.id)
                  : "https://media.api-sports.io/football/players/0.png"
              }
              alt={`${player.name} profile`}
              className="h-28 w-28 rounded-full border border-zinc-700 object-cover"
              loading="lazy"
            />

            <div>
              <h2 className="text-2xl font-semibold">{player.name}</h2>
              <p className="mt-1 text-zinc-400">
                {statistics?.team?.name ?? "Unknown Team"}
              </p>
              <p className="text-zinc-400">
                {statistics?.league?.name ?? "Unknown League"}
              </p>
            </div>
          </div>

          <div
            className="
              mt-6
              grid
              gap-4

              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Age</p>
              <p className="mt-2 text-2xl font-bold">{player.age ?? "-"}</p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Nationality</p>
              <p className="mt-2 text-2xl font-bold">
                {player.nationality ?? "-"}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Appearances</p>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.games?.appearences ?? 0}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Minutes</p>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.games?.minutes ?? 0}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Goals</p>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.goals?.total ?? 0}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Assists</p>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.goals?.assists ?? 0}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Rating</p>
              <p className="mt-2 text-2xl font-bold">
                {statistics?.games?.rating ?? "-"}
              </p>
            </article>

            <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
              <p className="text-sm text-zinc-400">Injured</p>
              <p className="mt-2 text-2xl font-bold">
                {player.injured ? "Yes" : "No"}
              </p>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
