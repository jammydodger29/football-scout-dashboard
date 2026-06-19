import { leagues } from "../../constants/leagues";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { setLeague } from "../../features/scout/scoutSlice";

export default function LeagueSelector() {
  const dispatch = useAppDispatch();

  const league = useAppSelector((state) => state.scout.league);

  return (
    <div className="w-full md:w-64">
      <label htmlFor="league" className="mb-2 block text-sm font-medium">
        League
      </label>

      <select
        id="league"
        value={league}
        onChange={(e) => dispatch(setLeague(e.target.value))}
        className="
          w-full
          rounded-lg
          border
          border-zinc-700
          bg-zinc-950
          px-4
          py-2
          text-white
          outline-none

          focus:border-green-500
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-green-400
        "
      >
        {leagues.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </div>
  );
}
