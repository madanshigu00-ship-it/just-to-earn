import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Globe, Laptop, Smartphone, Tablet } from 'lucide-react';

const data7Days = [
  { date: 'Mon', clicks: 1200 },
  { date: 'Tue', clicks: 2100 },
  { date: 'Wed', clicks: 1800 },
  { date: 'Thu', clicks: 3400 },
  { date: 'Fri', clicks: 2900 },
  { date: 'Sat', clicks: 4200 },
  { date: 'Sun', clicks: 3800 },
];

const data30Days = [
  { date: 'Week 1', clicks: 14200 },
  { date: 'Week 2', clicks: 21800 },
  { date: 'Week 3', clicks: 28900 },
  { date: 'Week 4', clicks: 35400 },
];

const deviceData = [
  { name: 'Desktop', value: 58, color: '#a855f7' },
  { name: 'Mobile', value: 34, color: '#3b82f6' },
  { name: 'Tablet', value: 8, color: '#10b981' },
];

const countryData = [
  { country: 'United States', flag: '🇺🇸', clicks: '34,210', pct: 45 },
  { country: 'Germany', flag: '🇩🇪', clicks: '14,890', pct: 22 },
  { country: 'United Kingdom', flag: '🇬🇧', clicks: '9,430', pct: 15 },
  { country: 'India', flag: '🇮🇳', clicks: '6,120', pct: 10 },
  { country: 'Japan', flag: '🇯🇵', clicks: '4,200', pct: 8 },
];

export const AnalyticsChart: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d'>('7d');
  const chartData = timeframe === '7d' ? data7Days : data30Days;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Click Analytics */}
      <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Click Analytics</h3>
            <p className="text-xs text-zinc-400">Total traffic engagement across all short links</p>
          </div>
          <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setTimeframe('7d')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeframe === '7d'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Last 7 Days
            </button>
            <button
              onClick={() => setTimeframe('30d')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeframe === '30d'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Last 30 Days
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="clickGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#09090b',
                  borderColor: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Area
                type="monotone"
                dataKey="clicks"
                stroke="#a855f7"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#clickGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Device Analytics Donut Chart */}
      <div className="rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Device Analytics</h3>
          <p className="text-xs text-zinc-400">Distribution by device platform</p>
        </div>

        <div className="h-44 my-2 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={deviceData}
                innerRadius={55}
                outerRadius={75}
                paddingAngle={5}
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute text-center">
            <span className="text-2xl font-bold text-white">84.2K</span>
            <span className="block text-[10px] text-zinc-500 uppercase font-semibold">Total Clicks</span>
          </div>
        </div>

        <div className="space-y-2">
          {deviceData.map((d) => (
            <div key={d.name} className="flex items-center justify-between text-xs text-zinc-300">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                <span>{d.name}</span>
              </div>
              <span className="font-semibold">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Country Geographic Section */}
      <div className="lg:col-span-3 rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-semibold text-white">Country Analytics</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {countryData.map((item) => (
            <div key={item.country} className="p-4 rounded-xl bg-zinc-950/50 border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xl">{item.flag}</span>
                <span className="text-xs font-bold text-zinc-400">{item.clicks}</span>
              </div>
              <p className="text-xs font-medium text-zinc-200 truncate">{item.country}</p>
              <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-1.5 rounded-full"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};