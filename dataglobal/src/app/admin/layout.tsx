// src/app/admin/layout.tsx
import type { Metadata } from 'next'
import { AdminSidebar } from './_components/AdminSidebar'
import { auth } from '@/auth'

export const metadata: Metadata = { title: 'Admin — Internacionalismo' }

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  const isLoginPage = false // middleware handles redirect, layout renders for all /admin

  if (!session) {
    // Login page renders without sidebar
    return (
      <html lang="pt">
        <body style={{ margin: 0, background: '#0A0A0A', fontFamily: 'system-ui, sans-serif' }}>
          {children}
        </body>
      </html>
    )
  }

  return (
    <html lang="pt">
      <body style={{ margin: 0, display: 'flex', minHeight: '100vh', background: '#F5F5F5', fontFamily: 'system-ui, sans-serif' }}>
        <AdminSidebar />
        <main style={{ flex: 1, marginLeft: '220px', minHeight: '100vh' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
