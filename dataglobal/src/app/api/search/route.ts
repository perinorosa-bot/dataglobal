// src/app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { algoliaClient } from '@/lib/algolia'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const query   = searchParams.get('q') ?? ''
  const topic   = searchParams.get('topic')
  const type    = searchParams.get('chartType')
  const page    = parseInt(searchParams.get('page') ?? '0')

  const index = algoliaClient.initIndex('infographics')

  const filters: string[] = []
  if (topic) filters.push(`topicSlug:${topic}`)
  if (type)  filters.push(`chartType:${type}`)

  const results = await index.search(query, {
    page,
    hitsPerPage: 20,
    filters: filters.join(' AND '),
  })

  return NextResponse.json(results)
}
