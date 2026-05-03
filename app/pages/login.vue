<template>
  <UApp>
    <UContainer class="min-h-screen flex items-center justify-center">
      <UCard class="w-full max-w-md">
        <template #header>
          <div>
            <h1 class="text-xl font-semibold">
              Entrar
            </h1>
            <p class="text-sm text-muted">
              Acesse seu controle de despesas
            </p>
          </div>
        </template>
        <UForm
          :state="state"
          :schema="loginSchema"
          class="space-y-4"
          @submit="onSubmit"
        >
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
            label="Entrar"
          />
        </UForm>
        <template #footer>
          <p class="text-sm text-muted">
            Ainda não tem conta?
            <NuxtLink
              to="/cadastro"
              class="text-primary font-medium"
            >
              Criar conta
            </NuxtLink>
          </p>
        </template>
      </UCard>
    </UContainer>
  </UApp>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import { loginSchema, type LoginInput } from '~~/shared/validators/auth.validator'

const toast = useToast()
const { fetch: refreshSession } = useUserSession()

const state = reactive<LoginInput>({
  email: '',
  password: ''
})

async function onSubmit(event: FormSubmitEvent<LoginInput>) {
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: event.data
    })

    await refreshSession()
    await navigateTo('/')
  } catch {
    toast.add({
      title: 'Erro ao entrar',
      description: 'Verifique seu e-mail e/ou senha.',
      color: 'error'
    })
  }
}
</script>

<style>

</style>
