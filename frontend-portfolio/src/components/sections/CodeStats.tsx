import { useEffect, useState } from "react";
import CodeforcesCard from "../ui/CodeforcesCard";
import LeetCodeCard from "../ui/LeetCodeCard";
import CodeChefCard from "../ui/CodeChefCard";

type GraphPoint = {
  date: string;
  rating: number;
};

type LeetCodeData = {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  contestRating: number;
  attendedContestsCount: number;
};

export default function CodeStats() {
  // ================= CODEFORCES =================
  const [cfGraph, setCfGraph] = useState<GraphPoint[]>([]);
  const [cfRating, setCfRating] = useState<number | null>(null);
  const [cfSolved, setCfSolved] = useState<number | null>(null);
  const [cfLastActive, setCfLastActive] = useState<string>("—");
  const [cfLoading, setCfLoading] = useState(true);

  // ================= CODECHEF =================
  const [ccLatest, setCcLatest] = useState<any>(null);
  const [ccGraph, setCcGraph] = useState<GraphPoint[]>([]);
  const [ccLoading, setCcLoading] = useState(true);

  // ================= LEETCODE =================
  const [lcGraph, setLcGraph] = useState<GraphPoint[]>([]);
  const [lcData, setLcData] = useState<LeetCodeData | null>(null);
  const [lcLoading, setLcLoading] = useState(true);

  // ================= FETCH CODEFORCES =================
  useEffect(() => {
    fetch("http://localhost:8081/api/codeforces/rating-history")
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.length === 0) return;

        const formatted = data.map((p: any) => ({
          date: new Date(p.contestTime).toLocaleDateString(),
          rating: p.rating,
        }));

        setCfGraph(formatted);
        setCfRating(data[data.length - 1].rating);
        setCfSolved(data.length);
        setCfLastActive(
          new Date(data[data.length - 1].contestTime).toLocaleString()
        );
      })
      .catch((err) => console.error(err))
      .finally(() => setCfLoading(false));
  }, []);

  // ================= FETCH CODECHEF LATEST =================
  useEffect(() => {
    fetch("http://localhost:8081/api/codechef/latest")
      .then((res) => res.json())
      .then((data) => setCcLatest(data))
      .catch((err) => console.error(err))
      .finally(() => setCcLoading(false));
  }, []);

  // ================= FETCH CODECHEF HISTORY =================
  useEffect(() => {
    fetch("http://localhost:8081/api/codechef/history")
      .then((res) => res.json())
      .then((data) => {
        if (!data || data.length === 0) return;

        const formatted = data.map((p: any) => ({
          date: new Date(p.contestDate).toLocaleDateString(),
          rating: p.rating,
        }));

        setCcGraph(formatted);
      })
      .catch((err) => console.error(err))
      .finally(() => setCcLoading(false));
  }, []);

  // ================= FETCH LEETCODE =================
  useEffect(() => {
    fetch("http://localhost:8081/api/leetcode/latest")
      .then((res) => res.json())
      .then((data) => setLcData(data))
      .catch((err) => console.error(err))
      .finally(() => setLcLoading(false));
  }, []);
useEffect(() => {
  fetch("http://localhost:8081/api/leetcode/contest-history")
    .then(res => res.json())
    .then(data => {
      const formatted = data.map((p: any) => ({
        date: new Date(p.contestDate).toLocaleDateString(),
        rating: p.rating,
      }));
      setLcGraph(formatted);
    });
}, []);
  return (
    <section id="codestats" className="py-24">
      
         <h2
  className="
    font-display
    text-3xl
    sm:text-4xl
    md:text-5xl
    lg:text-6xl
    font-bold
    mb-10
    text-center
    leading-tight
    break-words
  "
>
  <span className="text-foreground block">
    Competitive
  </span>

  <span className="text-gradient-sunset block">
    Programming Dashboard
  </span>
</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">

        <CodeforcesCard
          rating={cfRating}
          solved={cfSolved}
          lastActive={cfLastActive}
          graph={cfGraph}
          loading={cfLoading}
        />

        <LeetCodeCard
  totalSolved={lcData?.totalSolved ?? null}
  easySolved={lcData?.easySolved ?? null}
  mediumSolved={lcData?.mediumSolved ?? null}
  hardSolved={lcData?.hardSolved ?? null}
  contestRating={lcData?.contestRating ?? null}
  contests={lcData?.attendedContestsCount ?? null}
  graph={lcGraph}
  loading={lcLoading}
/>

        <CodeChefCard
          rating={ccLatest?.rating ?? null}
          stars={ccLatest?.stars ?? null}
          fullySolved={ccLatest?.fullySolved ?? null}
          partiallySolved={ccLatest?.partiallySolved ?? null}
          graph={ccGraph}
          loading={ccLoading}
        />

      </div>
    </section>
  );
}