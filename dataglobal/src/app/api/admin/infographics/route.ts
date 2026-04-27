import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const infographics = await db.infographic.findMany({
    orderBy: { createdAt: 'desc' },
    include: { topic: { select: { id: true, name: true, color: true } } },
  })
  return NextResponse.json(infographics)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { title, subtitle, topicId, chartType, data, source, sourceUrl, featured } = body

  if (!title || !topicId || !chartType || !data || !source) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const infographic = await db.infographic.create({
    data: { title, subtitle, topicId, chartType, data, source, sourceUrl, featured: featured ?? false },
  })
  return NextResponse.json(infographic, { status: 201 })
}

export async function DELETE(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  await db.infographic.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
