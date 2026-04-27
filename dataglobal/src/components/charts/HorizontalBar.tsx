// src/components/charts/HorizontalBar.tsx
'use client'
import { motion } from 'framer-motion'
import type { HBarItem } from '@/types/infographic'

interface Props {
  data: HBarItem[]
  color?: string
  compact?: boolean
  showValues?: boolean
  maxItems?: number
}

export function HorizontalBar({ data, color = '#C8102E', compact = false, showValues = true, maxItems }: Props) {
  const items  = maxItems ? data.slice(0, maxItems) : data
  const maxVal = Math.max(...items.map(d => d.value))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '4px' : '6px' }}>
      {items.map((item, i) => (
        <div key={i} className="hbar-row" style={{ gridTemplateColumns: item.flag ? '18px 64px 1fr 52px' : '0px 64px 1fr 52px' }}>
          {item.flag && <span className="hbar-flag">{item.flag}</span>}
          <span className="hbar-label" style={{ fontSize: compact ? '11px' : '12px' }}>{item.label}</span>
          <div className="hbar-track">
            <motion.div
              className="hbar-fill"
              style={{ background: color }}
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / maxVal) * 100}%` }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          {showValues && (
            <span className="hbar-val" style={{ fontSize: compact ? '10px' : '11px' }}>
              {item.unit && item.unit.startsWith('$') ? item.unit : ''}
              {typeof item.value === 'number' ? item.value.toLocaleString('pt-BR') : item.value}
              {item.unit && !item.unit.startsWith('$') ? ` ${item.unit}` : ''}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
