// src/app/explorar/page.tsx
'use client'
import { useState, useMemo } from 'react'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'
import { InfoCard } from '@/components/cards/InfoCard'
import { MOCK_INFOGRAPHICS, TOPICS } from '@/lib/mock-data'
import type { ChartType } from '@/types/infographic'

const CHART_TYPE_LABELS: Record<ChartType, string> = {
  HORIZONTAL_BAR: 'Barras horizontais',
  AREA_TIMELINE:  'Série temporal',
  DONUT:          'Donut / pizza',
  TREEMAP:        'Treemap',
  CHOROPLETH:     'Mapa coroplético',
  BUBBLE:         'Bubble / scatter',
  STACKED_BAR:    'Barras empilhadas',
  WAFFLE:         'Waffle',
  SLOPE:          'Slope (antes/depois)',
  BIG_NUMBER:     'Big number',
}

export default function ExplorarPage() {
  const [query,     setQuery]     = useState('')
  const [topicSlug, setTopicSlug] = useState('')
  const [chartType, setChartType] = useState('')

  const results = useMemo(() => {
    return MOCK_INFOGRAPHICS.filter(info => {
      const matchQ = !query || info.title.toLowerCase().includes(query.toLowerCase()) || info.subtitle?.toLowerCase().includes(query.toLowerCase())
      const matchT = !topicSlug || info.topic.slug === topicSlug
      const matchC = !chartType || info.chartType === chartType
      return matchQ && matchT && matchC
    })
  }, [query, topicSlug, chartType])

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip activePath="/explorar" />

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* Search bar */}
        <div style={{ padding: '2rem 0 1.5rem' }}>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar infográficos…"
              style={{
                width: '100%', fontFamily: 'var(--ff-serif)', fontSize: '22px', fontWeight: 400,
                border: 'none', borderBottom: '2px solid #0A0A0A', background: 'transparent',
                padding: '0.5rem 2rem 0.5rem 0', outline: 'none', color: '#0A0A0A',
              }}
            />
            <span style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#AAAAAA', letterSpacing: '0.1em' }}>
              ⌘K
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '2rem' }}>

          {/* Filters sidebar */}
          <aside>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#767676', marginBottom: '0.75rem', borderBottom: '1px solid #E2E2E2', paddingBottom: '0.5rem' }}>
              Temas
            </div>
            {[{ id: '', slug: '', name: 'Todos os temas', color: '#0A0A0A' }, ...TOPICS].map(topic => (
              <button
                key={topic.slug}
                onClick={() => setTopicSlug(topic.slug)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  fontFamily: 'var(--ff-sans)', fontSize: '13px',
                  color: topicSlug === topic.slug ? (topic.color || '#0A0A0A') : '#3A3A3A',
                  fontWeight: topicSlug === topic.slug ? 600 : 400,
                  background: 'none', border: 'none', padding: '5px 0', cursor: 'pointer',
                  borderLeft: topicSlug === topic.slug ? `3px solid ${topic.color || '#0A0A0A'}` : '3px solid transparent',
                  paddingLeft: '8px',
                }}
              >
                {topic.name}
              </button>
            ))}

            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#767676', margin: '1.5rem 0 0.75rem', borderBottom: '1px solid #E2E2E2', paddingBottom: '0.5rem' }}>
              Tipo de gráfico
            </div>
            {[{ value: '', label: 'Todos os tipos' }, ...Object.entries(CHART_TYPE_LABELS).map(([v, l]) => ({ value: v, label: l }))].map(opt => (
              <button
                key={opt.value}
                onClick={() => setChartType(opt.value)}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  fontFamily: 'var(--ff-sans)', fontSize: '12px',
                  color: chartType === opt.value ? '#C8102E' : '#3A3A3A',
                  fontWeight: chartType === opt.value ? 600 : 400,
                  background: 'none', border: 'none', padding: '4px 0 4px 8px',
                  borderLeft: chartType === opt.value ? '3px solid #C8102E' : '3px solid transparent',
                  cursor: 'pointer',
                }}
              >
                {opt.label}
              </button>
            ))}
          </aside>

          {/* Results */}
          <main>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', color: '#767676', letterSpacing: '0.08em' }}>
                {results.length} infográfico{results.length !== 1 ? 's' : ''}
              </div>
            </div>

            {results.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: '#AAAAAA' }}>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '24px', marginBottom: '0.5rem' }}>Sem resultados</div>
                <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '14px' }}>Tente outros termos ou remova os filtros.</div>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
                {results.map((info, i) => (
                  <InfoCard key={info.id} infographic={info} index={i} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </>
  )
}
