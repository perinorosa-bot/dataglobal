import { db } from '@/lib/db'

async function getStats() {
  const [subscribers, infographics, topics] = await Promise.all([
    db.subscriber.count(),
    db.infographic.count(),
    db.topic.count(),
  ])
  const activeSubscribers = await db.subscriber.count({ where: { status: 'ACTIVE' } })
  const proSubscribers = await db.subscriber.count({ where: { plan: 'PRO' } })
  return { subscribers, activeSubscribers, proSubscribers, infographics, topics }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { label: 'Assinantes', value: stats.subscribers, sub: `${stats.activeSubscribers} ativos` },
    { label: 'Plano PRO', value: stats.proSubscribers, sub: 'assinantes' },
    { label: 'Infográficos', value: stats.infographics, sub: 'publicados' },
    { label: 'Temas', value: stats.topics, sub: 'categorias' },
  ]

  return (
    <div style={{ padding: '40px 48px' }}>
      <h1 style={{
        fontFamily: 'Georgia, serif',
        fontSize: '28px',
        fontWeight: 700,
        color: '#0A0A0A',
        margin: '0 0 8px',
      }}>
        Dashboard
      </h1>
      <div style={{ width: '32px', height: '2px', background: '#C8102E', marginBottom: '40px' }} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '48px',
      }}>
        {cards.map(({ label, value, sub }) => (
          <div key={label} style={{
            background: '#FFFFFF',
            border: '1px solid #E8E8E8',
            borderRadius: '6px',
            padding: '24px',
            borderTop: '3px solid #C8102E',
          }}>
            <div style={{
              fontSize: '11px',
              color: '#999999',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}>
              {label}
            </div>
            <div style={{
              fontFamily: 'Georgia, serif',
              fontSize: '36px',
              fontWeight: 700,
              color: '#0A0A0A',
              lineHeight: 1,
              marginBottom: '4px',
            }}>
              {value}
            </div>
            <div style={{ fontSize: '12px', color: '#AAAAAA' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: '13px', color: '#BBBBBB', fontStyle: 'italic' }}>
        Use a barra lateral para gerenciar assinantes, conteúdo e arquivos.
      </div>
    </div>
  )
}
