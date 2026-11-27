import RatingGraph from "./RatingGraph";
type GraphPoint = {
  date: string;
  rating: number;
};

type Props = {
  totalSolved: number | null;
  easySolved: number | null;
  mediumSolved: number | null;
  hardSolved: number | null;
  contestRating: number | null;
  contests: number | null;
  graph: GraphPoint[];
  loading: boolean;
};

export default function LeetCodeCard({
  totalSolved,
  easySolved,
  mediumSolved,
  hardSolved,
  contestRating,
  contests,
  graph,
  loading,
}: Props) {
  return (
    <div
      onClick={() =>
        window.open(
          "https://leetcode.com/rohankoundinya11/",
          "_blank",
          "noopener,noreferrer"
        )
      }
      className="
        relative cursor-pointer
        border border-border rounded-2xl p-6 bg-background
        transition-shadow duration-300
        hover:border-primary/60
        hover:shadow-[0_0_30px_rgba(234,179,8,0.35)]
      "
    >
      {/* glow */}
      <div className="absolute inset-0 rounded-2xl bg-yellow-400/10 blur-2xl -z-10" />

      {/* external link */}
      <span className="absolute top-4 right-4 text-muted-foreground">
        ↗
      </span>

      <h3 className="text-xl font-semibold text-yellow-400">
        LeetCode
      </h3>

      <p className="mt-1 text-sm text-muted-foreground">
        Username: rohankoundinya11
      </p>

      <div className="mt-6">
        {loading ? (
          <p className="text-sm text-muted-foreground">
            Loading stats...
          </p>
        ) : totalSolved === null ? (
          <p className="text-sm text-muted-foreground">
            No data available
          </p>
        ) : (
          <>
            {/* TOTAL SOLVED */}
            <div className="text-3xl font-bold text-yellow-400">
              {totalSolved}
            </div>
            <p className="text-sm text-muted-foreground">
              Total Problems Solved
            </p>

            {/* DIFFICULTY SPLIT */}
            <div className="flex justify-between mt-4 text-sm font-medium">
              <span className="text-green-500">
                Easy: {easySolved}
              </span>
              <span className="text-yellow-500">
                Medium: {mediumSolved}
              </span>
              <span className="text-red-500">
                Hard: {hardSolved}
              </span>
            </div>

            {/* CONTEST SECTION */}
            <div className="mt-6 border-t border-border pt-4">
              <p className="text-sm text-muted-foreground">
                Contest Rating
              </p>
              <p className="text-2xl font-bold text-yellow-400">
                {contestRating ?? "—"}
              </p>

              <p className="text-sm text-muted-foreground mt-2">
                Contests Participated: {contests ?? "—"}
              </p>
            </div>

            {/* GRAPH */}
            {graph && graph.length > 0 && (
              <div className="mt-6">
<RatingGraph data={graph} color="#facc15" />              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}