import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Project A", reviews: 12 },
  { name: "Project B", reviews: 8 },
  { name: "Project C", reviews: 15 },
];

export default function AdminAnalytics() {
  return (
    <div className="p-6 border rounded-xl">
      <h3 className="text-lg font-semibold mb-4">Peer Review Activity</h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="reviews" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}