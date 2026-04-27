import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { db } from '@/lib/db'

export async function GET() {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const subscribers = await db.subscriber.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(subscribers)
}

export async function PATCH(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { id, plan, status, notes } = body

  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const updated = await db.subscriber.update({
    where: { id },
    data: {
      ...(plan !== undefined && { plan }),
      ...(status !== undefined && { status }),
      ...(notes !== undefined && { notes }),
    },
  })

  return NextResponse.json(updated)
}
