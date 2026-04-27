'use client'
import { useRouter, usePathname } from 'next/navigation'

const LANGS = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
]

export function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const router = useRouter()
  const pathname = usePathname()

  function switchLocale(locale: string) {
    // pathname is like /pt/explorar or /en/explorar
    // replace the first segment with the new locale
    const segments = pathname.split('/')
    segments[1] = locale
    router.push(segments.join('/') || '/')
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {LANGS.map((lang, i) => (
        <span key={lang.code} style={{ display: 'flex', alignItems: 'center' }}>
          <button
            onClick={() => switchLocale(lang.code)}
            style={{
              background: 'none',
              border: 'none',
              cursor: lang.code === currentLocale ? 'default' : 'pointer',
              fontFamily: 'var(--ff-mono)',
              fontSize: '9.5px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: lang.code === currentLocale ? '#fff' : 'rgba(255,255,255,0.4)',
              fontWeight: lang.code === currentLocale ? 600 : 400,
              padding: '0 3px',
              textDecoration: lang.code === currentLocale ? 'underline' : 'none',
              textUnderlineOffset: '3px',
            }}
          >
            {lang.label}
          </button>
          {i < LANGS.length - 1 && (
            <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '9px' }}>|</span>
          )}
        </span>
      ))}
    </div>
  )
}
