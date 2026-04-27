// src/lib/format.ts

export function formatNumber(value: number, locale = 'pt-BR'): string {
  if (value >= 1_000_000_000_000) return `${(value / 1_000_000_000_000).toFixed(1)} tri`
  if (value >= 1_000_000_000)     return `${(value / 1_000_000_000).toFixed(1)} bi`
  if (value >= 1_000_000)         return `${(value / 1_000_000).toFixed(1)} mi`
  if (value >= 1_000)             return new Intl.NumberFormat(locale).format(value)
  return String(value)
}

export function formatCurrency(value: number, currency = 'USD', locale = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency', currency, maximumFractionDigits: 0
  }).format(value)
}

export function formatDate(dateStr: string, locale = 'pt-BR'): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(dateStr))
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
