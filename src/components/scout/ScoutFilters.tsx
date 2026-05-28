import type { ChangeEvent } from "react";

import { useAppDispatch, useAppSelector } from "../../hooks";

import LeagueSelector from "./LeagueSelector";

import { setSearch, setSort } from "../../features/scout/scoutSlice";

import { playerOrClub } from "../../utils/generalutils";

export default function ScoutFilters() {
  const dispatch = useAppDispatch();

  const { search, sort, mode } = useAppSelector((state) => state.scout);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(event.target.value));
  };

  const handleSort = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(setSort(event.target.value as any));
  };

  return (
    <section className="mb-6 flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:flex-row">
      <div className="flex-1">
        <label className="mb-2 block text-sm font-medium">Search {playerOrClub(mode)}</label>

        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder={`Search by ${playerOrClub(mode)}...`}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none focus:border-green-500"
        />
      </div>

      <LeagueSelector />

      <div className="w-full md:w-64">
        <label className="mb-2 block text-sm font-medium">Sort By</label>

        <select
          value={sort}
          onChange={handleSort}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none focus:border-green-500"
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="founded-asc">Founded (Oldest)</option>
          <option value="founded-desc">Founded (Newest)</option>
        </select>
      </div>
    </section>
  );
}
