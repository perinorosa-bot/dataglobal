// src/components/charts/WaffleChart.tsx
'use client'
import { motion } from 'framer-motion'
import type { WaffleData } from '@/types/infographic'

interface Props {
  data: WaffleData
  compact?: boolean
}

export function WaffleChart({ data, compact = false }: Props) {
  const cells = 100
  const grid = Array.from({ length: cells }, (_, i) => i)

  let filled = 0
  const cellColor = (index: number) => {
    let acc = 0
    for (const seg of data.segments) {
      acc += seg.value
      if (index < acc) return seg.color
    }
    return '#E2E2E2'
  }

  const size = compact ? 6 : 10
  const gap = compact ? 2 : 3

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(10, ${size}px)`, gap: `${gap}px` }}>
        {grid.map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: i * 0.005 }}
            style={{ width: size, height: size, background: cellColor(i) }}
          />
        ))}
      </div>
      {!compact && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          {data.segments.map((seg, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#3A3A3A' }}>
              <div style={{ width: 10, height: 10, background: seg.color }} />
              {seg.label} ({seg.value}%)
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
