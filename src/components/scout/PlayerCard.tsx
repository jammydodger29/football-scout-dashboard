import { Link } from "react-router-dom";

import type { Player } from "../../types/player";
import ShortlistButton from "../shortlist/ShortlistButton";

type Props = {
  player: Player;
};

const calculateAge = (dob: string) => {
  const today = new Date();

  const birthDate = new Date(dob);

  let age =
    today.getFullYear() -
    birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() <
        birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export default function PlayerCard({
  player,
}: Props) {
  return (
    <article
      className="
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        p-4
        transition
        hover:border-green-500
      "
    >
      <Link to={`/players/${player.id}`}>
        <h2 className="text-lg font-semibold">
          {player.name}
        </h2>

        <div className="mt-4 space-y-2 text-sm text-zinc-400">
          <p>{player.position}</p>

          <p>{player.nationality}</p>

          <p>
            Age:{" "}
            {calculateAge(
              player.dateOfBirth,
            )}
          </p>

          <p>{player.currentTeam}</p>
        </div>
      </Link>

      <ShortlistButton
        type="player"
        item={player}
      />
    </article>
  );
}