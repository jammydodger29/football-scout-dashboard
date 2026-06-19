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
      type="button"
      aria-label="Remove item from shortlist"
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
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-green-400

        hover:bg-red-400
      "
    >
      Remove
    </button>
  );
}