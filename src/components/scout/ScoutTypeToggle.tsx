import { setMode } from "../../features/scout/scoutSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks";

export default function ScoutTypeToggle() {
  const dispatch = useAppDispatch();

  const mode = useAppSelector(
    (state) => state.scout.mode
  );

  const isPlayers = mode === "players";

  return (
    <div>
      <button
        type="button"
        aria-label={`Scout mode: ${isPlayers ? "players" : "teams"}. Activate to switch to ${isPlayers ? "teams" : "players"}.`}
        aria-pressed={isPlayers}
        onClick={() =>
          dispatch(
            setMode(
              isPlayers ? "teams" : "players"
            )
          )
        }
        className="relative flex h-10 w-52 items-center rounded-full bg-zinc-800 p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
      >
        {/* Sliding background */}
        <span
          className={`absolute top-1 h-8 w-[calc(50%-4px)] rounded-full bg-blue-500 transition-transform duration-200 ${
            isPlayers
              ? "translate-x-full"
              : "translate-x-0"
          }`}
        />

        {/* Labels */}
        <span
          className={`z-10 flex-1 text-sm font-medium transition-colors ${
            !isPlayers
              ? "text-white"
              : "text-zinc-400"
          }`}
        >
          Teams
        </span>

        <span
          className={`z-10 flex-1 text-sm font-medium transition-colors ${
            isPlayers
              ? "text-white"
              : "text-zinc-400"
          }`}
        >
          Players
        </span>
      </button>
    </div>
  );
}