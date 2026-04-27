// src/components/cards/InfoCard.tsx
'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Infographic } from '@/types/infographic'
import { HorizontalBar } from '@/components/charts/HorizontalBar'
import { AreaTimeline }   from '@/components/charts/AreaTimeline'
import { DonutChart }     from '@/components/charts/DonutChart'
import { WaffleChart }    from '@/components/charts/WaffleChart'
import { SlopeChart }     from '@/components/charts/SlopeChart'
import { BigNumber }      from '@/components/charts/BigNumber'

interface InfoCardProps {
  infographic: Infographic
  index?: number
  wide?: boolean
}

export function InfoCard({ infographic, index = 0, wide = false }: InfoCardProps) {
  const { id, title, subtitle, topic, chartType, data, source, publishedAt } = infographic

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      style={{ gridColumn: wide ? 'span 2' : 'span 1' }}
    >
      <Link href={`/infografico/${id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <article className="infocard">
          <div className="infocard-colorbar" style={{ background: topic.color }} />
          <div className="infocard-head">
            <div className="art-section" style={{ color: topic.color }}>{topic.name}</div>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '16px', fontWeight: 400, lineHeight: 1.25, color: 'var(--color-text-1)', marginBottom: '0.3rem' }}>
              {title}
            </h2>
            {subtitle && (
              <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '12px', color: 'var(--color-text-3)', fontWeight: 300, lineHeight: 1.5 }}>
                {subtitle}
              </p>
            )}
          </div>

          <div className="infocard-body">
            <ChartPreview chartType={chartType} data={data} color={topic.color} />
          </div>

          <div className="infocard-foot">
            <span className="infocard-source">{source}</span>
            <span className="infocard-open">Abrir →</span>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}

function ChartPreview({ chartType, data, color }: { chartType: string; data: any; color: string }) {
  switch (chartType) {
    case 'HORIZONTAL_BAR': return <HorizontalBar data={data} color={color} compact />
    case 'AREA_TIMELINE':  return <AreaTimeline  data={data} color={color} compact height={80} />
    case 'DONUT':          return <DonutChart    data={data} compact />
    case 'WAFFLE':         return <WaffleChart   data={data} compact />
    case 'SLOPE':          return <SlopeChart    data={data} color={color} compact />
    case 'BIG_NUMBER':     return <BigNumber     data={data} color={color} />
    case 'TREEMAP':        return <TreemapPreview data={data} color={color} />
    default:               return null
  }
}

function TreemapPreview({ data, color }: { data: any; color: string }) {
  const items = Array.isArray(data) ? data : (data[0]?.children ?? [])
  const total = items.reduce((s: number, i: any) => s + i.value, 0)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px', height: '72px', overflow: 'hidden' }}>
      {items.slice(0, 6).map((item: any, i: number) => (
        <div key={i} style={{
          background: item.color ?? color,
          flex: `${item.value / total} 0 0`,
          minWidth: '20px',
          opacity: 0.8 + (i * 0.03),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#fff', padding: '2px' }}>{item.value}%</span>
        </div>
      ))}
    </div>
  )
}
