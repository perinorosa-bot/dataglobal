// src/components/charts/DonutChart.tsx
'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { DonutItem } from '@/types/infographic'

interface Props {
  data: DonutItem[]
  compact?: boolean
  size?: number
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{ background: '#fff', border: '1px solid #E2E2E2', padding: '8px 12px', fontFamily: 'var(--ff-mono)', fontSize: '11px' }}>
      <div style={{ fontWeight: 500 }}>{d.flag} {d.name}</div>
      <div style={{ color: '#767676' }}>{d.value}%</div>
    </div>
  )
}

export function DonutChart({ data, compact = false, size = 110 }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
      <div style={{ width: size, height: size, flexShrink: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={compact ? '55%' : '60%'}
              outerRadius={compact ? '80%' : '85%'}
              dataKey="value"
              animationBegin={0}
              animationDuration={800}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ flex: 1 }}>
        {data.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '3px 0', borderBottom: i < data.length - 1 ? '1px solid #E2E2E2' : 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: compact ? '11px' : '12px', color: '#3A3A3A' }}>
              <div style={{ width: '8px', height: '8px', background: item.color, flexShrink: 0 }} />
              {item.flag && <span>{item.flag}</span>}
              {item.name}
            </div>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#767676' }}>{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
