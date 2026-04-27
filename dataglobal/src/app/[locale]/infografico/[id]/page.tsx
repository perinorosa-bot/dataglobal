// src/app/infografico/[id]/page.tsx
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'
import { ChartWrapper }  from '@/components/charts/ChartWrapper'
import { HorizontalBar } from '@/components/charts/HorizontalBar'
import { AreaTimeline }  from '@/components/charts/AreaTimeline'
import { DonutChart }    from '@/components/charts/DonutChart'
import { WaffleChart }   from '@/components/charts/WaffleChart'
import { SlopeChart }    from '@/components/charts/SlopeChart'
import { BigNumber }     from '@/components/charts/BigNumber'
import { ChoroplethMap } from '@/components/charts/ChoroplethMap'
import { InfoCard }      from '@/components/cards/InfoCard'
import { MOCK_INFOGRAPHICS } from '@/lib/mock-data'

interface Props { params: { id: string } }

export function generateStaticParams() {
  return MOCK_INFOGRAPHICS.map(i => ({ id: i.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const info = MOCK_INFOGRAPHICS.find(i => i.id === params.id)
  if (!info) return {}
  return {
    title: info.title,
    description: info.subtitle ?? undefined,
    openGraph: {
      title: info.title,
      description: info.subtitle ?? undefined,
      images: [{ url: `/api/og?id=${params.id}`, width: 1200, height: 630 }],
    },
  }
}

function renderChart(chartType: string, data: any, color: string, height = 380) {
  switch (chartType) {
    case 'HORIZONTAL_BAR': return <HorizontalBar data={data} color={color} />
    case 'AREA_TIMELINE':  return <AreaTimeline  data={data} color={color} height={height} />
    case 'DONUT':          return <DonutChart    data={data} size={200} />
    case 'WAFFLE':         return <WaffleChart   data={data} />
    case 'SLOPE':          return <SlopeChart    data={data} color={color} />
    case 'BIG_NUMBER':     return <BigNumber     data={data} color={color} />
    case 'CHOROPLETH':     return <ChoroplethMap data={data} color={color} height={380} />
    default: return <div style={{ padding: '2rem', color: '#AAAAAA', textAlign: 'center', fontFamily: 'var(--ff-mono)' }}>Visualização em desenvolvimento</div>
  }
}

function DataTable({ data }: { data: any }) {
  if (!Array.isArray(data)) return null
  const keys = Object.keys(data[0] ?? {})
  return (
    <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--ff-mono)', fontSize: '12px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #0A0A0A' }}>
            {keys.map(k => (
              <th key={k} style={{ padding: '6px 12px', textAlign: 'left', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '10px', color: '#767676' }}>
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row: any, i: number) => (
            <tr key={i} style={{ borderBottom: '1px solid #E2E2E2', background: i % 2 ? '#FAFAFA' : '#fff' }}>
              {keys.map(k => (
                <td key={k} style={{ padding: '7px 12px', color: '#3A3A3A' }}>{String(row[k] ?? '')}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function InfographicPage({ params }: Props) {
  const info = MOCK_INFOGRAPHICS.find(i => i.id === params.id)
  if (!info) notFound()

  const related = MOCK_INFOGRAPHICS
    .filter(i => i.topic.slug === info.topic.slug && i.id !== info.id)
    .slice(0, 3)

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip activePath={`/tema/${info.topic.slug}`} />

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Breadcrumb */}
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#AAAAAA', marginBottom: '1.5rem' }}>
          <a href="/" style={{ color: '#AAAAAA', textDecoration: 'none' }}>Início</a>
          {' → '}
          <a href={`/tema/${info.topic.slug}`} style={{ color: info.topic.color, textDecoration: 'none' }}>{info.topic.name}</a>
          {' → '}
          <span>{info.title.slice(0, 40)}…</span>
        </div>

        {/* Chart card */}
        <ChartWrapper
          title={info.title}
          subtitle={info.subtitle}
          source={info.source}
          sourceUrl={info.sourceUrl}
          topicColor={info.topic.color}
          topicName={info.topic.name}
          infographicId={info.id}
          data={Array.isArray(info.data) ? info.data as any : undefined}
        >
          {renderChart(info.chartType, info.data, info.topic.color)}
        </ChartWrapper>

        {/* Data table */}
        {Array.isArray(info.data) && (
          <>
            <div className="section-head" style={{ marginTop: '2rem' }}>
              <span className="section-label">Dados completos</span>
              <div className="section-rule" />
            </div>
            <DataTable data={info.data} />
          </>
        )}

        {/* Related */}
        {related.length > 0 && (
          <>
            <div className="section-head" style={{ marginTop: '2.5rem' }}>
              <span className="section-label">Relacionados</span>
              <div className="section-rule" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
              {related.map((rel, i) => (
                <InfoCard key={rel.id} infographic={rel} index={i} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  )
}
