// src/components/themes/ThemesGrid.tsx
import Link from 'next/link'
import type { Topic } from '@/types/infographic'

const THEME_SVGS: Record<string, React.ReactNode> = {

  /* ── 1. ENERGIA & CLIMA
         Colagem: globo com hachura + banda diagonal vermelha cortando
         (temperatura subindo através do planeta)                        ── */
  'energia-clima': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="hatch-ec" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#2e2e2e" strokeWidth="0.9"/>
        </pattern>
        <clipPath id="clip-globe-ec">
          <circle cx="230" cy="105" r="112"/>
        </clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* Globo — grande, hachura de papel recortado */}
      <circle cx="230" cy="105" r="112" fill="#141414"/>
      <rect x="0" y="0" width="320" height="200" fill="url(#hatch-ec)" clipPath="url(#clip-globe-ec)" opacity="0.8"/>
      {/* Latitudes */}
      <ellipse cx="230" cy="105" rx="112" ry="36" fill="none" stroke="#222" strokeWidth="1"/>
      <ellipse cx="230" cy="105" rx="112" ry="74" fill="none" stroke="#1c1c1c" strokeWidth="0.8"/>
      <line x1="118" y1="105" x2="342" y2="105" stroke="#222" strokeWidth="1"/>
      {/* Contorno do globo */}
      <circle cx="230" cy="105" r="112" fill="none" stroke="#282828" strokeWidth="1.5"/>

      {/* Chaminés industriais — esquerda, recortadas */}
      <rect x="0"  y="135" width="24" height="65" fill="#181818"/>
      <rect x="28" y="118" width="18" height="82" fill="#161616"/>
      <rect x="50" y="128" width="22" height="72" fill="#181818"/>
      <rect x="76" y="140" width="16" height="60" fill="#161616"/>
      {/* Fumaça circular */}
      <circle cx="12"  cy="132" r="10" fill="#1d1d1d" opacity="0.85"/>
      <circle cx="20"  cy="124" r="7"  fill="#1e1e1e" opacity="0.7"/>
      <circle cx="37"  cy="115" r="9"  fill="#1d1d1d" opacity="0.85"/>
      <circle cx="61"  cy="125" r="10" fill="#1d1d1d" opacity="0.8"/>

      {/* BANDA DIAGONAL VERMELHA — o elemento de colagem principal
           representa a curva de temperatura cortando o planeta        */}
      <path d="M 0 192 L 72 148 L 160 95 L 258 32 L 320 8
               L 320 42 L 258 66 L 160 125 L 72 178 L 0 200 Z"
        fill="#C8102E" opacity="0.86"/>
      {/* Borda da banda */}
      <line x1="0" y1="192" x2="320" y2="8"   stroke="#ff3355" strokeWidth="1" opacity="0.35"/>
      <line x1="0" y1="200" x2="320" y2="42"  stroke="#8B0A1F" strokeWidth="1" opacity="0.4"/>
    </svg>
  ),

  /* ── 2. TERRA & ALIMENTAÇÃO
         Colagem: patchwork aéreo de parcelas de terra (como foto de satélite
         recortada em grade) + globo overlay translúcido + mancha vermelha
         na zona de crise alimentar                                     ── */
  'terra-alimentacao': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="dots-ta" patternUnits="userSpaceOnUse" width="7" height="7">
          <circle cx="3.5" cy="3.5" r="1.1" fill="#333" opacity="0.55"/>
        </pattern>
        <pattern id="hatch-ta" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#353535" strokeWidth="0.7"/>
        </pattern>
        <pattern id="cross-ta" patternUnits="userSpaceOnUse" width="8" height="8">
          <line x1="0" y1="4" x2="8" y2="4" stroke="#2e2e2e" strokeWidth="0.7"/>
          <line x1="4" y1="0" x2="4" y2="8" stroke="#2e2e2e" strokeWidth="0.7"/>
        </pattern>
        <clipPath id="clip-globe-ta">
          <circle cx="232" cy="118" r="70"/>
        </clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* Patchwork — parcelas de terra (vista aérea recortada) */}
      <rect x="0"   y="0"   width="80" height="67" fill="#171717"/>
      <rect x="80"  y="0"   width="80" height="67" fill="#141414"/>
      <rect x="160" y="0"   width="80" height="67" fill="#1a1a1a"/>
      <rect x="240" y="0"   width="80" height="67" fill="#161616"/>
      <rect x="0"   y="67"  width="80" height="66" fill="#151515"/>
      <rect x="80"  y="67"  width="80" height="66" fill="#191919"/>
      <rect x="160" y="67"  width="80" height="66" fill="#161616"/>
      <rect x="240" y="67"  width="80" height="66" fill="#1c1c1c"/>
      <rect x="0"   y="133" width="80" height="67" fill="#181818"/>
      <rect x="80"  y="133" width="80" height="67" fill="#141414"/>
      <rect x="160" y="133" width="80" height="67" fill="#1b1b1b"/>
      <rect x="240" y="133" width="80" height="67" fill="#171717"/>

      {/* Texturas diferentes por parcela — "papel recortado" */}
      <rect x="0"   y="0"   width="80" height="67" fill="url(#dots-ta)"  opacity="0.7"/>
      <rect x="160" y="0"   width="80" height="67" fill="url(#hatch-ta)" opacity="0.7"/>
      <rect x="240" y="67"  width="80" height="66" fill="url(#dots-ta)"  opacity="0.6"/>
      <rect x="0"   y="67"  width="80" height="66" fill="url(#hatch-ta)" opacity="0.6"/>
      <rect x="80"  y="133" width="80" height="67" fill="url(#cross-ta)" opacity="0.7"/>
      <rect x="240" y="133" width="80" height="67" fill="url(#hatch-ta)" opacity="0.5"/>
      <rect x="160" y="133" width="80" height="67" fill="url(#dots-ta)"  opacity="0.6"/>

      {/* Linhas de corte da grade */}
      <line x1="80"  y1="0" x2="80"  y2="200" stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="160" y1="0" x2="160" y2="200" stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="240" y1="0" x2="240" y2="200" stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="0" y1="67"  x2="320" y2="67"  stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="0" y1="133" x2="320" y2="133" stroke="#0A0A0A" strokeWidth="2.5"/>

      {/* MANCHA VERMELHA — zona de crise alimentar */}
      <rect x="80" y="67" width="80" height="66" fill="#C8102E" opacity="0.78"/>

      {/* Globo overlay — colagem sobre o patchwork */}
      <circle cx="232" cy="118" r="70" fill="#0A0A0A" opacity="0.68"/>
      <rect x="0" y="0" width="320" height="200" fill="url(#dots-ta)"
        clipPath="url(#clip-globe-ta)" opacity="0.3"/>
      <ellipse cx="232" cy="118" rx="70" ry="22" fill="none" stroke="#303030" strokeWidth="1"/>
      <ellipse cx="232" cy="118" rx="42" ry="70" fill="none" stroke="#282828" strokeWidth="0.8"/>
      <circle cx="232" cy="118" r="70" fill="none" stroke="#C8102E" strokeWidth="1.5" opacity="0.6"/>
    </svg>
  ),

  /* ── 3. FUTUROS PÚBLICOS
         Colagem: colunata neoclássica com textura de pontos +
         faixa vermelha cortando horizontalmente +
         grid de cidadãos (acesso vs exclusão)                         ── */
  'futuros-publicos': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="dots-pu" patternUnits="userSpaceOnUse" width="8" height="8">
          <circle cx="4" cy="4" r="1.2" fill="#2c2c2c" opacity="0.65"/>
        </pattern>
        <clipPath id="clip-building-pu">
          <polygon points="52,56 160,14 268,56 268,162 52,162"/>
        </clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>
      {/* Fundo com textura suave */}
      <rect width="320" height="200" fill="url(#dots-pu)" opacity="0.5"/>

      {/* Frontão triangular */}
      <polygon points="52,56 160,14 268,56" fill="#1c1c1c" stroke="#2a2a2a" strokeWidth="1.5"/>

      {/* Colunas — bold, largas */}
      <rect x="60"  y="56" width="22" height="106" fill="#1e1e1e"/>
      <rect x="92"  y="56" width="22" height="106" fill="#1a1a1a"/>
      <rect x="124" y="56" width="22" height="106" fill="#1e1e1e"/>
      <rect x="156" y="56" width="22" height="106" fill="#1a1a1a"/>
      <rect x="188" y="56" width="22" height="106" fill="#1e1e1e"/>
      <rect x="220" y="56" width="22" height="106" fill="#1a1a1a"/>
      <rect x="246" y="56" width="22" height="106" fill="#1e1e1e"/>

      {/* Textura de hachura nas colunas */}
      <rect x="0" y="0" width="320" height="200" fill="url(#dots-pu)"
        clipPath="url(#clip-building-pu)" opacity="0.55"/>

      {/* Base */}
      <rect x="46"  y="160" width="228" height="12" fill="#252525"/>
      <rect x="38"  y="168" width="244" height="8"  fill="#202020"/>

      {/* FAIXA VERMELHA HORIZONTAL — corta a arquitetura (colagem) */}
      <rect x="0" y="82" width="320" height="24" fill="#C8102E" opacity="0.84"/>

      {/* Cidadãos abaixo — dots: vermelho = excluídos, cinza = incluídos */}
      {Array.from({ length: 20 }, (_, i) => (
        <circle key={i}
          cx={22 + (i % 10) * 30}
          cy={184 + Math.floor(i / 10) * 12}
          r="4.5"
          fill={i < 7 ? '#C8102E' : '#2a2a2a'}
          opacity={i < 7 ? 0.88 : 0.55}
        />
      ))}
    </svg>
  ),

  /* ── 4. COMÉRCIO & INVESTIMENTO
         Colagem: dois círculos Venn (exportações / importações)
         com texturas diferentes + interseção em vermelho sólido +
         setas de fluxo                                                 ── */
  'comercio-investimento': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="hatch-v-ci" patternUnits="userSpaceOnUse" width="6" height="6">
          <line x1="3" y1="0" x2="3" y2="6" stroke="#2e2e2e" strokeWidth="0.9"/>
        </pattern>
        <pattern id="hatch-h-ci" patternUnits="userSpaceOnUse" width="6" height="6">
          <line x1="0" y1="3" x2="6" y2="3" stroke="#2e2e2e" strokeWidth="0.9"/>
        </pattern>
        <clipPath id="clip-left-ci">
          <circle cx="118" cy="100" r="92"/>
        </clipPath>
        <clipPath id="clip-right-ci">
          <circle cx="202" cy="100" r="92"/>
        </clipPath>
        <clipPath id="clip-intersect-ci">
          <circle cx="202" cy="100" r="92"/>
        </clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* Círculo esquerdo — base */}
      <circle cx="118" cy="100" r="92" fill="#141414"/>
      {/* Textura vertical */}
      <rect x="0" y="0" width="320" height="200"
        fill="url(#hatch-v-ci)" clipPath="url(#clip-left-ci)" opacity="0.85"/>

      {/* Círculo direito — base */}
      <circle cx="202" cy="100" r="92" fill="#181818"/>
      {/* Textura horizontal */}
      <rect x="0" y="0" width="320" height="200"
        fill="url(#hatch-h-ci)" clipPath="url(#clip-right-ci)" opacity="0.85"/>

      {/* INTERSEÇÃO VERMELHA — o ponto de troca */}
      <circle cx="118" cy="100" r="92"
        fill="#C8102E" opacity="0.78"
        clipPath="url(#clip-intersect-ci)"/>

      {/* Contornos */}
      <circle cx="118" cy="100" r="92" fill="none" stroke="#303030" strokeWidth="1.5"/>
      <circle cx="202" cy="100" r="92" fill="none" stroke="#303030" strokeWidth="1.5"/>

      {/* Setas de fluxo */}
      <line x1="22" y1="100" x2="72" y2="100" stroke="#444" strokeWidth="1.5"/>
      <polygon points="72,95 84,100 72,105" fill="#444"/>
      <line x1="298" y1="100" x2="248" y2="100" stroke="#444" strokeWidth="1.5"/>
      <polygon points="248,95 236,100 248,105" fill="#444"/>
    </svg>
  ),

  /* ── 5. PODER CORPORATIVO
         Colagem: MINIMAL — uma única torre vermelha dominante
         sobre formas cinzas minúsculas. Stark, sem adornos.            ── */
  'poder-corporativo': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="hatch-pc" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#8B0A1F" strokeWidth="0.6" opacity="0.5"/>
        </pattern>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* Sombra da torre — projeção dramática */}
      <path d="M 148 200 L 180 200 L 280 200 L 188 6 Z"
        fill="#C8102E" opacity="0.06"/>

      {/* Torres pequenas — empresas comuns, ínfimas */}
      <rect x="8"   y="162" width="16" height="38" fill="#1c1c1c"/>
      <rect x="28"  y="152" width="13" height="48" fill="#191919"/>
      <rect x="45"  y="165" width="14" height="35" fill="#1c1c1c"/>
      <rect x="63"  y="155" width="12" height="45" fill="#191919"/>
      <rect x="79"  y="168" width="15" height="32" fill="#1c1c1c"/>
      <rect x="98"  y="158" width="12" height="42" fill="#191919"/>
      <rect x="250" y="155" width="16" height="45" fill="#191919"/>
      <rect x="270" y="162" width="12" height="38" fill="#1c1c1c"/>
      <rect x="286" y="168" width="16" height="32" fill="#191919"/>
      <rect x="302" y="158" width="14" height="42" fill="#1c1c1c"/>

      {/* Janelas das pequenas — mínimas */}
      {[0,1,2,3,4].map(i => (
        <rect key={i} x={10 + i * 19} y={166} width="5" height="3" fill="#252525" opacity="0.7"/>
      ))}

      {/* TORRE DOMINANTE — vermelha, singular, ocupa metade da altura */}
      <rect x="142" y="6" width="56" height="194" fill="#C8102E"/>
      {/* Textura interna da torre */}
      <rect x="142" y="6" width="56" height="194" fill="url(#hatch-pc)" opacity="0.6"/>
      {/* Janelas da torre */}
      {Array.from({ length: 36 }, (_, i) => {
        const row = Math.floor(i / 3)
        const col = i % 3
        return (
          <rect key={i}
            x={150 + col * 15} y={18 + row * 14}
            width="8" height="7"
            fill="#8B0A1F" opacity="0.65}"/>
        )
      })}
      {/* Topo brilhante */}
      <rect x="142" y="6" width="56" height="5" fill="#ff2244" opacity="0.45"/>
      <line x1="142" y1="6" x2="198" y2="6" stroke="#ff4466" strokeWidth="1.5" opacity="0.5"/>
    </svg>
  ),

  /* ── 6. GUERRA & PACIFICAÇÃO
         Colagem: fragmentos de mapa (continentes abstratos) +
         retículo vermelho sobreposto — o alvo como metáfora do conflito ── */
  'guerra-pacificacao': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="hatch-gp" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#1e1e1e" strokeWidth="0.8"/>
        </pattern>
        <clipPath id="clip-c1-gp"><path d="M 12 50 Q 35 36 62 48 Q 84 42 98 58 Q 106 74 90 83 Q 63 92 36 84 Q 14 74 12 50 Z"/></clipPath>
        <clipPath id="clip-c2-gp"><path d="M 105 44 Q 124 34 140 44 Q 152 48 156 62 Q 152 76 138 82 Q 120 87 106 75 Q 94 62 105 44 Z"/></clipPath>
        <clipPath id="clip-c3-gp"><path d="M 28 96 Q 55 86 74 97 Q 86 107 80 120 Q 62 130 38 120 Q 22 110 28 96 Z"/></clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>
      {/* Textura diagonal geral */}
      <rect width="320" height="200" fill="url(#hatch-gp)" opacity="0.35"/>

      {/* Continentes — fragmentos de mapa recortados */}
      <path d="M 12 50 Q 35 36 62 48 Q 84 42 98 58 Q 106 74 90 83 Q 63 92 36 84 Q 14 74 12 50 Z"
        fill="#1c1c1c" stroke="#282828" strokeWidth="1"/>
      <path d="M 105 44 Q 124 34 140 44 Q 152 48 156 62 Q 152 76 138 82 Q 120 87 106 75 Q 94 62 105 44 Z"
        fill="#191919" stroke="#252525" strokeWidth="1"/>
      <path d="M 28 96 Q 55 86 74 97 Q 86 107 80 120 Q 62 130 38 120 Q 22 110 28 96 Z"
        fill="#1e1e1e" stroke="#282828" strokeWidth="1"/>
      <path d="M 85 92 Q 110 82 128 96 Q 140 108 132 122 Q 114 132 94 122 Q 78 110 85 92 Z"
        fill="#191919" stroke="#252525" strokeWidth="1"/>
      <path d="M 135 105 Q 158 96 172 108 Q 180 120 172 132 Q 154 140 138 130 Q 126 118 135 105 Z"
        fill="#1c1c1c" stroke="#282828" strokeWidth="1"/>

      {/* RETÍCULO — a colagem editorial central */}
      {/* Círculos externos */}
      <circle cx="222" cy="100" r="72"  fill="none" stroke="#2a2a2a" strokeWidth="2"/>
      <circle cx="222" cy="100" r="48"  fill="none" stroke="#252525" strokeWidth="1.5"/>
      <circle cx="222" cy="100" r="26"  fill="none" stroke="#303030" strokeWidth="1"/>
      {/* Círculo interno — vermelho */}
      <circle cx="222" cy="100" r="14"  fill="none" stroke="#C8102E" strokeWidth="2.2"/>
      {/* Centro */}
      <circle cx="222" cy="100" r="4.5" fill="#C8102E"/>
      {/* Linhas de mira — VERMELHAS */}
      <line x1="146" y1="100" x2="202" y2="100" stroke="#C8102E" strokeWidth="1.8" opacity="0.85"/>
      <line x1="242" y1="100" x2="298" y2="100" stroke="#C8102E" strokeWidth="1.8" opacity="0.85"/>
      <line x1="222" y1="24"  x2="222" y2="80"  stroke="#C8102E" strokeWidth="1.8" opacity="0.85"/>
      <line x1="222" y1="120" x2="222" y2="176" stroke="#C8102E" strokeWidth="1.8" opacity="0.85"/>
      {/* Diagonais de tensão */}
      <line x1="170" y1="48"  x2="196" y2="74"  stroke="#333" strokeWidth="1" opacity="0.5"/>
      <line x1="274" y1="48"  x2="248" y2="74"  stroke="#333" strokeWidth="1" opacity="0.5"/>
      <line x1="170" y1="152" x2="196" y2="126" stroke="#333" strokeWidth="1" opacity="0.5"/>
      <line x1="274" y1="152" x2="248" y2="126" stroke="#333" strokeWidth="1" opacity="0.5"/>
    </svg>
  ),

  /* ── 7. DROGAS & DEMOCRACIA
         Colagem: dois mundos separados por uma faixa vermelha vertical —
         esquerda: ordem/democracia (grid de pontos regulares)
         direita: fragmentação/caos (formas irregulares)                ── */
  'drogas-democracia': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="dots-dd" patternUnits="userSpaceOnUse" width="8" height="8">
          <circle cx="4" cy="4" r="1.4" fill="#2a2a2a" opacity="0.75"/>
        </pattern>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* LADO ESQUERDO — ordem, democracia */}
      <rect x="0" y="0" width="148" height="200" fill="#111"/>
      <rect x="0" y="0" width="148" height="200" fill="url(#dots-dd)" opacity="0.9"/>
      {/* Grid de votos regulares */}
      {Array.from({ length: 54 }, (_, i) => {
        const col = i % 9
        const row = Math.floor(i / 9)
        return (
          <circle key={i}
            cx={12 + col * 14}
            cy={22 + row * 26}
            r="4.5"
            fill={i < 18 ? '#C8102E' : '#252525'}
            opacity={i < 18 ? 0.85 : 0.6}
          />
        )
      })}

      {/* LADO DIREITO — fragmentação/caos */}
      <rect x="164" y="0" width="156" height="200" fill="#0c0c0c"/>
      {/* Formas irregulares, rotacionadas */}
      <rect x="182" y="14"  width="52" height="30" fill="#1c1c1c" transform="rotate(9, 208, 29)"/>
      <rect x="248" y="28"  width="38" height="22" fill="#181818" transform="rotate(-7, 267, 39)"/>
      <rect x="168" y="58"  width="64" height="20" fill="#1e1e1e" transform="rotate(14, 200, 68)"/>
      <rect x="230" y="76"  width="48" height="28" fill="#1a1a1a" transform="rotate(-9, 254, 90)"/>
      <rect x="170" y="108" width="44" height="24" fill="#1c1c1c" transform="rotate(6, 192, 120)"/>
      <rect x="236" y="118" width="58" height="20" fill="#181818" transform="rotate(-11, 265, 128)"/>
      <rect x="172" y="152" width="40" height="28" fill="#1e1e1e" transform="rotate(8, 192, 166)"/>
      <rect x="258" y="145" width="46" height="30" fill="#1a1a1a" transform="rotate(-6, 281, 160)"/>
      <rect x="200" y="168" width="55" height="22" fill="#1c1c1c" transform="rotate(10, 227, 179)"/>

      {/* FAIXA VERMELHA VERTICAL — a divisão da colagem */}
      <rect x="148" y="0" width="16" height="200" fill="#C8102E" opacity="0.88"/>

      {/* Checkmark democrático — esquerda */}
      <polyline points="38,108 56,130 96,86"
        fill="none" stroke="#C8102E" strokeWidth="4.5"
        strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
    </svg>
  ),

  /* ── 8. ECONOMIA & PODER
         Colagem: pirâmide da riqueza com textura de pontos na base (a massa)
         e topo sólido em vermelho (os poucos) — a curva de Lorenz
         materializada como forma geométrica                            ── */
  'economia-poder': (
    <svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <defs>
        <pattern id="dots-ep" patternUnits="userSpaceOnUse" width="9" height="9">
          <circle cx="4.5" cy="4.5" r="1.5" fill="#272727" opacity="0.8"/>
        </pattern>
        <pattern id="hatch-ep" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke="#252525" strokeWidth="0.7"/>
        </pattern>
        <clipPath id="clip-base-ep">
          <polygon points="8,192 312,192 245,128 75,128"/>
        </clipPath>
        <clipPath id="clip-mid-ep">
          <polygon points="75,128 245,128 215,76 105,76"/>
        </clipPath>
      </defs>
      <rect width="320" height="200" fill="#0A0A0A"/>

      {/* Camada 3 — base da pirâmide (a maioria, a massa) */}
      <polygon points="8,192 312,192 245,128 75,128" fill="#191919"/>
      <polygon points="8,192 312,192 245,128 75,128"
        fill="url(#dots-ep)" opacity="0.9"/>

      {/* Camada 2 — classe média */}
      <polygon points="75,128 245,128 215,76 105,76" fill="#161616"/>
      <polygon points="75,128 245,128 215,76 105,76"
        fill="url(#hatch-ep)" opacity="0.8"/>

      {/* Camada 1 — elite */}
      <polygon points="105,76 215,76 188,38 132,38" fill="#131313"/>

      {/* TOPO — vermelho, o 1% */}
      <polygon points="132,38 188,38 160,6" fill="#C8102E"/>
      {/* Linha luminosa no topo */}
      <line x1="132" y1="38" x2="188" y2="38"
        stroke="#C8102E" strokeWidth="1.5" opacity="0.5"/>

      {/* Divisores de camada */}
      <line x1="75"  y1="128" x2="245" y2="128" stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="105" y1="76"  x2="215" y2="76"  stroke="#0A0A0A" strokeWidth="2.5"/>
      <line x1="132" y1="38"  x2="188" y2="38"  stroke="#0A0A0A" strokeWidth="2"/>

      {/* Ponto do topo — os pouquíssimos */}
      <circle cx="160" cy="6" r="5"  fill="#C8102E"/>
      <circle cx="160" cy="6" r="11" fill="#C8102E" opacity="0.18"/>

      {/* Dots da base — a massa de pessoas */}
      {Array.from({ length: 28 }, (_, i) => (
        <circle key={i}
          cx={24 + (i % 14) * 20}
          cy={182}
          r="3"
          fill="#2e2e2e"
          opacity="0.65"
        />
      ))}
    </svg>
  ),
}

interface Props { topics: Topic[] }

export function ThemesGrid({ topics }: Props) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid #E2E2E2', marginBottom: '2rem' }}>
      {topics.map((topic) => (
        <Link key={topic.slug} href={`/tema/${topic.slug}`} style={{ textDecoration: 'none' }}>
          <div
            className="theme-cell"
            style={{ position: 'relative', overflow: 'hidden', background: '#0A0A0A', height: '180px', borderRight: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a', cursor: 'pointer' }}
          >
            {/* Top color bar */}
            <div
              className="theme-cell-topbar"
              style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: topic.color, zIndex: 4 }}
            />
            {/* Red triangle corner accent */}
            <div style={{
              position: 'absolute', top: 0, left: 0, zIndex: 2,
              width: 0, height: 0, borderStyle: 'solid',
              borderWidth: '44px 44px 0 0',
              borderColor: '#C8102E transparent transparent transparent',
            }} />
            {/* SVG illustration */}
            <div
              className="theme-cell-bg"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              {THEME_SVGS[topic.slug] ?? null}
            </div>
            {/* Info overlay */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '0.6rem 0.85rem 0.75rem',
              background: 'linear-gradient(to top, rgba(0,0,0,0.96) 60%, transparent)',
              zIndex: 3,
            }}>
              <div style={{ fontFamily: 'var(--ff-display)', fontSize: '14px', fontWeight: 400, color: '#fff', lineHeight: 1.15, marginBottom: '2px' }}>
                {topic.name}
              </div>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {topic.count ?? 0} infográficos
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
