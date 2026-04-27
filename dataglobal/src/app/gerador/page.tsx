// src/app/gerador/page.tsx
'use client'
import { useState, useCallback } from 'react'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'
import { HorizontalBar } from '@/components/charts/HorizontalBar'
import { AreaTimeline }  from '@/components/charts/AreaTimeline'
import { DonutChart }    from '@/components/charts/DonutChart'
import { exportToPng, exportToCsv } from '@/lib/export'
import { useRef } from 'react'

const CHART_TYPES = [
  { value: 'HORIZONTAL_BAR', label: 'Barras horizontais', desc: 'Rankings, comparações entre países' },
  { value: 'AREA_TIMELINE',  label: 'Série temporal',     desc: 'Tendências ao longo do tempo' },
  { value: 'DONUT',          label: 'Donut / pizza',      desc: 'Composição de um todo (%)' },
  { value: 'WAFFLE',         label: 'Waffle',             desc: 'Proporção visual intuitiva' },
  { value: 'SLOPE',          label: 'Slope',              desc: 'Comparação dois períodos' },
]

const DEFAULT_HBAR = [
  { label: 'País A', value: 100, flag: '🇺🇸', unit: '' },
  { label: 'País B', value: 75,  flag: '🇨🇳', unit: '' },
  { label: 'País C', value: 50,  flag: '🇧🇷', unit: '' },
]

export default function GeradorPage() {
  const [step,      setStep]      = useState(1)
  const [chartType, setChartType] = useState('HORIZONTAL_BAR')
  const [title,     setTitle]     = useState('Título do infográfico')
  const [subtitle,  setSubtitle]  = useState('Subtítulo descritivo')
  const [source,    setSource]    = useState('Fonte dos dados')
  const [color,     setColor]     = useState('#C8102E')
  const [rows,      setRows]      = useState(DEFAULT_HBAR)
  const previewRef = useRef<HTMLDivElement>(null)

  function updateRow(i: number, field: string, value: string | number) {
    setRows(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: value } : r))
  }
  function addRow() { setRows(prev => [...prev, { label: 'Novo', value: 0, flag: '', unit: '' }]) }
  function removeRow(i: number) { setRows(prev => prev.filter((_, idx) => idx !== i)) }

  function parseClipboard(text: string) {
    const lines = text.trim().split('\n').filter(Boolean)
    const parsed = lines.map(line => {
      const parts = line.split(/\t|,/)
      return { label: parts[0]?.trim() ?? '', value: parseFloat(parts[1] ?? '0') || 0, flag: parts[2]?.trim() ?? '', unit: parts[3]?.trim() ?? '' }
    })
    if (parsed.length) setRows(parsed)
  }

  const steps = ['Tipo', 'Dados', 'Customizar', 'Exportar']

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip activePath="/gerador" />

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Progress indicator */}
        <div style={{ display: 'flex', gap: 0, marginBottom: '2.5rem', borderBottom: '1px solid #E2E2E2' }}>
          {steps.map((s, i) => {
            const n = i + 1
            const active = step === n
            const done   = step > n
            return (
              <button
                key={s}
                onClick={() => n <= step && setStep(n)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.75rem 1.25rem',
                  background: 'none', border: 'none', borderBottom: active ? '2px solid #C8102E' : '2px solid transparent',
                  color: active ? '#0A0A0A' : done ? '#2A6B3C' : '#AAAAAA',
                  cursor: n <= step ? 'pointer' : 'default',
                }}
              >
                <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: active ? '#C8102E' : done ? '#2A6B3C' : '#E2E2E2', color: active || done ? '#fff' : '#AAAAAA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 600, flexShrink: 0 }}>
                  {done ? '✓' : n}
                </span>
                {s}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem' }}>

          {/* LEFT — controls */}
          <div>
            {/* Step 1 — Chart type */}
            {step === 1 && (
              <div>
                <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', marginBottom: '1.25rem' }}>Escolha o tipo de gráfico</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {CHART_TYPES.map(t => (
                    <button
                      key={t.value}
                      onClick={() => setChartType(t.value)}
                      style={{
                        padding: '1rem', textAlign: 'left', cursor: 'pointer',
                        border: chartType === t.value ? `2px solid #C8102E` : '1px solid #E2E2E2',
                        background: chartType === t.value ? '#FDF0F2' : '#fff',
                      }}
                    >
                      <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '14px', fontWeight: 700, color: '#0A0A0A', marginBottom: '4px' }}>{t.label}</div>
                      <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '12px', color: '#767676', fontWeight: 300 }}>{t.desc}</div>
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(2)} style={{ marginTop: '1.5rem', background: '#C8102E', color: '#fff', border: 'none', padding: '10px 24px', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  Continuar →
                </button>
              </div>
            )}

            {/* Step 2 — Data input */}
            {step === 2 && (
              <div>
                <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', marginBottom: '1rem' }}>Inserir dados</h2>
                <button
                  onClick={async () => { const text = await navigator.clipboard.readText(); parseClipboard(text) }}
                  style={{ marginBottom: '1rem', fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 12px', border: '1px solid #E2E2E2', background: '#fff', cursor: 'pointer' }}
                >
                  📋 Colar de planilha (Tab/CSV)
                </button>

                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '0.75rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #0A0A0A' }}>
                      {['Rótulo', 'Valor', 'Bandeira', 'Unidade', ''].map(h => (
                        <th key={h} style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#767676', padding: '6px 8px', textAlign: 'left', fontWeight: 400 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #E2E2E2' }}>
                        {(['label', 'value', 'flag', 'unit'] as const).map(field => (
                          <td key={field} style={{ padding: '4px' }}>
                            <input
                              value={String(row[field])}
                              onChange={e => updateRow(i, field, field === 'value' ? Number(e.target.value) : e.target.value)}
                              style={{ width: '100%', fontFamily: 'var(--ff-mono)', fontSize: '12px', border: 'none', borderBottom: '1px solid #E2E2E2', padding: '4px', background: 'transparent', outline: 'none' }}
                            />
                          </td>
                        ))}
                        <td style={{ padding: '4px' }}>
                          <button onClick={() => removeRow(i)} style={{ background: 'none', border: 'none', color: '#AAAAAA', cursor: 'pointer', fontSize: '14px' }}>✕</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button onClick={addRow} style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 12px', border: '1px dashed #E2E2E2', background: '#FAFAFA', cursor: 'pointer', marginBottom: '1.5rem' }}>
                  + Adicionar linha
                </button>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button onClick={() => setStep(1)} style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 20px', border: '1px solid #E2E2E2', background: '#fff', cursor: 'pointer' }}>← Voltar</button>
                  <button onClick={() => setStep(3)} style={{ background: '#C8102E', color: '#fff', border: 'none', padding: '10px 24px', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Continuar →</button>
                </div>
              </div>
            )}

            {/* Step 3 — Customize */}
            {step === 3 && (
              <div>
                <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', marginBottom: '1.25rem' }}>Customizar</h2>
                {[
                  { label: 'Título',    value: title,    set: setTitle },
                  { label: 'Subtítulo', value: subtitle, set: setSubtitle },
                  { label: 'Fonte',     value: source,   set: setSource },
                ].map(field => (
                  <div key={field.label} style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#767676', marginBottom: '4px' }}>{field.label}</label>
                    <input
                      value={field.value}
                      onChange={e => field.set(e.target.value)}
                      style={{ width: '100%', fontFamily: 'var(--ff-serif)', fontSize: '14px', border: 'none', borderBottom: '1px solid #E2E2E2', padding: '6px 0', background: 'transparent', outline: 'none' }}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#767676', marginBottom: '8px' }}>Cor principal</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['#C8102E','#1B2A4A','#D4540A','#2A6B3C','#6B2FA0','#0A7B6E','#8B1A1A','#1A4F8A'].map(c => (
                      <button key={c} onClick={() => setColor(c)} style={{ width: '28px', height: '28px', background: c, border: color === c ? `3px solid #0A0A0A` : '2px solid transparent', cursor: 'pointer' }} />
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button onClick={() => setStep(2)} style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 20px', border: '1px solid #E2E2E2', background: '#fff', cursor: 'pointer' }}>← Voltar</button>
                  <button onClick={() => setStep(4)} style={{ background: '#C8102E', color: '#fff', border: 'none', padding: '10px 24px', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Exportar →</button>
                </div>
              </div>
            )}

            {/* Step 4 — Export */}
            {step === 4 && (
              <div>
                <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', marginBottom: '1.25rem' }}>Exportar</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  {[
                    { label: 'PNG (2x)',  action: () => previewRef.current && exportToPng(previewRef.current, title) },
                    { label: 'CSV',       action: () => exportToCsv(rows, title) },
                  ].map(btn => (
                    <button key={btn.label} onClick={btn.action} style={{ padding: '1rem', border: '1px solid #E2E2E2', background: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
                      ↓ {btn.label}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(3)} style={{ marginTop: '1.25rem', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 20px', border: '1px solid #E2E2E2', background: '#fff', cursor: 'pointer' }}>← Voltar</button>
              </div>
            )}
          </div>

          {/* RIGHT — live preview */}
          <div>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#AAAAAA', marginBottom: '0.75rem' }}>
              Preview ao vivo
            </div>
            <div ref={previewRef} style={{ border: '1px solid #E2E2E2', background: '#fff' }}>
              <div style={{ height: '4px', background: color }} />
              <div style={{ padding: '1rem' }}>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: color, marginBottom: '6px' }}>
                  Infográfico
                </div>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '16px', fontWeight: 700, lineHeight: 1.2, color: '#0A0A0A', marginBottom: '4px' }}>{title}</div>
                <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '11.5px', color: '#767676', fontWeight: 300, marginBottom: '0.75rem' }}>{subtitle}</div>
                {chartType === 'HORIZONTAL_BAR' && <HorizontalBar data={rows} color={color} compact maxItems={5} />}
                {chartType === 'AREA_TIMELINE'  && <AreaTimeline  data={rows.map((r,i) => ({ year: 2020+i, value: r.value }))} color={color} height={80} compact />}
                {chartType === 'DONUT'          && <DonutChart    data={rows.map((r,i) => ({ name: r.label, value: r.value, color: ['#C8102E','#1B2A4A','#D4540A','#2A6B3C'][i % 4] }))} compact size={80} />}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E2E2E2', padding: '0.5rem 1rem', background: '#FAFAFA' }}>
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA' }}>Fonte: {source}</span>
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#CCCCCC' }}>dataglobal.org</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
