// src/app/api/infographics/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const topicSlug = searchParams.get('topic')
  const chartType = searchParams.get('chartType')
  const featured  = searchParams.get('featured')
  const limit     = parseInt(searchParams.get('limit') ?? '20')
  const page      = parseInt(searchParams.get('page') ?? '1')
  const skip      = (page - 1) * limit

  const where: any = {}
  if (topicSlug) where.topic  = { slug: topicSlug }
  if (chartType) where.chartType = chartType
  if (featured === 'true') where.featured = true

  const [infographics, total] = await Promise.all([
    db.infographic.findMany({
      where,
      include: { topic: true },
      orderBy: { publishedAt: 'desc' },
      take: limit,
      skip,
    }),
    db.infographic.count({ where }),
  ])

  return NextResponse.json({
    data: infographics,
    meta: { total, page, limit, pages: Math.ceil(total / limit) },
  })
}

export async function POST(req: NextRequest) {
  const body = await req.json()

  // Validate required fields
  if (!body.title || !body.topicId || !body.chartType || !body.data || !body.source) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const infographic = await db.infographic.create({
    data: {
      title:       body.title,
      subtitle:    body.subtitle,
      topicId:     body.topicId,
      chartType:   body.chartType,
      data:        body.data,
      source:      body.source,
      sourceUrl:   body.sourceUrl,
      featured:    body.featured ?? false,
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
    },
    include: { topic: true },
  })

  return NextResponse.json({ data: infographic }, { status: 201 })
}
