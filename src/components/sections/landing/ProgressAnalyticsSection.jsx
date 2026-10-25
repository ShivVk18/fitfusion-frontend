import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../../ui/Badge';
import { useTheme } from '../../../contexts/ThemeContext';
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import { TrendingDown, ShieldCheck, Flame } from 'lucide-react';

const sampleData = [
  { day: 'Mon', weight: 78.5, recovery: 85 },
  { day: 'Tue', weight: 78.2, recovery: 90 },
  { day: 'Wed', weight: 77.9, recovery: 82 },
  { day: 'Thu', weight: 77.6, recovery: 88 },
  { day: 'Fri', weight: 77.4, recovery: 92 },
  { day: 'Sat', weight: 77.1, recovery: 87 },
  { day: 'Sun', weight: 76.8, recovery: 95 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{ backgroundColor: '#171717', border: '1px solid #333333' }} className="rounded-2xl px-4 py-3 shadow-xl text-xs font-body space-y-1">
      <p className="font-bold text-[#A3927D] uppercase tracking-wider">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-[#E5E5E5]">
          <span className="text-[#7B6A58]">{p.name}:</span>{' '}
          <span className="font-bold">{p.value} {p.name === 'Weight' ? 'kg' : '%'}</span>
        </p>
      ))}
    </div>
  );
};

export const ProgressAnalyticsSection = () => {
  const { isDark } = useTheme();

  const bg = isDark ? '#0D0D0D' : '#FFFFFF';
  const cardBg = isDark ? '#111111' : '#FFFFFF';
  const statBg = isDark ? '#111111' : '#FFFFFF';
  const borderColor = isDark ? '#1F1F1F' : '#E8E6E2';
  const pillBg = isDark ? '#1A1A1A' : '#F7F6F3';
  const pillBorder = isDark ? '#2A2A2A' : '#E8E6E2';
  const axisColor = isDark ? '#555555' : '#A3A3A3';
  const gridColor = isDark ? '#1F1F1F' : '#F0EEEA';
  const headingColor = isDark ? '#FFFFFF' : '#171717';
  const subColor = isDark ? '#A3A3A3' : '#6B6B6B';

  return (
    <section id="dashboard" style={{ backgroundColor: bg }} className="py-24 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <Badge variant="accent">Data Visualizer</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-heading" style={{ color: headingColor }}>
            Live metrics &amp; visual progress charts.
          </h2>
          <p className="text-sm font-body leading-relaxed" style={{ color: subColor }}>
            Every workout and check-in builds your visual progress dashboard. Watch your trends move in real-time.
          </p>
        </motion.div>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { icon: TrendingDown, label: 'Weight Loss', value: '–1.7 kg', sub: 'This week', color: '#6E7F64' },
            { icon: ShieldCheck, label: 'Avg Recovery', value: '88 / 100', sub: '7-day average', color: '#7B6A58' },
            { icon: Flame, label: 'Active Streak', value: '14 Days', sub: 'Current streak', color: '#8C6A66' },
          ].map(({ icon: Icon, label, value, sub, color }) => (
            <div
              key={label}
              className="flex items-center gap-4 px-5 py-4 rounded-2xl"
              style={{ backgroundColor: statBg, border: `1px solid ${borderColor}` }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}18` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <div>
                <p className="text-lg font-bold font-heading leading-none" style={{ color: headingColor }}>{value}</p>
                <p className="text-[11px] font-body mt-0.5" style={{ color: subColor }}>{label} · {sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Chart card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="rounded-3xl p-6 md:p-8 space-y-6"
          style={{ backgroundColor: cardBg, border: `1px solid ${borderColor}` }}
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-base font-bold font-heading" style={{ color: headingColor }}>
                Body Mass &amp; Recovery Velocity
              </h3>
              <p className="text-xs font-body mt-0.5" style={{ color: subColor }}>
                Visual trend based on your historical log entries
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-body" style={{ color: subColor }}>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: '#7B6A58' }} />
                Weight (kg)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: '#6E7F64' }} />
                Recovery %
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sampleData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                style={{ backgroundColor: cardBg }}
              >
                <defs>
                  <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B6A58" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7B6A58" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="recoveryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6E7F64" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#6E7F64" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="day"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: axisColor, fontFamily: 'Satoshi, sans-serif' }}
                />
                <YAxis
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: axisColor, fontFamily: 'Satoshi, sans-serif' }}
                  domain={['dataMin - 1', 'dataMax + 2']}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#7B6A58', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area
                  type="monotone"
                  dataKey="weight"
                  name="Weight"
                  stroke="#7B6A58"
                  fill="url(#weightGrad)"
                  strokeWidth={2.5}
                  dot={{ fill: '#7B6A58', strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 5, fill: '#7B6A58', strokeWidth: 0 }}
                />
                <Area
                  type="monotone"
                  dataKey="recovery"
                  name="Recovery"
                  stroke="#6E7F64"
                  fill="url(#recoveryGrad)"
                  strokeWidth={2}
                  dot={{ fill: '#6E7F64', strokeWidth: 0, r: 3 }}
                  activeDot={{ r: 5, fill: '#6E7F64', strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProgressAnalyticsSection;
