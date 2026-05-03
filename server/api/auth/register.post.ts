import { randomUUID } from 'node:crypto'
import { registerSchema } from '#shared/validators/auth.validator'
import { createUser, findUserByEmail } from '#server/repositories/user.repository'

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, registerSchema.parse)

  const existingUser = await findUserByEmail(body.email)

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'E-mail já cadastrado'
    })
  }

  const passwordHash = await hashPassword(body.password)

  const user = await createUser({
    id: randomUUID(),
    name: body.name,
    email: body.email,
    passwordHash
  })

  if (!user) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Erro interno'
    })
  }

  await setUserSession(event, {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    },
    loggedAt: Date.now()
  })

  return { user }
})
