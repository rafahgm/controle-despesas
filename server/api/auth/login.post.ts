import { findUserByEmail } from '~~/server/repositories/user.repository'
import { loginSchema } from '~~/shared/validators/auth.validator'

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, loginSchema.parse)

  const user = await findUserByEmail(body.email)

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'E-mail ou senha inválidos'
    })
  }

  const validPassword = await verifyPassword(user.passwordHash, body.password)

  if (!validPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'E-mail ou senha inválidos'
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

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  }
})
