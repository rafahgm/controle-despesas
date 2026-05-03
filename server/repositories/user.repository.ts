import { eq } from 'drizzle-orm'
import { db } from '#server/database/client'
import { users } from '#server/database/schema/user'

export async function findUserByEmail(email: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1)

  return user
}

export async function findUserById(id: string) {
  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1)

  return user
}

export async function createUser(input: {
  id: string
  name: string
  email: string
  passwordHash: string
}) {
  const now = new Date()

  const [user] = await db
    .insert(users)
    .values({
      id: input.id,
      name: input.name,
      email: input.email,
      passwordHash: input.passwordHash,
      createdAt: now,
      updatedAt: now
    }).returning({
      id: users.id,
      name: users.name,
      email: users.email
    })

  return user
}
