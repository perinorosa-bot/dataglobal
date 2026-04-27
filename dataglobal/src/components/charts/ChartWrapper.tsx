// src/components/charts/ChartWrapper.tsx
'use client'
import { useRef, useState } from 'react'
import { exportToPng, exportToSvg, exportToCsv, exportToPdf, generateEmbedCode } from '@/lib/export'

interface Props {
  title:       string
  subtitle?:   string
  source:      string
  sourceUrl?:  string
  topicColor:  string
  topicName:   string
  infographicId: string
  data?:       any[]
  children:    React.ReactNode
}

export function ChartWrapper({ title, subtitle, source, sourceUrl, topicColor, topicName, infographicId, data, children }: Props) {
  const wrapRef   = useRef<HTMLDivElement>(null)
  const [showEmbed, setShowEmbed] = useState(false)
  const [copied,    setCopied]    = useState(false)

  const filename = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)

  async function handleExport(format: string) {
    if (!wrapRef.current) return
    switch (format) {
      case 'png': await exportToPng(wrapRef.current, filename); break
      case 'svg': await exportToSvg(wrapRef.current, filename); break
      case 'pdf': await exportToPdf(wrapRef.current, title, filename); break
      case 'csv': if (data) exportToCsv(data, filename); break
      case 'embed': setShowEmbed(true); break
    }
  }

  function copyEmbed() {
    navigator.clipboard.writeText(generateEmbedCode(infographicId))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      {/* Exportable region */}
      <div ref={wrapRef} style={{ background: '#fff', padding: '1.5rem' }}>
        {/* Color bar */}
        <div style={{ height: '4px', background: topicColor, marginBottom: '1rem' }} />

        {/* Header */}
        <div style={{ marginBottom: '1rem' }}>
          <div className="art-section" style={{ color: topicColor, marginBottom: '6px' }}>{topicName}</div>
          <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', fontWeight: 700, lineHeight: 1.2, color: '#0A0A0A', marginBottom: '6px' }}>{title}</h1>
          {subtitle && <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: '#767676', fontWeight: 300, lineHeight: 1.5 }}>{subtitle}</p>}
        </div>

        {/* Chart */}
        <div style={{ marginBottom: '1rem' }}>{children}</div>

        {/* Source */}
        <div style={{ borderTop: '1px solid #E2E2E2', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: '#AAAAAA', letterSpacing: '0.06em' }}>
            {sourceUrl
              ? <a href={sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#AAAAAA' }}>Fonte: {source}</a>
              : `Fonte: ${source}`
            }
          </span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#CCCCCC', letterSpacing: '0.08em' }}>internationalism.org</span>
        </div>
      </div>

      {/* Action bar */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', padding: '0.75rem 0', borderTop: '1px solid #E2E2E2' }}>
        {[
          { label: 'PNG', fmt: 'png' },
          { label: 'SVG', fmt: 'svg' },
          { label: 'CSV', fmt: 'csv' },
          { label: 'PDF', fmt: 'pdf' },
          { label: '</> Embed', fmt: 'embed' },
        ].map(({ label, fmt }) => (
          <button
            key={fmt}
            onClick={() => handleExport(fmt)}
            style={{
              fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.08em',
              textTransform: 'uppercase', padding: '5px 10px', border: '1px solid #E2E2E2',
              background: '#fff', color: '#3A3A3A', cursor: 'pointer',
            }}
          >
            ↓ {label}
          </button>
        ))}
      </div>

      {/* Embed modal */}
      {showEmbed && (
        <div style={{ background: '#F5F5F5', border: '1px solid #E2E2E2', padding: '1rem', marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#767676' }}>Código de embed</span>
            <button onClick={() => setShowEmbed(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#AAAAAA', fontSize: '14px' }}>✕</button>
          </div>
          <pre style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: '#3A3A3A', background: '#fff', border: '1px solid #E2E2E2', padding: '0.75rem', overflow: 'auto', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
            {generateEmbedCode(infographicId)}
          </pre>
          <button onClick={copyEmbed} style={{ marginTop: '0.5rem', fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', border: '1px solid #E2E2E2', background: copied ? '#2A6B3C' : '#fff', color: copied ? '#fff' : '#3A3A3A', cursor: 'pointer', transition: 'all 0.2s' }}>
            {copied ? '✓ Copiado' : 'Copiar código'}
          </button>
        </div>
      )}
    </div>
  )
}
