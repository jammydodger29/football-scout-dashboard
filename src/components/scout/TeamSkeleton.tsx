export default function TeamSkeleton() {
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
      <div className="mb-4 h-16 w-16 rounded bg-zinc-800" />

      <div className="mb-2 h-4 rounded bg-zinc-800" />

      <div className="h-4 w-2/3 rounded bg-zinc-800" />
    </div>
  );
}