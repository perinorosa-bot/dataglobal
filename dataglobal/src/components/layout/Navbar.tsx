// src/components/layout/Navbar.tsx
'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { LanguageSwitcher } from './LanguageSwitcher'

export function TopBar() {
  const params  = useParams()
  const locale  = (params?.locale as string) ?? 'pt'
  const t       = useTranslations('TopBar')
  const tNav    = useTranslations('Nav')

  return (
    <div style={{ background: '#0A0A0A', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', height: '34px' }}>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {[t('printEdition'), t('podcast'), t('newsletter'), t('about')].map(l => (
          <span key={l} style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>{l}</span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <LanguageSwitcher currentLocale={locale} />
        <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '10px' }}>|</span>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}>{t('login')}</span>
        <Link href={`/${locale}/assinar`} style={{ background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '5px 12px', textDecoration: 'none' }}>
          {t('subscribe')}
        </Link>
      </div>
    </div>
  )
}

export function Masthead() {
  const params = useParams()
  const locale = (params?.locale as string) ?? 'pt'
  const t      = useTranslations('Masthead')

  const dateLocaleMap: Record<string, string> = { pt: 'pt-BR', en: 'en-US', es: 'es' }
  const dateLocale = dateLocaleMap[locale] ?? 'pt-BR'

  return (
    <div style={{ borderTop: '3px solid #C8102E', borderBottom: '1px solid #E2E2E2', padding: '1.1rem 1.5rem 0.9rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#fff' }}>
      <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#AAAAAA', marginBottom: '0.6rem' }}>
        {new Intl.DateTimeFormat(dateLocale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}
      </div>
      <Link href={`/${locale}`} style={{ textDecoration: 'none' }}>
        <div style={{ fontFamily: 'var(--ff-display)', fontSize: '48px', fontWeight: 400, letterSpacing: '0.06em', color: '#0A0A0A', textTransform: 'uppercase', lineHeight: 1 }}>
          Internacionalismo
        </div>
      </Link>
      <div style={{ width: '48px', height: '2px', background: '#C8102E', margin: '0.55rem 0' }} />
      <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#AAAAAA' }}>
        {t('tagline')}
      </div>
    </div>
  )
}

export function NavStrip({ activePath = '/' }: { activePath?: string }) {
  const params = useParams()
  const locale = (params?.locale as string) ?? 'pt'
  const t      = useTranslations('Nav')

  const NAV_LINKS = [
    { key: 'panorama',     href: `/${locale}` },
    { key: 'energiaClima', href: `/${locale}/tema/energia-clima` },
    { key: 'guerraPaz',    href: `/${locale}/tema/guerra-pacificacao` },
    { key: 'economia',     href: `/${locale}/tema/economia-poder` },
    { key: 'terra',        href: `/${locale}/tema/terra-alimentacao` },
    { key: 'democracia',   href: `/${locale}/tema/drogas-democracia` },
    { key: 'insights',     href: `/${locale}/insights` },
    { key: 'mapas',        href: `/${locale}/explorar?chartType=CHOROPLETH` },
    { key: 'gerador',      href: `/${locale}/gerador` },
  ]

  return (
    <nav style={{ borderBottom: '1px solid #E2E2E2', display: 'flex', justifyContent: 'center', background: '#fff', position: 'sticky', top: 0, zIndex: 100, overflowX: 'auto' }}>
      {NAV_LINKS.map(link => {
        const active = activePath === link.href || (link.href !== `/${locale}` && activePath.startsWith(link.href.split('?')[0]))
        const isInsights = link.key === 'insights'

        if (isInsights) return (
          <Link key={link.key} href={link.href} style={{
            fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em',
            textTransform: 'uppercase', color: '#fff',
            padding: '0.45rem 0.9rem', margin: '0.3rem 0.5rem',
            background: active ? '#8B1A1A' : '#C8102E',
            textDecoration: 'none', whiteSpace: 'nowrap', fontWeight: 500,
            display: 'flex', alignItems: 'center', gap: '5px',
            transition: 'background 0.15s',
          }}>
            <span style={{ fontSize: '7px', letterSpacing: '0.05em' }}>◆</span>
            {t(link.key as any)}
          </Link>
        )

        return (
          <Link key={link.key} href={link.href} style={{
            fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.1em',
            textTransform: 'uppercase', color: active ? '#0A0A0A' : '#444',
            padding: '0.65rem 1.1rem', borderBottom: active ? '2px solid #C8102E' : '2px solid transparent',
            textDecoration: 'none', whiteSpace: 'nowrap', fontWeight: active ? 500 : 400,
            transition: 'color 0.15s, border-color 0.15s',
          }}>
            {t(link.key as any)}
          </Link>
        )
      })}
    </nav>
  )
}

export function Ticker() {
  const t     = useTranslations('Ticker')
  const items = t.raw('items') as string[]
  const text  = items.map(i => `◆  ${i}`).join('          ')

  return (
    <div style={{ background: '#F5F5F5', borderBottom: '1px solid #E2E2E2', padding: '6px 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', overflow: 'hidden' }}>
      <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#fff', background: '#C8102E', padding: '3px 8px', flexShrink: 0 }}>
        {t('label')}
      </div>
      <div style={{ overflow: 'hidden', flex: 1 }}>
        <span className="ticker-scroll" style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#3A3A3A' }}>
          {text + '          ' + text}
        </span>
      </div>
    </div>
  )
}

export function Footer() {
  const t      = useTranslations('Footer')
  const params = useParams()
  const locale = (params?.locale as string) ?? 'pt'

  const cols = [
    { title: t('col1Title'), links: t.raw('col1Links') as string[] },
    { title: t('col2Title'), links: t.raw('col2Links') as string[] },
    { title: t('col3Title'), links: t.raw('col3Links') as string[] },
  ]

  return (
    <footer style={{ background: '#0A0A0A', color: 'rgba(255,255,255,0.6)', padding: '3rem 1.5rem 2rem', marginTop: '4rem' }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '24px', color: '#fff', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
              Internacionalismo
            </div>
            <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', lineHeight: 1.6, color: 'rgba(255,255,255,0.5)', maxWidth: '280px' }}>
              {t('description')}
            </p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginBottom: '6px', cursor: 'pointer' }}>{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>{t('copyright')}</span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>{t('openData')}</span>
        </div>
      </div>
    </footer>
  )
}
