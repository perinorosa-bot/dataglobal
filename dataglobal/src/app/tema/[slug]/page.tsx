// src/app/tema/[slug]/page.tsx
import { notFound }  from 'next/navigation'
import type { Metadata } from 'next'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'
import { InfoCard } from '@/components/cards/InfoCard'
import { MOCK_INFOGRAPHICS, TOPICS } from '@/lib/mock-data'

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return TOPICS.map(t => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = TOPICS.find(t => t.slug === params.slug)
  if (!topic) return {}
  return {
    title: topic.name,
    description: topic.description,
    openGraph: { images: [{ url: `/api/og?topic=${params.slug}` }] },
  }
}

export default function TemaPage({ params }: Props) {
  const topic = TOPICS.find(t => t.slug === params.slug)
  if (!topic) notFound()

  const infographics = MOCK_INFOGRAPHICS.filter(i => i.topic.slug === params.slug)

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip activePath={`/tema/${params.slug}`} />

      {/* Topic header */}
      <div style={{ background: topic.color, padding: '3rem 1.5rem 2.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: '0.75rem' }}>
            Tema
          </div>
          <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: '42px', fontWeight: 400, color: '#fff', lineHeight: 1.1, marginBottom: '0.75rem' }}>
            {topic.name}
          </h1>
          <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '15px', color: 'rgba(255,255,255,0.8)', fontWeight: 300, maxWidth: '560px', lineHeight: 1.6 }}>
            {topic.description}
          </p>
          <div style={{ marginTop: '1rem', fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>
            {infographics.length} infográficos disponíveis
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div className="section-head" style={{ marginBottom: '1.25rem' }}>
          <span className="section-label">Todos os infográficos</span>
          <div className="section-rule" />
        </div>

        {infographics.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#AAAAAA', fontFamily: 'var(--ff-display)', fontSize: '20px' }}>
            Em breve
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
            {infographics.map((info, i) => (
              <InfoCard key={info.id} infographic={info} index={i} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}
