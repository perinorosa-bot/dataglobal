// src/lib/export.ts
'use client'

import { toPng, toSvg } from 'html-to-image'
import jsPDF from 'jspdf'

export async function exportToPng(element: HTMLElement, filename: string) {
  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 2,
    backgroundColor: '#FFFFFF',
    filter: (node) => !node.classList?.contains('no-export'),
  })
  const link = document.createElement('a')
  link.download = `${filename}.png`
  link.href = dataUrl
  link.click()
}

export async function exportToSvg(element: HTMLElement, filename: string) {
  const dataUrl = await toSvg(element, {
    backgroundColor: '#FFFFFF',
    filter: (node) => !node.classList?.contains('no-export'),
  })
  const link = document.createElement('a')
  link.download = `${filename}.svg`
  link.href = dataUrl
  link.click()
}

export function exportToCsv(data: Record<string, any>[], filename: string) {
  if (!data.length) return
  const headers = Object.keys(data[0])
  const rows = data.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','))
  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url  = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = `${filename}.csv`
  link.href = url
  link.click()
  URL.revokeObjectURL(url)
}

export async function exportToPdf(element: HTMLElement, title: string, filename: string) {
  const dataUrl = await toPng(element, { quality: 1, pixelRatio: 2, backgroundColor: '#FFFFFF' })
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [1200, 630] })
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.text(title, 40, 30)
  pdf.setFontSize(8)
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(150)
  pdf.text('internationalism.org', 40, 620)
  pdf.addImage(dataUrl, 'PNG', 40, 45, 1120, 560)
  pdf.save(`${filename}.pdf`)
}

export function generateEmbedCode(infographicId: string, width = 700, height = 500): string {
  const url = `https://internationalism.org/embed/${infographicId}`
  return `<iframe
  src="${url}"
  width="${width}"
  height="${height}"
  frameborder="0"
  scrolling="no"
  title="Internacionalismo — Infográfico"
  style="border:1px solid #e2e2e2;"
></iframe>
<p style="font-family:sans-serif;font-size:11px;color:#999;margin:4px 0 0;">
  Fonte: <a href="https://internationalism.org" style="color:#C8102E;">Internacionalismo</a>
</p>`
}
