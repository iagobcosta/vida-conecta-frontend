import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Alert } from '../../../components/Alert'
import { Button } from '../../../components/Button'
import { Card } from '../../../components/Card'
import { Field, inputClassName } from '../../../components/Field'
import { errorMessage } from '../../../lib/errors'
import { requestPasswordReset } from '../api'
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '../schema'

export function ForgotPasswordPage() {
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const mutation = useMutation({
    mutationFn: (values: ForgotPasswordFormValues) => requestPasswordReset(values),
  })

  return (
    <Card>
      <h1 className="text-xl font-semibold text-slate-900">Esqueci minha senha</h1>
      <p className="mt-1 text-sm text-slate-600">
        Informe o e-mail da sua conta. Se ele estiver cadastrado, enviaremos um link para redefinir a senha.
      </p>
      {mutation.isSuccess ? (
        <Alert variant="success" className="mt-6">
          {mutation.data.message}
        </Alert>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={form.handleSubmit((values) => mutation.mutate(values))} noValidate>
          {mutation.isError ? <Alert variant="error">{errorMessage(mutation.error)}</Alert> : null}
          <Field id="email" label="E-mail" error={form.formState.errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={inputClassName}
              {...form.register('email')}
            />
          </Field>
          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? 'Enviando…' : 'Enviar link'}
          </Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-slate-600">
        <Link to="/login" className="font-medium text-teal-800 hover:underline">
          Voltar ao login
        </Link>
      </p>
    </Card>
  )
}
