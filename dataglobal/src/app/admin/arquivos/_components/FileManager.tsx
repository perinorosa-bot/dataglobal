'use client'

import { useState, useRef } from 'react'

type UploadedFile = {
  key: string
  url: string
  name: string
  size: number
  uploadedAt: string
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function FileManager() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    const form = new FormData()
    form.append('file', file)

    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error ?? 'Erro ao fazer upload')
      }
      const data: UploadedFile = await res.json()
      setFiles(prev => [data, ...prev])
    } catch (err: any) {
      setError(err.message)
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url)
    setCopied(url)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <div>
      {/* Upload area */}
      <div
        style={{
          border: '2px dashed #E0E0E0',
          borderRadius: '6px',
          padding: '32px',
          textAlign: 'center',
          marginBottom: '32px',
          background: '#FAFAFA',
          cursor: 'pointer',
        }}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          onChange={handleUpload}
          style={{ display: 'none' }}
          accept="image/*,.pdf,.csv,.json,.svg"
        />
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>↑</div>
        <div style={{ fontSize: '14px', color: '#555555', marginBottom: '4px' }}>
          {uploading ? 'Enviando…' : 'Clique para enviar um arquivo'}
        </div>
        <div style={{ fontSize: '12px', color: '#AAAAAA' }}>
          Imagens, PDF, CSV, JSON, SVG
        </div>
        {error && (
          <div style={{ marginTop: '12px', fontSize: '13px', color: '#C8102E' }}>{error}</div>
        )}
      </div>

      {/* File list */}
      {files.length === 0 ? (
        <div style={{ fontSize: '14px', color: '#BBBBBB', textAlign: 'center', padding: '24px' }}>
          Nenhum arquivo enviado nesta sessão. Os arquivos enviados anteriormente aparecem no seu bucket R2.
        </div>
      ) : (
        <div style={{
          background: '#FFFFFF',
          border: '1px solid #E8E8E8',
          borderRadius: '6px',
          overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #E8E8E8', background: '#FAFAFA' }}>
                {['Nome', 'Tamanho', 'Enviado em', 'URL'].map(h => (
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
              {files.map((f, i) => (
                <tr key={f.key} style={{ borderBottom: i < files.length - 1 ? '1px solid #F0F0F0' : 'none' }}>
                  <td style={{ padding: '12px 16px', color: '#0A0A0A' }}>{f.name}</td>
                  <td style={{ padding: '12px 16px', color: '#888888' }}>{formatBytes(f.size)}</td>
                  <td style={{ padding: '12px 16px', color: '#AAAAAA' }}>
                    {new Date(f.uploadedAt).toLocaleDateString('pt-BR')}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <button
                      onClick={() => copyUrl(f.url)}
                      style={{
                        padding: '4px 10px',
                        background: copied === f.url ? '#16A34A' : '#F0F0F0',
                        border: 'none',
                        borderRadius: '3px',
                        fontSize: '11px',
                        color: copied === f.url ? '#FFFFFF' : '#444444',
                        cursor: 'pointer',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {copied === f.url ? 'Copiado!' : 'Copiar URL'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
