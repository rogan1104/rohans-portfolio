import RatingGraph from "./RatingGraph";

type GraphPoint = {
  date: string;
  rating: number;
};

type Props = {
  rating: number | null;
  solved: number | null;
  lastActive: string;
  graph: GraphPoint[];
  loading: boolean;
};

export default function CodeforcesCard({
  rating,
  solved,
  lastActive,
  graph,
  loading,
}: Props) {
  return (
    <div
      onClick={() =>
        window.open(
          "https://codeforces.com/profile/rohakou11",
          "_blank",
          "noopener,noreferrer"
        )
      }
      className="
        relative cursor-pointer
        border border-border rounded-2xl p-6 bg-background
        transition-shadow duration-300
        hover:border-primary/60
        hover:shadow-[0_0_30px_rgba(168,85,247,0.35)]
      "
    >
      <div className="absolute inset-0 rounded-2xl bg-purple-500/10 blur-2xl -z-10" />

      <span className="absolute top-4 right-4 text-muted-foreground">
        ↗
      </span>

      <h3 className="text-xl font-semibold text-purple-400">
        Codeforces
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Handle: rohakou11
      </p>

      <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
        <div>
          <p className="text-muted-foreground">Rating</p>
          <p className="text-lg font-semibold">{rating ?? "—"}</p>
        </div>
        <div>
          <p className="text-muted-foreground">Solved</p>
          <p className="text-lg font-semibold">{solved ?? "—"}</p>
        </div>
        <div className="col-span-2">
          <p className="text-muted-foreground">Last Active</p>
          <p className="text-sm">{lastActive}</p>
        </div>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-muted-foreground">
          Loading rating history…
        </p>
      ) : (
        <RatingGraph data={graph} color="#a855f7" />
      )}
    </div>
  );
}