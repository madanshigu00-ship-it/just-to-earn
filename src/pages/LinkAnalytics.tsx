import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import api from "@/services/api";
import { Card } from "@/components/ui/Card";

interface AnalyticsData {
  summary: {
    totalClicks: number;
    uniqueVisitors: number;
    earnings: number;
    cpm: number;
    shortCode: string;
    originalUrl: string;
  };
  clicksByDay: { date: string; clicks: number }[];
  devices: { name: string; value: number }[];
  browsers: { name: string; value: number }[];
  operatingSystems: { name: string; value: number }[];
  countries: { name: string; value: number }[];
  referrers: { name: string; value: number }[];
  recentActivity: any[];
}

const tooltipStyle = { background: "#0d0d10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 };

function MiniBarChart({ title, data }: { title: string; data: { name: string; value: number }[] }) {
  return (
    <Card>
      <h2 className="mb-4 font-medium">{title}</h2>
      {data.length ? (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={12} />
            <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="py-10 text-center text-sm text-white/40">No data yet.</p>
      )}
    </Card>
  );
}

export default function LinkAnalytics() {
  const { id } = useParams();
  const { data, isLoading } = useQuery<AnalyticsData>({
    queryKey: ["link-analytics", id],
    queryFn: async () => (await api.get(`/analytics/${id}`)).data,
    enabled: Boolean(id),
  });

  if (isLoading) return <p className="text-sm text-white/50">Loading analytics…</p>;
  if (!data) return <p className="text-sm text-white/50">No analytics found for this link.</p>;

  return (
    <div className="text-white">
      <Link to="/dashboard/links" className="mb-4 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
        <ArrowLeft size={16} /> Back to My Links
      </Link>

      <h1 className="font-display text-2xl font-semibold">/{data.summary.shortCode}</h1>
      <p className="mt-1 truncate text-sm text-white/50">{data.summary.originalUrl}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <span className="text-sm text-white/50">Total clicks</span>
          <div className="mt-2 text-3xl font-semibold">{data.summary.totalClicks}</div>
        </Card>
        <Card>
          <span className="text-sm text-white/50">Unique visitors</span>
          <div className="mt-2 text-3xl font-semibold">{data.summary.uniqueVisitors}</div>
        </Card>
        <Card>
          <span className="text-sm text-white/50">Earnings</span>
          <div className="mt-2 text-3xl font-semibold">${data.summary.earnings.toFixed(4)}</div>
        </Card>
        <Card>
          <span className="text-sm text-white/50">CPM</span>
          <div className="mt-2 text-3xl font-semibold">${data.summary.cpm.toFixed(2)}</div>
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="mb-4 font-medium">Clicks — last 14 days</h2>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data.clicksByDay}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="date"
              stroke="rgba(255,255,255,0.4)"
              fontSize={11}
              tickFormatter={(d) => d.slice(5)}
            />
            <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="clicks" stroke="#22c55e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="mt-4 grid gap-4 md:grid-cols-3 xl:grid-cols-4">
        <MiniBarChart title="Devices" data={data.devices} />
        <MiniBarChart title="Browsers" data={data.browsers} />
        <MiniBarChart title="Operating systems" data={data.operatingSystems} />
        <MiniBarChart title="Countries" data={data.countries} />
      </div>

      <Card className="mt-4">
        <h2 className="mb-4 font-medium">Referrers</h2>
        {data.referrers.length ? (
          <ul className="space-y-2 text-sm">
            {data.referrers.map((r) => (
              <li key={r.name} className="flex items-center justify-between text-white/60">
                <span className="truncate">{r.name}</span>
                <span>{r.value}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-white/40">No referrer data yet.</p>
        )}
      </Card>
    </div>
  );
}
