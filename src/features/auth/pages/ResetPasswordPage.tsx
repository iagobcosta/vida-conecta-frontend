import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import { Alert } from '../../../components/Alert'
import { Button } from '../../../components/Button'
import { Card } from '../../../components/Card'
import { Field } from '../../../components/Field'
import { PasswordInput } from '../../../components/PasswordInput'
import { errorMessage } from '../../../lib/errors'
import { useAuthStore } from '../../../stores/authStore'
import { resetPassword } from '../api'
import { resetPasswordSchema, type ResetPasswordFormValues } from '../schema'

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const clearSession = useAuthStore((state) => state.clearSession)

  useEffect(() => {
    clearSession()
  }, [clearSession])
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const mutation = useMutation({
    mutationFn: (values: ResetPasswordFormValues) => resetPassword({ token, password: values.password }),
  })

  return (
    <Card>
      <h1 className="text-xl font-semibold text-slate-900">Redefinir senha</h1>
      <p className="mt-1 text-sm text-slate-600">
        Escolha uma nova senha. O link do e-mail é único e vale por 5 minutos.
      </p>
      {!token ? (
        <Alert variant="error" className="mt-4">
          Link inválido. Solicite um novo reset de senha.
        </Alert>
      ) : null}
      {token && mutation.isSuccess ? (
        <Alert variant="success" className="mt-6">
          {mutation.data.message}
        </Alert>
      ) : null}
      {token && !mutation.isSuccess ? (
        <form className="mt-6 space-y-4" onSubmit={form.handleSubmit((values) => mutation.mutate(values))} noValidate>
          {mutation.isError ? <Alert variant="error">{errorMessage(mutation.error)}</Alert> : null}
          <Field
            id="password"
            label="Nova senha"
            hint="Mínimo de 8 caracteres"
            error={form.formState.errors.password?.message}
          >
            <PasswordInput id="password" autoComplete="new-password" {...form.register('password')} />
          </Field>
          <Field
            id="confirmPassword"
            label="Confirmar senha"
            error={form.formState.errors.confirmPassword?.message}
          >
            <PasswordInput id="confirmPassword" autoComplete="new-password" {...form.register('confirmPassword')} />
          </Field>
          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? 'Salvando…' : 'Salvar nova senha'}
          </Button>
        </form>
      ) : null}
      <p className="mt-6 text-center text-sm text-slate-600">
        <Link to="/login" className="font-medium text-teal-800 hover:underline">
          Ir para o login
        </Link>
      </p>
    </Card>
  )
}
