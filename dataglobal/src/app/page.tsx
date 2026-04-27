// src/app/page.tsx
import { TopBar, Masthead, NavStrip, Ticker, Footer } from '@/components/layout/Navbar'
import { HeroBanner } from '@/components/layout/HeroBanner'
import { ThemesGrid }   from '@/components/themes/ThemesGrid'
import { InfoCard }     from '@/components/cards/InfoCard'
import { HorizontalBar } from '@/components/charts/HorizontalBar'
import { AreaTimeline }  from '@/components/charts/AreaTimeline'
import { DonutChart }    from '@/components/charts/DonutChart'
import { WaffleChart }   from '@/components/charts/WaffleChart'
import { BigNumber }     from '@/components/charts/BigNumber'
import { MOCK_INFOGRAPHICS, TOPICS } from '@/lib/mock-data'

export const revalidate = 3600

export default function HomePage() {
  const featured    = MOCK_INFOGRAPHICS.filter(i => i.featured)
  const recent      = MOCK_INFOGRAPHICS.filter(i => !i.featured).slice(0, 8)
  const heroMain    = featured[0]
  const heroCenter  = featured[1]
  const heroCenter2 = featured[2]
  const topicsWithCount = TOPICS.map(t => ({
    ...t,
    count: MOCK_INFOGRAPHICS.filter(i => i.topic.slug === t.slug).length,
  })) as any[]

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip activePath="/" />
      <HeroBanner />
      <Ticker />

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', gap: 0, alignItems: 'stretch', borderBottom: '1px solid #E2E2E2', paddingBottom: '1.5rem', marginBottom: '0' }}>
          <div style={{ paddingTop: '1.1rem' }}>
            <div className="section-head red" style={{ marginBottom: '1rem' }}>
              <span className="section-label red">Em destaque</span>
              <div className="section-rule" />
              <a href="/explorar" className="section-more">Ver todos →</a>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 260px', gap: 0, borderBottom: '1px solid #E2E2E2', paddingBottom: '1.5rem', marginBottom: 0 }}>
          {/* Main hero */}
          <div style={{ borderRight: '1px solid #E2E2E2', paddingRight: '1.5rem', paddingTop: '1.25rem' }}>
            <div className="art-section" style={{ color: heroMain.topic.color }}>{heroMain.topic.name}</div>
            <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: '30px', fontWeight: 400, lineHeight: 1.12, color: '#0A0A0A', marginBottom: '0.5rem', cursor: 'pointer' }}>
              {heroMain.title}
            </h1>
            <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '14px', color: '#444', fontWeight: 300, lineHeight: 1.6, marginBottom: '1.25rem' }}>
              {heroMain.subtitle}
            </p>

            {/* Big stat */}
            <div style={{ borderTop: '3px solid #C8102E', paddingTop: '1rem', marginBottom: '1rem' }}>
              <div style={{ fontFamily: 'var(--ff-display)', fontSize: '52px', color: '#C8102E', lineHeight: 1, marginBottom: '4px' }}>$2,3 tri</div>
              <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '13px', fontStyle: 'italic', color: '#444', maxWidth: '260px', lineHeight: 1.4 }}>
                gasto militar mundial em 2024 — maior valor desde o fim da Guerra Fria
              </div>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', marginTop: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                SIPRI Military Expenditure Database, 2025
              </div>
            </div>

            <HorizontalBar
              data={heroMain.data as any}
              color={heroMain.topic.color}
              compact
              maxItems={5}
            />

            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: '#AAAAAA', marginTop: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Fonte: <strong style={{ color: '#767676' }}>SIPRI</strong> · 24 mar. 2026
            </div>
          </div>

          {/* Center col */}
          <div style={{ borderRight: '1px solid #E2E2E2', padding: '1.25rem 1.5rem 0' }}>
            <div className="art-section" style={{ color: heroCenter.topic.color }}>{heroCenter.topic.name}</div>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 400, lineHeight: 1.15, marginBottom: '0.45rem', cursor: 'pointer' }}>
              {heroCenter.title}
            </h2>
            <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '12.5px', color: '#767676', fontWeight: 300, lineHeight: 1.55, marginBottom: '0.75rem' }}>
              {heroCenter.subtitle}
            </p>
            <AreaTimeline data={heroCenter.data as any} color={heroCenter.topic.color} height={110} compact />

            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: '#AAAAAA', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1.25rem' }}>
              Fonte: <strong style={{ color: '#767676' }}>NASA GISS</strong>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #E2E2E2', margin: '0 0 1rem' }} />

            <div className="art-section" style={{ color: '#8B1A1A' }}>Economia &amp; Poder</div>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '17px', fontWeight: 700, lineHeight: 1.25, marginBottom: '0.4rem', cursor: 'pointer' }}>
              O 1% mais rico tem quase metade da riqueza do planeta
            </h2>
            <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '12px', color: '#767676', fontWeight: 300, lineHeight: 1.5, marginBottom: '0.75rem' }}>
              Em 2024, o percentil mais abastado concentrava 45,6% de toda a riqueza privada global.
            </p>
            <WaffleChart data={{ total: 100, segments: [{ label: 'Top 1%', value: 1, color: '#8B1A1A' }, { label: 'Top 10%', value: 9, color: '#D4A843' }, { label: '90% restantes', value: 90, color: '#E2E2E2' }] }} compact />
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: '#AAAAAA', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Fonte: <strong style={{ color: '#767676' }}>World Inequality Report</strong>
            </div>
          </div>

          {/* Aside */}
          <div style={{ padding: '1.25rem 0 0 1.5rem' }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#AAAAAA', marginBottom: '0.5rem' }}>Mais lidos</div>
            {MOCK_INFOGRAPHICS.slice(4, 9).map((info, i) => (
              <div key={info.id} style={{ padding: '0.85rem 0', borderBottom: i < 4 ? '1px solid #E2E2E2' : 'none' }}>
                <div className="art-section" style={{ color: info.topic.color, fontSize: '8.5px', marginBottom: '4px' }}>{info.topic.name}</div>
                <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '13.5px', fontWeight: 700, lineHeight: 1.3, color: '#0A0A0A', marginBottom: '3px', cursor: 'pointer' }}>
                  {info.title}
                </div>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {info.source}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── THEMES ───────────────────────────────────────────────────── */}
        <div style={{ paddingTop: '1.5rem' }}>
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <span className="section-label">Navegar por tema</span>
            <div className="section-rule" />
          </div>
          <ThemesGrid topics={topicsWithCount} />
        </div>

        {/* ── LATEST ───────────────────────────────────────────────────── */}
        <div className="section-head" style={{ marginBottom: '1rem' }}>
          <span className="section-label">Últimas publicações</span>
          <div className="section-rule" />
          <a href="/explorar" className="section-more">Explorar todos →</a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '1.5rem' }}>
          {recent.slice(0, 6).map((info, i) => (
            <InfoCard key={info.id} infographic={info} index={i} />
          ))}
        </div>

        {/* ── BIG NUMBERS ROW ──────────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid #E2E2E2', marginTop: '1rem', paddingTop: '1.25rem', marginBottom: '2rem' }}>
          {[
            { color: '#2A6B3C', label: 'Terra', title: 'Fome cresce pelo 5º ano consecutivo', value: '733 mi', source: 'FAO / WFP' },
            { color: '#1A4F8A', label: 'Futuros Públicos', title: 'Sem acesso a água potável segura', value: '2,2 bi', source: 'WHO/UNICEF' },
            { color: '#0A0A0A', label: 'Poder Corp.', title: 'Perdidos por evasão fiscal/ano', value: '$733 bi', source: 'Tax Justice Network' },
            { color: '#C8102E', label: 'Guerra', title: 'Deslocados forçados — recorde', value: '120 mi', source: 'UNHCR 2024' },
          ].map((item, i) => (
            <div key={i} style={{ padding: '0 1.25rem', borderRight: i < 3 ? '1px solid #E2E2E2' : 'none', paddingLeft: i === 0 ? 0 : '1.25rem' }}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: item.color, marginBottom: '6px' }}>
                {item.label}
              </div>
              <div style={{ fontFamily: 'var(--ff-display)', fontSize: '34px', color: item.color, lineHeight: 1, marginBottom: '4px' }}>{item.value}</div>
              <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '13px', fontStyle: 'italic', color: '#444', lineHeight: 1.35, marginBottom: '4px' }}>{item.title}</div>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.source}</div>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </>
  )
}
