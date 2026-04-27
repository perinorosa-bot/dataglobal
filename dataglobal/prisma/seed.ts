import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const db = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL ?? 'admin@internacionalismo.com'
  const password = process.env.ADMIN_PASSWORD ?? 'changeme123'
  const name = 'Admin'

  const existing = await db.adminUser.findUnique({ where: { email } })
  if (existing) {
    console.log(`Admin user already exists: ${email}`)
    return
  }

  const passwordHash = await bcrypt.hash(password, 12)
  const admin = await db.adminUser.create({ data: { email, passwordHash, name } })
  console.log(`Created admin user: ${admin.email}`)
  console.log(`Password: ${password}`)
  console.log('Change your password after first login.')
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect())
