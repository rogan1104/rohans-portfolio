import RatingGraph from "./RatingGraph";

type GraphPoint = {
  date: string;
  rating: number;
};

type Props = {
  rating: number | null;
  stars: string | null;
  fullySolved: number | null;
  partiallySolved: number | null;
  graph: GraphPoint[];
  loading: boolean;
};

export default function CodeChefCard({
  rating,
  stars,
  fullySolved,
  partiallySolved,
  graph,
  loading,
}: Props) {
  return (
    <div
      onClick={() =>
        window.open(
          "https://www.codechef.com/users/rohanko_11",
          "_blank",
          "noopener,noreferrer"
        )
      }
      className="
        relative cursor-pointer
        border border-border rounded-2xl p-6 bg-background
        transition-shadow duration-300
        hover:border-orange-500/60
        hover:shadow-[0_0_30px_rgba(249,115,22,0.35)]
      "
    >
      <div className="absolute inset-0 rounded-2xl bg-orange-400/10 blur-2xl -z-10" />

      <span className="absolute top-4 right-4 text-muted-foreground">
        ↗
      </span>

      <h3 className="text-xl font-semibold text-orange-400">
        CodeChef
      </h3>

      {/* 🔥 Stats Section */}
      <div className="grid grid-cols-2 gap-6 mt-6 text-sm">
        <div>
          <p className="text-muted-foreground">Rating</p>
          <p className="text-lg font-semibold">
            {rating ?? "—"}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Stars</p>
          <p className="text-lg font-semibold">
            {stars ?? "—"}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Fully Solved</p>
          <p className="text-lg font-semibold">
            {fullySolved ?? "—"}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Partially Solved</p>
          <p className="text-lg font-semibold">
            {partiallySolved ?? "—"}
          </p>
        </div>
      </div>

      {/* 🔥 Graph Section */}
      {loading ? (
        <p className="mt-6 text-sm text-muted-foreground">
          Loading rating history…
        </p>
      ) : graph.length > 0 ? (
        <div className="mt-6">
          <RatingGraph data={graph} color="#f97316" />
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">
          No rating history yet.
        </p>
      )}
    </div>
  );
}