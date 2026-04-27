import { FileManager } from './_components/FileManager'

export default function ArquivosPage() {
  return (
    <div style={{ padding: '40px 48px' }}>
      <h1 style={{
        fontFamily: 'Georgia, serif',
        fontSize: '28px',
        fontWeight: 700,
        color: '#0A0A0A',
        margin: '0 0 8px',
      }}>
        Arquivos
      </h1>
      <div style={{ width: '32px', height: '2px', background: '#C8102E', marginBottom: '32px' }} />
      <FileManager />
    </div>
  )
}
