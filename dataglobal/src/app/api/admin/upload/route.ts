import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { uploadToR2 } from '@/lib/r2'

const MAX_SIZE = 10 * 1024 * 1024 // 10 MB

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await req.formData()
  const file = formData.get('file') as File | null

  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  if (file.size > MAX_SIZE) return NextResponse.json({ error: 'File too large (max 10 MB)' }, { status: 400 })

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const ext = file.name.split('.').pop() ?? 'bin'
  const key = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

  const url = await uploadToR2(key, buffer, file.type)

  return NextResponse.json({
    key,
    url,
    name: file.name,
    size: file.size,
    uploadedAt: new Date().toISOString(),
  })
}
