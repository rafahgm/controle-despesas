<template>
  <UApp>
    <UContainer class="min-h-screen flex items-center justify-center">
      <UCard class="w-full max-w-md">
        <template #header>
          <div>
            <h1 class="text-xl font-semibold">
              Criar conta
            </h1>
            <p class="text-sm text-muted">
              Cadastre-se para começar a controlar suas despesas.
            </p>
          </div>
        </template>
        <UForm
          :state="state"
          :schema="registerSchema"
          class="space-y-4"
          @submit="onSubmit"
        >
          <UFormField
            label="Nome"
            name="name"
          >
            <UInput
              v-model="state.name"
              autocomplete="name"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="E-mail"
            name="email"
          >
            <UInput
              v-model="state.email"
              type="email"
              autocomplete="email"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Senha"
            name="password"
          >
            <UInput
              v-model="state.password"
              type="password"
              autocomplete="current-password"
              class="w-full"
            />
          </UFormField>

          <UButton
            type="submit"
            block
            label="Criar conta"
          />
        </UForm>
        <template #footer>
          <p class="text-sm text-muted">
            Já possui uma conta?
            <NuxtLink
              to="/login"
              class="text-primary font-medium"
            >
              Fazer login
            </NuxtLink>
          </p>
        </template>
      </UCard>
    </UContainer>
  </UApp>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import { registerSchema, type RegisterInput } from '~~/shared/validators/auth.validator'

const toast = useToast()
const { fetch: refreshSession } = useUserSession()

const state = reactive<RegisterInput>({
  name: '',
  email: '',
  password: ''
})

async function onSubmit(event: FormSubmitEvent<RegisterInput>) {
  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: event.data
    })

    await refreshSession()
    await navigateTo('/')
  } catch {
    toast.add({
      title: 'Erro ao criar conta',
      description: 'Não foi possível criar sua conta.',
      color: 'error'
    })
  }
}
</script>

<style>

</style>
