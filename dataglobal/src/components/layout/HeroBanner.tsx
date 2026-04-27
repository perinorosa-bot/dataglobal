'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export function HeroBanner() {
  const t      = useTranslations('Hero')
  const params = useParams()
  const locale = (params?.locale as string) ?? 'pt'

  const news = [
    { tag: t('news1Tag'), headline: t('news1Headline'), source: t('news1Source') },
    { tag: t('news2Tag'), headline: t('news2Headline'), source: t('news2Source') },
    { tag: t('news3Tag'), headline: t('news3Headline'), source: t('news3Source') },
  ]

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ]

  return (
    <section style={{ width: '100%', background: '#0A0A0A', borderTop: '3px solid #C8102E', position: 'relative', overflow: 'hidden', minHeight: '520px', display: 'flex', alignItems: 'center' }}>

      {/* ── Conteúdo ── */}
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '3.5rem 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: '0', alignItems: 'stretch', width: '100%' }}>

        {/* Coluna esquerda */}
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} style={{ paddingRight: '3rem' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '1.25rem' }}>
            {t('eyebrow')}
          </div>

          <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(32px, 4.5vw, 62px)', fontWeight: 400, color: '#FFFFFF', lineHeight: 1.06, marginBottom: '1.5rem', letterSpacing: '-0.01em', whiteSpace: 'pre-line' }}>
            {t('headline')}
          </h1>

          <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: '2.25rem', maxWidth: '380px' }}>
            {t('subtext')}
          </p>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <Link href={`/${locale}/assinar`} style={{ display: 'inline-block', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '13px 26px', textDecoration: 'none' }}>
              {t('ctaSubscribe')}
            </Link>
            <Link href={`/${locale}/explorar`} style={{ display: 'inline-block', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '2px' }}>
              {t('ctaExplore')}
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '2.5rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '30px', color: '#fff', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '8.5px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '5px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Separador vertical */}
        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', margin: '0' }} />

        {/* Coluna direita */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.15 }} style={{ paddingLeft: '3rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            {news.map((item, i) => (
              <div key={i} style={{ padding: '1.1rem 1.25rem', background: 'transparent', borderLeft: i === 0 ? '2px solid #C8102E' : '2px solid rgba(255,255,255,0.08)', borderBottom: i < news.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', cursor: 'pointer' }}>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '8.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '5px' }}>{item.tag}</div>
                <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '14px', fontWeight: 700, color: '#fff', lineHeight: 1.35, marginBottom: '6px' }}>{item.headline}</div>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '8.5px', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.source}</div>
              </div>
            ))}

            <div style={{ padding: '1rem 1.25rem', background: 'rgba(200,16,46,0.12)', border: '1px solid rgba(200,16,46,0.3)', marginTop: '4px' }}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '6px' }}>{t('specialReportLabel')}</div>
              <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>{t('specialReportText')}</div>
              <Link href={`/${locale}/assinar`} style={{ display: 'inline-block', marginTop: '10px', fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C8102E', textDecoration: 'none' }}>
                {t('specialReportCta')}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
