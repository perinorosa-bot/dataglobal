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
        <div className="section-head" style={{ marginBottom: '0' }}>
          <span className="section-label">Em destaque</span>
          <div className="section-rule" />
          <a href="/explorar" className="section-more">Ver todos →</a>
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

        {/* ── FOTO EDITORIAL ───────────────────────────────────────────── */}
        <div style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid #E2E2E2' }}>
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <span className="section-label">Reportagens</span>
            <div className="section-rule" />
            <a href="/explorar" className="section-more">Ver todas →</a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', gap: '1px', background: '#E2E2E2' }}>
            {/* Card principal — grande */}
            <div style={{ background: '#fff', position: 'relative', cursor: 'pointer' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '280px' }}>
                {/* Colagem editorial: gastos militares */}
                <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <defs>
                    <pattern id="hatch-rep1" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#1e1e1e" strokeWidth="0.9"/>
                    </pattern>
                    <pattern id="dots-rep1" patternUnits="userSpaceOnUse" width="8" height="8">
                      <circle cx="4" cy="4" r="1.1" fill="#252525" opacity="0.7"/>
                    </pattern>
                  </defs>
                  <rect width="600" height="280" fill="#0A0A0A"/>
                  <rect width="600" height="280" fill="url(#dots-rep1)" opacity="0.5"/>
                  {/* Fragmentos de mapa — fundo */}
                  <path d="M 0 80 Q 30 60 65 72 Q 95 55 125 70 Q 145 80 138 98 Q 110 115 75 108 Q 35 118 10 100 Z" fill="#161616" stroke="#222" strokeWidth="1"/>
                  <path d="M 135 65 Q 168 48 195 62 Q 215 68 220 84 Q 215 102 196 110 Q 168 118 148 104 Q 128 88 135 65 Z" fill="#141414" stroke="#1e1e1e" strokeWidth="1"/>
                  <path d="M 225 72 Q 255 58 278 70 Q 294 80 290 96 Q 272 112 248 106 Q 226 96 225 72 Z" fill="#161616" stroke="#222" strokeWidth="1"/>
                  <path d="M 20 125 Q 58 112 82 124 Q 100 136 94 152 Q 70 168 40 158 Q 16 146 20 125 Z" fill="#141414" stroke="#1e1e1e" strokeWidth="1"/>
                  <path d="M 90 118 Q 128 104 155 120 Q 172 134 164 152 Q 140 168 112 156 Q 88 142 90 118 Z" fill="#161616" stroke="#222" strokeWidth="1"/>
                  {/* Gráfico de barras — gastos militares por país */}
                  <line x1="310" y1="260" x2="590" y2="260" stroke="#2a2a2a" strokeWidth="1.5"/>
                  {/* Barras pequenas — outros países */}
                  <rect x="320" y="218" width="22" height="42" fill="#2a2a2a"/>
                  <rect x="348" y="226" width="22" height="34" fill="#252525"/>
                  <rect x="376" y="222" width="22" height="38" fill="#2a2a2a"/>
                  <rect x="404" y="230" width="22" height="30" fill="#252525"/>
                  <rect x="432" y="224" width="22" height="36" fill="#2a2a2a"/>
                  <rect x="460" y="235" width="22" height="25" fill="#252525"/>
                  <rect x="488" y="228" width="22" height="32" fill="#2a2a2a"/>
                  {/* BARRA DOMINANTE — vermelha, enorme */}
                  <rect x="548" y="68" width="32" height="192" fill="#C8102E"/>
                  <rect x="548" y="68" width="32" height="192" fill="url(#hatch-rep1)" opacity="0.3"/>
                  <line x1="548" y1="68" x2="580" y2="68" stroke="#ff3355" strokeWidth="2" opacity="0.6"/>
                  {/* Banda diagonal de tensão */}
                  <path d="M 0 280 L 180 160 L 300 200 L 600 20 L 600 60 L 300 240 L 180 200 L 0 280 Z" fill="#C8102E" opacity="0.055"/>
                </svg>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.1) 100%)' }} />
                <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
                  <div style={{ display: 'inline-block', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '8.5px', letterSpacing: '0.14em', textTransform: 'uppercase', padding: '3px 8px', marginBottom: '0.6rem' }}>
                    Guerra &amp; Paz
                  </div>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 400, color: '#fff', lineHeight: 1.15, margin: 0 }}>
                    Gastos militares atingem $2,3 trilhões — maior desde a Guerra Fria
                  </h3>
                </div>
              </div>
              <div style={{ padding: '0.9rem 1.25rem 1.1rem' }}>
                <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '13.5px', fontStyle: 'italic', color: '#767676', lineHeight: 1.55, margin: '0 0 0.5rem' }}>
                  O mundo nunca gastou tanto com defesa desde o colapso soviético. Os dados do SIPRI revelam quem está armando — e quem está pagando a conta.
                </p>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>SIPRI · Mar 2026</div>
              </div>
            </div>

            {/* Card 2 */}
            <div style={{ background: '#fff', cursor: 'pointer' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '190px' }}>
                {/* Colagem editorial: temperatura global */}
                <svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <defs>
                    <pattern id="hatch-rep2" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#222" strokeWidth="0.9"/>
                    </pattern>
                    <clipPath id="clip-globe-rep2">
                      <circle cx="295" cy="95" r="105"/>
                    </clipPath>
                  </defs>
                  <rect width="400" height="190" fill="#0A0A0A"/>
                  {/* Globo — hachura de papel recortado */}
                  <circle cx="295" cy="95" r="105" fill="#111"/>
                  <rect x="0" y="0" width="400" height="190" fill="url(#hatch-rep2)" clipPath="url(#clip-globe-rep2)" opacity="0.85"/>
                  <ellipse cx="295" cy="95" rx="105" ry="33" fill="none" stroke="#222" strokeWidth="1"/>
                  <ellipse cx="295" cy="95" rx="105" ry="68" fill="none" stroke="#1c1c1c" strokeWidth="0.8"/>
                  <line x1="190" y1="95" x2="400" y2="95" stroke="#222" strokeWidth="1"/>
                  <circle cx="295" cy="95" r="105" fill="none" stroke="#252525" strokeWidth="1.5"/>
                  {/* Chaminés */}
                  <rect x="0"  y="138" width="18" height="52" fill="#151515"/>
                  <rect x="22" y="122" width="14" height="68" fill="#131313"/>
                  <rect x="40" y="132" width="16" height="58" fill="#151515"/>
                  <circle cx="9"  cy="136" r="9" fill="#1a1a1a" opacity="0.9"/>
                  <circle cx="29" cy="119" r="8" fill="#1a1a1a" opacity="0.85"/>
                  <circle cx="48" cy="129" r="9" fill="#1a1a1a" opacity="0.9"/>
                  {/* BANDA DIAGONAL VERMELHA */}
                  <path d="M 0 182 L 65 145 L 155 92 L 248 38 L 320 10 L 320 38 L 248 66 L 155 120 L 65 173 L 0 190 Z" fill="#C8102E" opacity="0.84"/>
                  <line x1="0" y1="182" x2="320" y2="10" stroke="#ff3355" strokeWidth="1" opacity="0.35"/>
                </svg>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 55%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem' }}>
                  <div style={{ display: 'inline-block', background: '#D4540A', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '8px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '2px 7px', marginBottom: '0.4rem' }}>
                    Energia &amp; Clima
                  </div>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '16px', fontWeight: 400, color: '#fff', lineHeight: 1.2, margin: 0 }}>
                    Temperatura global bate recorde pelo 12º mês consecutivo
                  </h3>
                </div>
              </div>
              <div style={{ padding: '0.85rem 1rem 1rem' }}>
                <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '12.5px', fontStyle: 'italic', color: '#767676', lineHeight: 1.5, margin: '0 0 0.5rem' }}>
                  Série histórica da NASA e NOAA mostra aceleração sem precedentes.
                </p>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>NASA GISS · Fev 2026</div>
              </div>
            </div>

            {/* Card 3 */}
            <div style={{ background: '#fff', cursor: 'pointer' }}>
              <div style={{ position: 'relative', overflow: 'hidden', height: '190px' }}>
                {/* Colagem editorial: desigualdade econômica */}
                <svg viewBox="0 0 400 190" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <defs>
                    <pattern id="dots-rep3" patternUnits="userSpaceOnUse" width="9" height="9">
                      <circle cx="4.5" cy="4.5" r="1.4" fill="#252525" opacity="0.75"/>
                    </pattern>
                    <pattern id="hatch-rep3" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="5" stroke="#222" strokeWidth="0.7"/>
                    </pattern>
                  </defs>
                  <rect width="400" height="190" fill="#0A0A0A"/>
                  {/* Pirâmide da riqueza — colagem */}
                  {/* Base — a massa */}
                  <polygon points="10,182 390,182 310,122 90,122" fill="#191919"/>
                  <polygon points="10,182 390,182 310,122 90,122" fill="url(#dots-rep3)" opacity="0.9"/>
                  {/* Camada 2 */}
                  <polygon points="90,122 310,122 268,74 132,74" fill="#151515"/>
                  <polygon points="90,122 310,122 268,74 132,74" fill="url(#hatch-rep3)" opacity="0.8"/>
                  {/* Camada 3 */}
                  <polygon points="132,74 268,74 236,36 164,36" fill="#121212"/>
                  {/* TOPO — vermelho, o 1% */}
                  <polygon points="164,36 236,36 200,6" fill="#C8102E"/>
                  {/* Divisores */}
                  <line x1="90"  y1="122" x2="310" y2="122" stroke="#0A0A0A" strokeWidth="2.5"/>
                  <line x1="132" y1="74"  x2="268" y2="74"  stroke="#0A0A0A" strokeWidth="2.5"/>
                  <line x1="164" y1="36"  x2="236" y2="36"  stroke="#0A0A0A" strokeWidth="2"/>
                  {/* Ponto do topo */}
                  <circle cx="200" cy="6" r="5"  fill="#C8102E"/>
                  <circle cx="200" cy="6" r="12" fill="#C8102E" opacity="0.18"/>
                  {/* Dots na base — a massa */}
                  {Array.from({ length: 22 }, (_, i) => (
                    <circle key={i} cx={22 + i * 17} cy={174} r="3" fill="#2a2a2a" opacity="0.65"/>
                  ))}
                </svg>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 55%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem' }}>
                  <div style={{ display: 'inline-block', background: '#8B1A1A', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '8px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '2px 7px', marginBottom: '0.4rem' }}>
                    Economia &amp; Poder
                  </div>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '16px', fontWeight: 400, color: '#fff', lineHeight: 1.2, margin: 0 }}>
                    O 1% mais rico concentra 45,6% de toda a riqueza privada global
                  </h3>
                </div>
              </div>
              <div style={{ padding: '0.85rem 1rem 1rem' }}>
                <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '12.5px', fontStyle: 'italic', color: '#767676', lineHeight: 1.5, margin: '0 0 0.5rem' }}>
                  World Inequality Report documenta a maior concentração de riqueza desde os anos 1920.
                </p>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>WIR · Jan 2026</div>
              </div>
            </div>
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
        <div className="section-head" style={{ marginBottom: '0' }}>
          <span className="section-label">Números que definem o mundo</span>
          <div className="section-rule" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderBottom: '1px solid #E2E2E2', marginBottom: '2rem', paddingBottom: '1.5rem' }}>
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
