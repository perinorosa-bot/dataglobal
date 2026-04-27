// src/app/assinar/page.tsx
import Link from 'next/link'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'

export const metadata = {
  title: 'Assinar | Internacionalismo',
  description: 'Acesso completo a dados, special reports e briefings mensais sobre política global.',
}

const PLANS = [
  {
    name: 'Gratuito',
    price: null,
    priceLabel: 'R$ 0',
    period: 'sempre',
    color: '#767676',
    cta: 'Criar conta',
    ctaHref: '/entrar',
    highlight: false,
    features: [
      { label: 'Acesso a infográficos publicados', ok: true },
      { label: 'Explorar por tema e tipo', ok: true },
      { label: 'Gerador de gráficos básico', ok: true },
      { label: 'Export em PNG e CSV', ok: true },
      { label: 'Special Reports', ok: false },
      { label: 'Monthly Brief completo', ok: false },
      { label: 'Casos In Depth', ok: false },
      { label: 'Dados brutos para download', ok: false },
      { label: 'API de acesso', ok: false },
    ],
  },
  {
    name: 'Assinante',
    price: 'R$ 29',
    priceLabel: 'R$ 29',
    period: 'por mês',
    color: '#C8102E',
    cta: 'Assinar agora',
    ctaHref: '#checkout',
    highlight: true,
    features: [
      { label: 'Acesso a infográficos publicados', ok: true },
      { label: 'Explorar por tema e tipo', ok: true },
      { label: 'Gerador de gráficos completo', ok: true },
      { label: 'Export em PNG, CSV, PDF e SVG', ok: true },
      { label: 'Special Reports', ok: true },
      { label: 'Monthly Brief completo', ok: true },
      { label: 'Casos In Depth', ok: true },
      { label: 'Dados brutos para download', ok: true },
      { label: 'API de acesso', ok: false },
    ],
  },
  {
    name: 'Institucional',
    price: 'R$ 199',
    priceLabel: 'R$ 199',
    period: 'por mês',
    color: '#1B2A4A',
    cta: 'Falar com a equipe',
    ctaHref: 'mailto:contato@dataglobal.org',
    highlight: false,
    features: [
      { label: 'Tudo do plano Assinante', ok: true },
      { label: 'Até 10 usuários', ok: true },
      { label: 'API de acesso completo', ok: true },
      { label: 'Dados brutos ilimitados', ok: true },
      { label: 'Relatórios personalizados', ok: true },
      { label: 'White-label para publicações', ok: true },
      { label: 'Suporte prioritário', ok: true },
      { label: 'Reunião mensal com analistas', ok: true },
      { label: 'Faturamento anual com desconto', ok: true },
    ],
  },
]

const INCLUDED = [
  {
    icon: '◆',
    title: 'Special Reports',
    desc: 'Análises aprofundadas sobre temas emergentes — de crise climática a disputas de soberania. Publicados mensalmente.',
  },
  {
    icon: '◆',
    title: 'Monthly Brief',
    desc: 'Resumo executivo dos dados mais relevantes do mês, com visualizações exclusivas e contexto editorial.',
  },
  {
    icon: '◆',
    title: 'Casos In Depth',
    desc: 'Dossiês completos sobre conflitos, políticas e tendências — com séries históricas e fontes primárias.',
  },
  {
    icon: '◆',
    title: 'Dados brutos',
    desc: 'Download dos datasets completos em CSV, XLSX e JSON — com metodologia e notas de fonte.',
  },
]

export default function AssinarPage() {
  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip />

      {/* ── Hero ── */}
      <div style={{ background: '#0A0A0A', padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '1.25rem' }}>
          Assinatura Internacionalismo
        </div>
        <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(30px, 4vw, 56px)', fontWeight: 400, color: '#fff', lineHeight: 1.08, marginBottom: '1.25rem', maxWidth: '700px', margin: '0 auto 1.25rem' }}>
          Dados completos para quem precisa ir mais fundo.
        </h1>
        <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '16px', fontStyle: 'italic', color: 'rgba(255,255,255,0.5)', maxWidth: '540px', margin: '0 auto 2.5rem', lineHeight: 1.65 }}>
          Acesse special reports, briefings mensais, casos in depth e os dados brutos que sustentam cada infográfico.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>
          {['Cancele quando quiser', 'Sem fidelidade', 'Pagamento seguro'].map(t => (
            <span key={t}>✓ {t}</span>
          ))}
        </div>
      </div>

      {/* ── Planos ── */}
      <div style={{ background: '#F5F5F5', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E2E2E2' }}>
            {PLANS.map((plan) => (
              <div key={plan.name} style={{ background: plan.highlight ? '#fff' : '#FAFAFA', padding: '2.5rem 2rem', position: 'relative', boxShadow: plan.highlight ? '0 0 0 2px #C8102E' : 'none', zIndex: plan.highlight ? 1 : 0 }}>
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: '-1px', left: 0, right: 0, height: '3px', background: '#C8102E' }} />
                )}
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '8.5px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '3px 8px' }}>
                    Mais popular
                  </div>
                )}

                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: plan.color, marginBottom: '0.75rem' }}>
                  {plan.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '0.35rem' }}>
                  <span style={{ fontFamily: 'var(--ff-display)', fontSize: '42px', color: '#0A0A0A', lineHeight: 1 }}>{plan.priceLabel}</span>
                </div>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: '#AAAAAA', letterSpacing: '0.08em', marginBottom: '2rem' }}>
                  {plan.period}
                </div>

                <Link href={plan.ctaHref} style={{
                  display: 'block', textAlign: 'center',
                  background: plan.highlight ? '#C8102E' : 'transparent',
                  color: plan.highlight ? '#fff' : '#0A0A0A',
                  border: `1px solid ${plan.highlight ? '#C8102E' : '#0A0A0A'}`,
                  fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.15em',
                  textTransform: 'uppercase', padding: '12px', textDecoration: 'none',
                  marginBottom: '2rem',
                }}>
                  {plan.cta}
                </Link>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {plan.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', color: f.ok ? (plan.highlight ? '#C8102E' : '#2A6B3C') : '#E2E2E2', flexShrink: 0, marginTop: '1px' }}>
                        {f.ok ? '✓' : '✕'}
                      </span>
                      <span style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: f.ok ? '#3A3A3A' : '#AAAAAA', lineHeight: 1.4 }}>
                        {f.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── O que está incluído ── */}
      <div style={{ background: '#fff', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1060px', margin: '0 auto' }}>
          <div style={{ borderTop: '3px solid #1B2A4A', paddingTop: '1rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1B2A4A', whiteSpace: 'nowrap' }}>O que está incluído</span>
            <div style={{ flex: 1, height: '1px', background: '#E2E2E2' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', background: '#E2E2E2' }}>
            {INCLUDED.map((item, i) => (
              <div key={i} style={{ background: '#fff', padding: '2rem' }}>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#C8102E', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>{item.icon}</div>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '20px', color: '#0A0A0A', marginBottom: '0.65rem' }}>{item.title}</div>
                <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '14px', color: '#767676', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA final ── */}
      <div style={{ background: '#0A0A0A', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(24px, 3vw, 42px)', color: '#fff', marginBottom: '1rem', fontWeight: 400 }}>
          Comece hoje. Cancele quando quiser.
        </h2>
        <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', marginBottom: '2rem' }}>
          Sem contratos. Sem fidelidade. Só dados que importam.
        </p>
        <Link href="#checkout" style={{ display: 'inline-block', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '15px 36px', textDecoration: 'none' }}>
          Assinar por R$ 29/mês
        </Link>
      </div>

      <Footer />
    </>
  )
}
