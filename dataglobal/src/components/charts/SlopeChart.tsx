// src/components/charts/SlopeChart.tsx
'use client'
import type { SlopeItem } from '@/types/infographic'

interface Props {
  data: SlopeItem[]
  color?: string
  compact?: boolean
  labelBefore?: string
  labelAfter?: string
}

export function SlopeChart({ data, color = '#C8102E', compact = false, labelBefore = 'Antes', labelAfter = 'Depois' }: Props) {
  const allValues = data.flatMap(d => [d.before, d.after])
  const min = Math.min(...allValues)
  const max = Math.max(...allValues)
  const range = max - min || 1
  const height = compact ? 80 : 200

  const toY = (v: number) => ((max - v) / range) * height

  return (
    <div style={{ fontFamily: 'var(--ff-mono)', fontSize: compact ? '10px' : '12px' }}>
      {!compact && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#767676', fontSize: '11px' }}>
          <span>{labelBefore}</span>
          <span>{labelAfter}</span>
        </div>
      )}
      <svg width="100%" height={height + (compact ? 0 : 20)} viewBox={`0 0 200 ${height + 20}`} preserveAspectRatio="none">
        {data.map((item, i) => {
          const y1 = toY(item.before)
          const y2 = toY(item.after)
          const up = item.after > item.before
          const lineColor = up ? color : '#767676'
          return (
            <g key={i}>
              <line x1="40" y1={y1} x2="160" y2={y2} stroke={lineColor} strokeWidth="1.5" />
              <circle cx="40" cy={y1} r="3" fill={lineColor} />
              <circle cx="160" cy={y2} r="3" fill={lineColor} />
              {!compact && (
                <>
                  <text x="35" y={y1 + 4} textAnchor="end" fontSize="9" fill="#3A3A3A">{item.before}{item.unit}</text>
                  <text x="165" y={y2 + 4} textAnchor="start" fontSize="9" fill="#3A3A3A">{item.after}{item.unit}</text>
                </>
              )}
            </g>
          )
        })}
      </svg>
      {!compact && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px' }}>
          {data.map((item, i) => {
            const delta = item.after - item.before
            const up = delta > 0
            return (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#3A3A3A' }}>{item.flag} {item.name}</span>
                <span style={{ color: up ? color : '#767676' }}>{up ? '+' : ''}{delta.toFixed(1)}{item.unit}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
