'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: '▪' },
  { href: '/admin/assinantes', label: 'Assinantes', icon: '◈' },
  { href: '/admin/conteudo', label: 'Conteúdo', icon: '◉' },
  { href: '/admin/arquivos', label: 'Arquivos', icon: '◫' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '220px',
      height: '100vh',
      background: '#111111',
      borderRight: '1px solid #222222',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px 20px 20px',
        borderBottom: '1px solid #222222',
      }}>
        <div style={{
          fontFamily: 'Georgia, serif',
          fontSize: '15px',
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}>
          Internacionalismo
        </div>
        <div style={{
          marginTop: '2px',
          fontSize: '10px',
          color: '#555555',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}>
          Admin
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        {NAV.map(({ href, label, icon }) => {
          const active = href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(href)

          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 20px',
                fontSize: '13px',
                color: active ? '#FFFFFF' : '#777777',
                background: active ? '#1A1A1A' : 'transparent',
                borderLeft: active ? '2px solid #C8102E' : '2px solid transparent',
                textDecoration: 'none',
                transition: 'color 0.15s, background 0.15s',
                letterSpacing: '0.02em',
              }}
            >
              <span style={{ fontSize: '10px', color: active ? '#C8102E' : '#444444' }}>{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Sign out */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid #222222' }}>
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          style={{
            width: '100%',
            padding: '8px 12px',
            background: 'transparent',
            border: '1px solid #333333',
            borderRadius: '4px',
            color: '#555555',
            fontSize: '12px',
            cursor: 'pointer',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          Sair
        </button>
      </div>
    </aside>
  )
}
