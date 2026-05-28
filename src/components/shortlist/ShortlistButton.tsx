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

export default function ShortlistButton({
  type,
  item,
}: Props) {
  const dispatch = useAppDispatch();

  const shortlisted = useAppSelector(
    (state) =>
      type === "team"
        ? state.shortlist.teams.some(
            (team) =>
              team.id === item.id,
          )
        : state.shortlist.players.some(
            (player) =>
              player.id === item.id,
          ),
  );

  const handleClick = () => {
    if (type === "team") {
      if (shortlisted) {
        dispatch(
          removeTeamFromShortlist(
            item.id,
          ),
        );
      } else {
        dispatch(
          addTeamToShortlist(item),
        );
      }
    } else {
      if (shortlisted) {
        dispatch(
          removePlayerFromShortlist(
            item.id,
          ),
        );
      } else {
        dispatch(
          addPlayerToShortlist(item),
        );
      }
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        mt-4
        w-full
        rounded-lg
        px-4
        py-2
        font-medium
        transition

        ${
          shortlisted
            ? "bg-red-500 hover:bg-red-400"
            : "bg-green-600 hover:bg-green-500"
        }
      `}
    >
      {shortlisted
        ? "Remove from Shortlist"
        : "Add to Shortlist"}
    </button>
  );
}