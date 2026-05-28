import { useParams } from "react-router-dom";

export default function PlayerPage() {
  const { playerId } = useParams();

  return (
    <section>
      <h1 className="mb-4 text-4xl font-bold">
        Player Profile
      </h1>

      <p className="text-zinc-400">
        Player ID: {playerId}
      </p>

      <div
        className="
          mt-8
          rounded-xl
          border
          border-zinc-800
          bg-zinc-900
          p-6
        "
      >
        <p>
          This page will later contain:
        </p>

        <ul className="mt-4 list-disc pl-6">
          <li>Player analytics</li>
          <li>Scout rating</li>
          <li>Age profile</li>
          <li>Position analysis</li>
          <li>Transfer suitability</li>
        </ul>
      </div>
    </section>
  );
}