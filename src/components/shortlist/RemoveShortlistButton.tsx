import { useAppDispatch } from "../../hooks";

import {
  removeFromShortlist,
} from "../../features/shortlist/shortlistSlice";

type Props = {
  teamId: number;
};

export default function RemoveShortlistButton({
  teamId,
}: Props) {
  const dispatch = useAppDispatch();

  return (
    <button
      onClick={() =>
        dispatch(removeFromShortlist(teamId))
      }
      className="
        mt-4
        rounded-lg
        bg-red-500
        px-4
        py-2
        text-sm
        font-medium
        text-white
        transition

        hover:bg-red-400
      "
    >
      Remove
    </button>
  );
}