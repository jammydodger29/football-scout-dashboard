import type { MouseEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  addPlayerToShortlist,
  addTeamToShortlist,
  removePlayerFromShortlist,
  removeTeamFromShortlist,
} from "../../features/shortlist/shortlistSlice";
import type { Team } from "../../types/team";
import type { Player } from "../../types/player";

type Props =
  | {
      type: "team";
      item: Team;
    }
  | {
      type: "player";
      item: Player;
    };

export default function ShortlistButton({ type, item }: Props) {
  const dispatch = useAppDispatch();

  const shortlisted = useAppSelector((state) =>
    type === "team"
      ? state.shortlist.teams.some((team) => team && team.id === item.id)
      : state.shortlist.players.some(
          (player) => player && player.id === item.id,
        ),
  );

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (type === "team") {
      if (shortlisted) {
        dispatch(removeTeamFromShortlist(item.id));
      } else {
        dispatch(addTeamToShortlist(item));
      }
    } else {
      if (shortlisted) {
        dispatch(removePlayerFromShortlist(item.id));
      } else {
        dispatch(addPlayerToShortlist(item));
      }
    }
  };

  return (
    <button
      type="button"
      aria-pressed={shortlisted}
      aria-label={`${shortlisted ? "Remove" : "Add"} ${item.name} ${type} ${shortlisted ? "from" : "to"} shortlist`}
      onClick={handleClick}
      className={`
        mt-4
        w-full
        rounded-lg
        px-4
        py-2
        font-medium
        transition
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-green-400

        ${
          shortlisted
            ? "bg-red-500 hover:bg-red-400"
            : "bg-green-600 hover:bg-green-500"
        }
      `}
    >
      {shortlisted ? "Remove from Shortlist" : "Add to Shortlist"}
    </button>
  );
}
