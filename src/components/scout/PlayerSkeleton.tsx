export default function PlayerSkeleton() {
  return (
    <div
      className="
        animate-pulse
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        p-4
      "
    >
      <div className="mb-4 h-5 w-2/3 rounded bg-zinc-800" />

      <div className="space-y-2">
        <div className="h-4 rounded bg-zinc-800" />

        <div className="h-4 w-3/4 rounded bg-zinc-800" />

        <div className="h-4 w-1/2 rounded bg-zinc-800" />
      </div>
    </div>
  );
}
