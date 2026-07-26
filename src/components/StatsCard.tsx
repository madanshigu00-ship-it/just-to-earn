import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Link2, MousePointerClick, Globe2, Percent } from 'lucide-react';
import { StatItem } from '../types/dashboard';

export const StatsCard: React.FC<StatItem> = ({ title, value, change, isPositive, type }) => {
  const getIcon = () => {
    switch (type) {
      case 'links':
        return <Link2 className="w-5 h-5 text-purple-400" />;
      case 'clicks':
        return <MousePointerClick className="w-5 h-5 text-blue-400" />;
      case 'countries':
        return <Globe2 className="w-5 h-5 text-emerald-400" />;
      case 'conversion':
        return <Percent className="w-5 h-5 text-amber-400" />;
    }
  };

  const getGradient = () => {
    switch (type) {
      case 'links':
        return 'from-purple-500/10 via-indigo-500/5 to-transparent border-purple-500/20';
      case 'clicks':
        return 'from-blue-500/10 via-cyan-500/5 to-transparent border-blue-500/20';
      case 'countries':
        return 'from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-500/20';
      case 'conversion':
        return 'from-amber-500/10 via-orange-500/5 to-transparent border-amber-500/20';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${getGradient()} bg-zinc-900/40 p-6 backdrop-blur-xl shadow-xl`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {title}
        </span>
        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
          {getIcon()}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-3xl font-bold tracking-tight text-white">{value}</h3>
        <div
          className={`flex items-center gap-1 text-xs font-semibold ${
            isPositive ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{change}</span>
        </div>
      </div>
    </motion.div>
  );
};