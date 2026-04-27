'use client'

import { useState } from 'react'
import type { Subscriber } from '@prisma/client'

const PLAN_LABELS: Record<string, string> = { FREE: 'Free', BASIC: 'Basic', PRO: 'Pro' }
const STATUS_LABELS: Record<string, string> = {
  ACTIVE: 'Ativo',
  CANCELLED: 'Cancelado',
  EXPIRED: 'Expirado',
  PENDING: 'Pendente',
}
const STATUS_COLORS: Record<string, string> = {
  ACTIVE: '#16A34A',
  CANCELLED: '#DC2626',
  EXPIRED: '#D97706',
  PENDING: '#6366F1',
}

export function SubscriberTable({ subscribers }: { subscribers: Subscriber[] }) {
  const [search, setSearch] = useState('')
  const [planFilter, setPlanFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = subscribers.filter(s => {
    const matchSearch = !search ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.name ?? '').toLowerCase().includes(search.toLowerCase())
    const matchPlan = !planFilter || s.plan === planFilter
    const matchStatus = !statusFilter || s.status === statusFilter
    return matchSearch && matchPlan && matchStatus
  })

  const inputStyle = {
    padding: '8px 12px',
    background: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    fontSize: '13px',
    color: '#0A0A0A',
    outline: 'none',
  }

  return (
    <div>
      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <input
          type="search"
          placeholder="Buscar por email ou nome…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ ...inputStyle, width: '260px' }}
        />
        <select value={planFilter} onChange={e => setPlanFilter(e.target.value)} style={inputStyle}>
          <option value="">Todos os planos</option>
          <option value="FREE">Free</option>
          <option value="BASIC">Basic</option>
          <option value="PRO">Pro</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={inputStyle}>
          <option value="">Todos os status</option>
          <option value="ACTIVE">Ativo</option>
          <option value="CANCELLED">Cancelado</option>
          <option value="EXPIRED">Expirado</option>
          <option value="PENDING">Pendente</option>
        </select>
        <span style={{ fontSize: '13px', color: '#999999', alignSelf: 'center' }}>
          {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E8E8E8',
        borderRadius: '6px',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #E8E8E8', background: '#FAFAFA' }}>
              {['Nome', 'Email', 'Plano', 'Status', 'Locale', 'Cadastro'].map(h => (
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
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#BBBBBB', fontSize: '14px' }}>
                  Nenhum assinante encontrado.
                </td>
              </tr>
            )}
            {filtered.map((s, i) => (
              <tr
                key={s.id}
                style={{
                  borderBottom: i < filtered.length - 1 ? '1px solid #F0F0F0' : 'none',
                }}
              >
                <td style={{ padding: '12px 16px', color: '#0A0A0A' }}>{s.name ?? '—'}</td>
                <td style={{ padding: '12px 16px', color: '#444444', fontFamily: 'monospace' }}>{s.email}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    padding: '2px 8px',
                    borderRadius: '3px',
                    fontSize: '11px',
                    fontWeight: 600,
                    background: s.plan === 'PRO' ? '#C8102E' : s.plan === 'BASIC' ? '#1E40AF' : '#E8E8E8',
                    color: s.plan === 'FREE' ? '#666666' : '#FFFFFF',
                    letterSpacing: '0.04em',
                  }}>
                    {PLAN_LABELS[s.plan]}
                  </span>
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    fontSize: '12px',
                    color: STATUS_COLORS[s.status],
                    fontWeight: 500,
                  }}>
                    {STATUS_LABELS[s.status]}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: '#888888', textTransform: 'uppercase', fontSize: '11px' }}>{s.locale}</td>
                <td style={{ padding: '12px 16px', color: '#AAAAAA' }}>
                  {new Date(s.createdAt).toLocaleDateString('pt-BR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
