import { useGetPremierLeagueTeamsQuery } from "../api/footballApi";

export default function TeamsPage() {
  const { data, error, isLoading } =
    useGetPremierLeagueTeamsQuery(undefined);

  if (isLoading) {
    return <p>Loading teams...</p>;
  }

  if (error) {
    return <p>Failed to load teams.</p>;
  }

  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">
        Premier League Teams
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.teams?.map((team: any) => (
          <article
            key={team.id}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"
          >
            <img
              src={team.crest}
              alt={`${team.name} crest`}
              className="mb-4 h-16 w-16 object-contain"
            />

            <h3 className="text-lg font-semibold">
              {team.name}
            </h3>

            <p className="text-zinc-400">
              {team.shortName}
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Founded: {team.founded}
            </p>

                  <p className="mt-2 text-sm text-zinc-500">
              Stadium: {team.venue}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}