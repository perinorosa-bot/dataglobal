// src/components/charts/AreaTimeline.tsx
'use client'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { TimelinePoint } from '@/types/infographic'
import { hexToRgba } from '@/lib/colors'

interface Props {
  data: TimelinePoint[]
  color?: string
  compact?: boolean
  height?: number
  unit?: string
}

const CustomTooltip = ({ active, payload, label, unit }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#fff', border: '1px solid #E2E2E2', padding: '8px 12px', fontFamily: 'var(--ff-mono)', fontSize: '11px' }}>
      <div style={{ color: '#767676', marginBottom: '2px' }}>{label}</div>
      <div style={{ color: '#0A0A0A', fontWeight: 500 }}>
        {payload[0].value}{unit ? ` ${unit}` : ''}
      </div>
    </div>
  )
}

export function AreaTimeline({ data, color = '#C8102E', compact = false, height = 140, unit }: Props) {
  const fillColor = hexToRgba(color, 0.07)

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: compact ? -20 : 0 }}>
        <defs>
          <linearGradient id={`fill-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.12} />
            <stop offset="95%" stopColor={color} stopOpacity={0.01} />
          </linearGradient>
        </defs>
        {!compact && <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />}
        <XAxis
          dataKey="year"
          tick={{ fontFamily: 'var(--ff-mono)', fontSize: compact ? 8 : 10, fill: '#AAAAAA' }}
          tickLine={false}
          axisLine={false}
          interval="preserveStartEnd"
        />
        {!compact && (
          <YAxis
            tick={{ fontFamily: 'var(--ff-mono)', fontSize: 9, fill: '#AAAAAA' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => unit ? `${v}${unit}` : String(v)}
          />
        )}
        <Tooltip content={<CustomTooltip unit={unit} />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={compact ? 1.5 : 2}
          fill={`url(#fill-${color.replace('#','')})`}
          dot={false}
          activeDot={{ r: 4, fill: color, stroke: '#fff', strokeWidth: 2 }}
          animationDuration={1200}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
