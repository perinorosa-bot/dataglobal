// src/components/charts/WaffleChart.tsx
'use client'
import { motion } from 'framer-motion'
import type { WaffleData } from '@/types/infographic'

interface Props { data: WaffleData; compact?: boolean }

export function WaffleChart({ data, compact = false }: Props) {
  // Build flat array of 100 cells
  const cells: string[] = []
  const sorted = [...data.segments].sort((a, b) => a.value - b.value)
  let filled = 0
  for (const seg of sorted) {
    for (let i = 0; i < seg.value; i++) cells.push(seg.color)
    filled += seg.value
  }
  while (cells.length < 100) cells.push('#E2E2E2')

  return (
    <div>
      <div className="waffle-grid" style={{ marginBottom: '8px' }}>
        {cells.map((color, i) => (
          <motion.div
            key={i}
            className="waffle-cell"
            style={{ background: color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.004, duration: 0.2 }}
          />
        ))}
      </div>
      {!compact && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {data.segments.map((seg, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#3A3A3A' }}>
              <div style={{ width: '8px', height: '8px', background: seg.color }} />
              {seg.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}


// src/components/charts/SlopeChart.tsx
'use client'
import type { SlopeItem } from '@/types/infographic'

interface SlopeProps { data: SlopeItem[]; color?: string; compact?: boolean }

export function SlopeChart({ data, color = '#C8102E', compact = false }: SlopeProps) {
  return (
    <div>
      {!compact && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.5rem 0.75rem', marginBottom: '4px' }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA' }}>2014</span>
          <span />
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA' }}>2024</span>
        </div>
      )}
      {data.map((item, i) => {
        const up = item.after > item.before
        const delta = ((item.after - item.before) / item.before * 100).toFixed(0)
        return (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '0.5rem 0.75rem', alignItems: 'center', marginBottom: compact ? '5px' : '7px' }}>
            <div style={{ textAlign: 'right' }}>
              {item.flag && <span style={{ marginRight: '4px' }}>{item.flag}</span>}
              <span style={{ fontFamily: 'var(--ff-sans)', fontSize: compact ? '11px' : '12px', color: '#3A3A3A' }}>{item.name}</span>
            </div>
            <div style={{ height: '1px', background: up ? color : '#2A6B3C', opacity: 0.4 }} />
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: compact ? '10px' : '11px', fontWeight: 500, color: up ? color : '#2A6B3C' }}>
              {item.after}{item.unit ?? ''} {up ? '▲' : '▼'}
            </div>
          </div>
        )
      })}
    </div>
  )
}


// src/components/charts/BigNumber.tsx
'use client'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import type { BigNumberData } from '@/types/infographic'

interface BigNumProps { data: BigNumberData; color?: string }

export function BigNumber({ data, color = '#C8102E' }: BigNumProps) {
  return (
    <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{ fontFamily: 'var(--ff-display)', fontSize: '48px', fontWeight: 400, color, lineHeight: 1, marginBottom: '6px' }}
      >
        {data.value}
      </motion.div>
      {data.unit && (
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '12px', color: '#767676', marginBottom: '6px' }}>
          {data.unit}
        </div>
      )}
      <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '12px', color: '#3A3A3A', lineHeight: 1.5, fontStyle: 'italic', maxWidth: '240px', margin: '0 auto' }}>
        {data.context}
      </div>
    </div>
  )
}


// src/components/charts/StackedBar.tsx
'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { StackedBarItem } from '@/types/infographic'
import { CHART_PALETTES } from '@/lib/colors'

interface StackedBarProps {
  data: StackedBarItem[]
  keys: string[]
  compact?: boolean
  height?: number
}

export function StackedBar({ data, keys, compact = false, height = 200 }: StackedBarProps) {
  const palette = CHART_PALETTES.default
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: compact ? -20 : 0 }}>
        {!compact && <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" vertical={false} />}
        <XAxis dataKey="label" tick={{ fontFamily: 'var(--ff-mono)', fontSize: 9, fill: '#AAAAAA' }} tickLine={false} axisLine={false} />
        {!compact && <YAxis tick={{ fontFamily: 'var(--ff-mono)', fontSize: 9, fill: '#AAAAAA' }} tickLine={false} axisLine={false} />}
        <Tooltip contentStyle={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', border: '1px solid #E2E2E2' }} />
        {keys.map((key, i) => (
          <Bar key={key} dataKey={key} stackId="a" fill={palette[i % palette.length]} animationDuration={800} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}


// src/components/charts/BubbleChart.tsx
'use client'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts'
import type { BubbleItem } from '@/types/infographic'

interface BubbleProps { data: BubbleItem[]; compact?: boolean; height?: number }

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{ background: '#fff', border: '1px solid #E2E2E2', padding: '8px 12px', fontFamily: 'var(--ff-mono)', fontSize: '11px' }}>
      <div style={{ fontWeight: 500 }}>{d.flag} {d.name}</div>
      <div style={{ color: '#767676' }}>x: {d.x} · y: {d.y} · z: {d.z}</div>
    </div>
  )
}

export function BubbleChart({ data, compact = false, height = 200 }: BubbleProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ScatterChart margin={{ top: 8, right: 8, bottom: 0, left: compact ? -20 : 0 }}>
        {!compact && <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />}
        <XAxis dataKey="x" type="number" tick={{ fontFamily: 'var(--ff-mono)', fontSize: 9, fill: '#AAAAAA' }} tickLine={false} axisLine={false} />
        <YAxis dataKey="y" type="number" tick={{ fontFamily: 'var(--ff-mono)', fontSize: 9, fill: '#AAAAAA' }} tickLine={false} axisLine={false} />
        <ZAxis dataKey="z" range={[60, 600]} />
        <Tooltip content={<CustomTooltip />} />
        <Scatter data={data} fill="#C8102E" fillOpacity={0.6} />
      </ScatterChart>
    </ResponsiveContainer>
  )
}
