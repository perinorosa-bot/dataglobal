// src/lib/colors.ts

export const TOPIC_COLORS: Record<string, string> = {
  'energia-clima':         '#D4540A',
  'terra-alimentacao':     '#2A6B3C',
  'futuros-publicos':      '#1A4F8A',
  'comercio-investimento': '#6B2FA0',
  'poder-corporativo':     '#0A0A0A',
  'guerra-pacificacao':    '#C8102E',
  'drogas-democracia':     '#0A7B6E',
  'economia-poder':        '#8B1A1A',
}

export const CHART_PALETTES: Record<string, string[]> = {
  default:  ['#C8102E','#1B2A4A','#D4540A','#2A6B3C','#6B2FA0','#0A7B6E','#8B1A1A','#1A4F8A'],
  diverging: ['#C8102E','#E8A0A0','#E2E2E2','#7BAFD4','#1A4F8A'],
  sequential: ['#FDE8EC','#F5A8B8','#E86A84','#C8102E','#8B0A1E'],
  warm: ['#FFF3E0','#FFB74D','#F57C00','#D4540A','#8B3A0A'],
  cool: ['#E3F2FD','#64B5F6','#1976D2','#1A4F8A','#0D2B5C'],
}

export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1,3), 16)
  const g = parseInt(hex.slice(3,5), 16)
  const b = parseInt(hex.slice(5,7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

export const RED   = '#C8102E'
export const NAVY  = '#1B2A4A'
export const GRAY5 = '#E2E2E2'
