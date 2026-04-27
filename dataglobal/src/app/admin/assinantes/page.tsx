import { db } from '@/lib/db'
import { SubscriberTable } from './_components/SubscriberTable'

export const dynamic = 'force-dynamic'

export default async function AssinantesPage() {
  const subscribers = await db.subscriber.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div style={{ padding: '40px 48px' }}>
      <h1 style={{
        fontFamily: 'Georgia, serif',
        fontSize: '28px',
        fontWeight: 700,
        color: '#0A0A0A',
        margin: '0 0 8px',
      }}>
        Assinantes
      </h1>
      <div style={{ width: '32px', height: '2px', background: '#C8102E', marginBottom: '32px' }} />

      <SubscriberTable subscribers={subscribers} />
    </div>
  )
}
