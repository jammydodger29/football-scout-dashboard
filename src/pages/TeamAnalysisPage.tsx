import { useParams } from "react-router-dom";

import { useGetTeamByIdQuery } from "../api/footballApi";

import TeamOverviewCard from "../components/analysis/TeamOverviewCard";

import PositionDistributionChart from "../components/analysis/PositionDistributionChart";

import NationalityBreakdownChart from "../components/analysis/NationalityBreakdownChart";

import SquadTable from "../components/analysis/SquadTable";

import {
  getAverageAge,
  getNationalityBreakdown,
  getPositionBreakdown,
} from "../utils/squadAnalytics";

export default function TeamAnalysisPage() {
  const { teamId } = useParams();

  const {
    data,
    isLoading,
    error,
  } = useGetTeamByIdQuery(Number(teamId));

  if (isLoading) {
    return <p>Loading team analysis...</p>;
  }

  if (error || !data) {
    return (
      <div
        className="
          rounded-xl
          border
          border-red-500/20
          bg-red-500/10
          p-4
          text-red-300
        "
      >
        Failed to load team analysis.
      </div>
    );
  }

  const squad = data.squad || [];

  const averageAge =
    getAverageAge(squad);

  const positionData =
    getPositionBreakdown(squad);

  const nationalityData =
    getNationalityBreakdown(squad);

  return (
    <section>
      <header
        className="
          mb-8
          flex
          flex-col
          gap-4

          md:flex-row
          md:items-center
        "
      >
        <img
          src={data.crest}
          alt={`${data.name} crest`}
          className="h-24 w-24 object-contain"
        />

        <div>
          <h1 className="text-4xl font-bold">
            {data.name}
          </h1>

          <p className="mt-2 text-zinc-400">
            {data.venue}
          </p>
        </div>
      </header>

      <div
        className="
          mb-8
          grid
          gap-4

          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        <TeamOverviewCard
          title="Average Squad Age"
          value={averageAge}
        />

        <TeamOverviewCard
          title="Squad Size"
          value={squad.length}
        />

        <TeamOverviewCard
          title="Club Colours"
          value={data.clubColors}
        />

        <TeamOverviewCard
          title="Coach"
          value={
            data.coach?.name || "Unknown"
          }
        />
      </div>

      <div
        className="
          mb-8
          grid
          gap-6

          xl:grid-cols-2
        "
      >
        <PositionDistributionChart
          data={positionData}
        />

        <NationalityBreakdownChart
          data={nationalityData}
        />
      </div>

      <section>
        <h2 className="mb-4 text-2xl font-bold">
          Squad Players
        </h2>

        <SquadTable players={squad} />
      </section>
    </section>
  );
}