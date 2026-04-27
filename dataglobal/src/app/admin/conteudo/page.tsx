import { db } from '@/lib/db'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

const CHART_LABELS: Record<string, string> = {
  HORIZONTAL_BAR: 'Barras',
  AREA_TIMELINE: 'Área',
  DONUT: 'Donut',
  TREEMAP: 'Treemap',
  CHOROPLETH: 'Mapa',
  BUBBLE: 'Bolhas',
  STACKED_BAR: 'Barras Empil.',
  WAFFLE: 'Waffle',
  SLOPE: 'Slope',
  BIG_NUMBER: 'Número',
}

export default async function ConteudoPage() {
  const infographics = await db.infographic.findMany({
    orderBy: { createdAt: 'desc' },
    include: { topic: { select: { name: true, color: true } } },
  })

  return (
    <div style={{ padding: '40px 48px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
        <h1 style={{
          fontFamily: 'Georgia, serif',
          fontSize: '28px',
          fontWeight: 700,
          color: '#0A0A0A',
          margin: 0,
        }}>
          Conteúdo
        </h1>
        <Link href="/admin/conteudo/novo" style={{
          padding: '9px 20px',
          background: '#C8102E',
          color: '#FFFFFF',
          borderRadius: '4px',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          textDecoration: 'none',
        }}>
          + Novo infográfico
        </Link>
      </div>
      <div style={{ width: '32px', height: '2px', background: '#C8102E', marginBottom: '32px' }} />

      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E8E8E8',
        borderRadius: '6px',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #E8E8E8', background: '#FAFAFA' }}>
              {['Título', 'Tema', 'Tipo', 'Destaque', 'Visualizações', 'Criado em'].map(h => (
                <th key={h} style={{
                  padding: '12px 16px',
                  textAlign: 'left',
                  fontSize: '11px',
                  color: '#999999',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {infographics.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#BBBBBB', fontSize: '14px' }}>
                  Nenhum infográfico publicado ainda.
                </td>
              </tr>
            )}
            {infographics.map((inf, i) => (
              <tr
                key={inf.id}
                style={{ borderBottom: i < infographics.length - 1 ? '1px solid #F0F0F0' : 'none' }}
              >
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ color: '#0A0A0A', fontWeight: 500 }}>{inf.title}</div>
                  {inf.subtitle && (
                    <div style={{ fontSize: '11px', color: '#AAAAAA', marginTop: '2px' }}>{inf.subtitle}</div>
                  )}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '12px',
                    color: '#444444',
                  }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: inf.topic.color,
                      flexShrink: 0,
                    }} />
                    {inf.topic.name}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: '#777777', fontSize: '12px' }}>
                  {CHART_LABELS[inf.chartType] ?? inf.chartType}
                </td>
                <td style={{ padding: '12px 16px', fontSize: '16px' }}>
                  {inf.featured ? '★' : ''}
                </td>
                <td style={{ padding: '12px 16px', color: '#888888' }}>{inf.views.toLocaleString('pt-BR')}</td>
                <td style={{ padding: '12px 16px', color: '#AAAAAA' }}>
                  {new Date(inf.createdAt).toLocaleDateString('pt-BR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
