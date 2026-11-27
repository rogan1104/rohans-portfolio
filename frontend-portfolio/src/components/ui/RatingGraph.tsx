import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type GraphPoint = {
  rating: number;
};

export default function RatingGraph({
  data,
  color,
}: {
  data: GraphPoint[];
  color: string;
}) {
  return (
    <div className="mt-6 h-44">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis hide />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              border: "1px solid #334155",
              fontSize: "12px",
            }}
          />
          <Line
            type="monotone"
            dataKey="rating"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}