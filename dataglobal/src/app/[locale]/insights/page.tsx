'use client'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { TopBar, Masthead, NavStrip, Footer } from '@/components/layout/Navbar'


const PRODUCTS = [
  {
    tag: 'Todo mês',
    color: '#C8102E',
    title: 'Brief Mensal',
    desc: 'Relatório personalizado com os dados mais relevantes para a sua área de atuação. Inclui visualizações prontas para uso, contexto político e leitura do cenário para o período.',
    detail: 'Formato: PDF + dados — entregue por email',
  },
  {
    tag: 'Por tema, quando necessário',
    color: '#1B2A4A',
    title: 'Special Reports',
    desc: 'Análises aprofundadas sobre temas emergentes — uma crise específica, uma janela de negociação, uma mudança regulatória. Produzidos quando o contexto exige mais do que o brief mensal cobre.',
    detail: 'Formato: relatório longo + datasets brutos',
  },
  {
    tag: 'Incluído em todos os relatórios',
    color: '#D4540A',
    title: 'Como usar os dados',
    desc: 'Cada entrega inclui uma seção dedicada a como aplicar os dados na prática — quais argumentos constroem, quais narrativas enfraquecem e como apresentá-los para diferentes públicos.',
    detail: 'Seção de aplicação em cada relatório',
  },
  {
    tag: 'Incluído em todos os relatórios',
    color: '#0A7B6E',
    title: 'Message framing',
    desc: 'Orientações sobre como enquadrar os dados para campanhas, negociações e incidência política. Traduzimos evidências em mensagens que funcionam — adaptadas ao público-alvo e ao momento.',
    detail: 'Por relatório: linguagem, tom e enquadramento',
  },
  {
    tag: 'Todos os planos',
    color: '#2A6B3C',
    title: 'Dados brutos para download',
    desc: 'Acesso aos datasets completos que sustentam cada análise — em CSV, XLSX e JSON — com metodologia e notas de fonte. Para que sua equipe possa continuar a análise internamente.',
    detail: 'Formato: CSV, XLSX, JSON + metodologia',
  },
]

const AREAS = [
  { name: 'Alimentação & Terra',   color: '#2A6B3C', desc: 'Segurança alimentar, agronegócio, land grabbing, soberania alimentar' },
  { name: 'Trabalho & Sindical',   color: '#1B2A4A', desc: 'Negociações coletivas, automação, condições de trabalho, salários' },
  { name: 'Clima & Energia',       color: '#D4540A', desc: 'Transição energética, financiamento fóssil, justiça climática' },
  { name: 'Economia & Finanças',   color: '#8B1A1A', desc: 'Evasão fiscal, dívida pública, desigualdade, financiamento público' },
  { name: 'Democracia & Direitos', color: '#0A7B6E', desc: 'Retrocesso democrático, financiamento de OSCs, direitos humanos' },
  { name: 'Guerra & Geopolítica',  color: '#C8102E', desc: 'Conflitos armados, gasto militar, deslocamentos forçados' },
]

const PLANS = [
  {
    name: 'Pesquisador / Jornalista',
    price: 'R$ 49',
    period: '/mês',
    color: '#1B2A4A',
    highlight: false,
    cta: 'Começar agora',
    features: [
      'Acesso completo ao Internacionalismo (site + dados)',
      'Newsletter e special reports do site',
      '1 área de interesse à escolha',
      '2 briefs mensais personalizados',
      'Seção "como usar os dados" em cada relatório',
      'Message framing para campanhas e negociações',
      'Dados brutos para download',
    ],
  },
  {
    name: 'Organização / Sindicato',
    price: 'R$ 149',
    period: '/mês',
    color: '#C8102E',
    highlight: true,
    cta: 'Assinar para sua organização',
    features: [
      'Acesso completo ao Internacionalismo (site + dados)',
      'Newsletter e special reports do site',
      'Até 3 áreas de interesse',
      '4 briefs mensais personalizados',
      'Seção "como usar os dados" em cada relatório',
      'Message framing para campanhas e negociações',
      'Relatório trimestral de contexto',
      'Dados brutos para download',
    ],
  },
  {
    name: 'Rede / Coalizão',
    price: 'R$ 390',
    period: '/mês',
    color: '#0A7B6E',
    highlight: false,
    cta: 'Falar com a equipe',
    features: [
      'Acesso completo ao Internacionalismo (site + dados)',
      'Newsletter e special reports do site',
      'Todas as áreas de interesse',
      'Briefs ilimitados',
      'Message framing e "como usar os dados" em tudo',
      'Relatórios sob encomenda',
      'Acesso para toda a equipe',
      'Suporte dedicado',
    ],
  },
]

export default function InsightsPage() {
  useParams()

  return (
    <>
      <TopBar />
      <Masthead />
      <NavStrip />

      {/* ── FAIXA DE DIFERENCIAÇÃO ── */}
      <div style={{ background: '#1B2A4A', padding: '0.75rem 1.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '8px', height: '8px', background: '#C8102E', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Assinantes do Internacionalismo Insights têm acesso a todo o conteúdo do site + relatórios personalizados
          </span>
        </div>
      </div>

      {/* ── HERO ── */}
      <div style={{ background: '#0A0A0A', padding: '5rem 1.5rem 4rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '2px', background: '#C8102E' }} />
              Inteligência para ação política
            </div>
            <h1 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(30px, 4vw, 54px)', color: '#fff', lineHeight: 1.08, marginBottom: '1.5rem', fontWeight: 400 }}>
              Insights que movem<br />organizações.
            </h1>
            <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '16px', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, marginBottom: '0.75rem', maxWidth: '420px' }}>
              Sua organização recebe análises personalizadas baseadas em dados para fortalecer campanhas, negociações e advocacy.
            </p>
            <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '400px' }}>
              Para sindicatos, ONGs, redes, pesquisadores e jornalistas que precisam de dados traduzidos em argumentos — no momento em que a ação acontece.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#planos" style={{ display: 'inline-block', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '13px 26px', textDecoration: 'none' }}>
                Ver planos
              </a>
              <a href="#o-que-voce-recebe" style={{ display: 'inline-block', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '2px' }}>
                O que está incluído →
              </a>
            </div>
          </motion.div>

          {/* Como funciona */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '1.25rem' }}>
              Como funciona
            </div>
            {[
              { n: '01', title: 'Você escolhe suas áreas', desc: 'Selecione os temas que mais impactam o trabalho da sua organização — alimentação, trabalho, clima, economia, democracia ou geopolítica.' },
              { n: '02', title: 'Recebe análises sob medida', desc: 'Nossa equipe produz relatórios adaptados ao seu contexto específico — não conteúdo genérico. O brief fala com a sua realidade.' },
              { n: '03', title: 'Usa os dados para agir', desc: 'Cada entrega vem com dados, visualizações prontas e recomendações práticas — para campanhas, negociações, audiências e advocacy.' },
            ].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.25rem', padding: '1rem 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '28px', color: '#C8102E', lineHeight: 1, flexShrink: 0, width: '40px' }}>{step.n}</div>
                <div>
                  <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>{step.title}</div>
                  <div style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── IDEAL PARA ── */}
      <div style={{ background: '#F5F5F5', borderBottom: '1px solid #E2E2E2', padding: '2rem 1.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#AAAAAA', whiteSpace: 'nowrap' }}>
            Ideal para
          </span>
          {[
            { label: 'Jornalistas',     icon: '◆' },
            { label: 'Ativistas',       icon: '◆' },
            { label: 'Mobilizadores',   icon: '◆' },
            { label: 'Sociedade civil', icon: '◆' },
            { label: 'Pesquisadores',   icon: '◆' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#C8102E', fontSize: '7px' }}>{item.icon}</span>
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10.5px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A0A0A' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── O QUE VOCÊ RECEBE ── */}
      <div id="o-que-voce-recebe" style={{ background: '#fff', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ borderTop: '3px solid #C8102E', paddingTop: '1rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C8102E', whiteSpace: 'nowrap' }}>O que você recebe</span>
            <div style={{ flex: 1, height: '1px', background: '#E2E2E2' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E2E2E2' }}>
            {PRODUCTS.map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{ background: '#fff', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem',
                  ...(i === 3 || i === 4 ? { gridColumn: i === 3 ? 'span 1' : 'span 1' } : {}) }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '3px', height: '18px', background: p.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '8.5px', letterSpacing: '0.14em', textTransform: 'uppercase', color: p.color }}>{p.tag}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '22px', color: '#0A0A0A', lineHeight: 1.2, margin: 0 }}>{p.title}</h3>
                <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: '#767676', lineHeight: 1.6, margin: 0, flex: 1 }}>{p.desc}</p>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', letterSpacing: '0.08em', textTransform: 'uppercase', paddingTop: '0.75rem', borderTop: '1px solid #E2E2E2' }}>
                  {p.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 1.5rem' }}>

        {/* ── ÁREAS DE INTERESSE ── */}
        <div style={{ padding: '3rem 0 2rem' }}>
          <div style={{ borderTop: '3px solid #1B2A4A', paddingTop: '1rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#1B2A4A', whiteSpace: 'nowrap' }}>Áreas de interesse</span>
            <div style={{ flex: 1, height: '1px', background: '#E2E2E2' }} />
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#AAAAAA', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>Escolha 1 ou mais ao assinar</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E2E2E2' }}>
            {AREAS.map((area, i) => (
              <div key={i} style={{ background: '#fff', padding: '1.5rem', cursor: 'default' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
                  <div style={{ width: '3px', height: '20px', background: area.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: area.color }}>{area.name}</span>
                </div>
                <p style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: '#767676', lineHeight: 1.5, margin: 0 }}>{area.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── PLANOS ── */}
      <div id="planos" style={{ background: '#F5F5F5', padding: '4rem 1.5rem' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8102E', marginBottom: '1rem' }}>Planos Insights</div>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(26px, 3.5vw, 44px)', color: '#0A0A0A', fontWeight: 400, lineHeight: 1.1, marginBottom: '1rem' }}>
              Inteligência no ritmo da sua organização.
            </h2>
            <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '15px', fontStyle: 'italic', color: '#767676', maxWidth: '520px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
              Todos os planos incluem acesso completo ao Internacionalismo — gráficos, dados, newsletter e special reports do site.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1.5rem', background: '#fff', border: '1px solid #E2E2E2', padding: '0.75rem 1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', background: '#E2E2E2', border: '1px solid #ccc' }} />
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#767676', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Assinatura do site — gráficos, dados e newsletter</span>
              </div>
              <span style={{ color: '#AAAAAA' }}>+</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', background: '#C8102E' }} />
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: '#C8102E', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Insights — relatórios personalizados para sua organização</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#E2E2E2' }}>
            {PLANS.map((plan) => (
              <div key={plan.name} style={{ background: plan.highlight ? '#fff' : '#FAFAFA', padding: '2.5rem 2rem', position: 'relative', boxShadow: plan.highlight ? '0 0 0 2px #C8102E' : 'none', zIndex: plan.highlight ? 1 : 0 }}>
                {plan.highlight && <div style={{ position: 'absolute', top: '-1px', left: 0, right: 0, height: '3px', background: '#C8102E' }} />}
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '8.5px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '3px 8px' }}>
                    Mais popular
                  </div>
                )}
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9.5px', letterSpacing: '0.16em', textTransform: 'uppercase', color: plan.color, marginBottom: '0.75rem' }}>{plan.name}</div>
                <div style={{ fontFamily: 'var(--ff-display)', fontSize: '40px', color: '#0A0A0A', lineHeight: 1 }}>
                  {plan.price}<span style={{ fontSize: '14px', color: '#AAAAAA', fontFamily: 'var(--ff-mono)' }}>{plan.period}</span>
                </div>
                <a href="mailto:insights@dataglobal.org" style={{
                  display: 'block', textAlign: 'center', marginTop: '1.5rem', marginBottom: '2rem',
                  background: plan.highlight ? '#C8102E' : 'transparent',
                  color: plan.highlight ? '#fff' : '#0A0A0A',
                  border: `1px solid ${plan.highlight ? '#C8102E' : '#0A0A0A'}`,
                  fontFamily: 'var(--ff-mono)', fontSize: '10px', letterSpacing: '0.15em',
                  textTransform: 'uppercase', padding: '12px', textDecoration: 'none',
                }}>
                  {plan.cta}
                </a>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {plan.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ color: plan.highlight ? '#C8102E' : '#2A6B3C', fontSize: '11px', flexShrink: 0, marginTop: '1px' }}>✓</span>
                      <span style={{ fontFamily: 'var(--ff-sans)', fontSize: '13px', color: '#3A3A3A', lineHeight: 1.4 }}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA FINAL ── */}
      <div style={{ background: '#0A0A0A', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(22px, 3vw, 40px)', color: '#fff', fontWeight: 400, marginBottom: '1rem' }}>
          Sua organização merece dados que funcionam.
        </h2>
        <p style={{ fontFamily: 'var(--ff-serif)', fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', maxWidth: '480px', margin: '0 auto 2rem', lineHeight: 1.65 }}>
          Escreva para nós e descreva o contexto da sua organização. Montamos uma proposta personalizada.
        </p>
        <a href="mailto:insights@dataglobal.org" style={{ display: 'inline-block', background: '#C8102E', color: '#fff', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '15px 36px', textDecoration: 'none' }}>
          insights@dataglobal.org
        </a>
      </div>

      <Footer />
    </>
  )
}
