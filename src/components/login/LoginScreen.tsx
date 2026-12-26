import { lazy, Suspense } from 'react'

interface Props {
  onSuccess: (credential: any) => void
  onError: () => void
}

const GoogleLoginButton = lazy(() => import('./GoogleLoginButton'))

export default function LoginScreen({ onSuccess, onError }: Props) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm border border-border bg-card p-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Controle pessoal
        </p>
        <h1 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
          Fintrack
        </h1>

        <p className="mb-6 mt-3 text-sm text-muted-foreground">
          Acesse com sua conta Google para gerenciar seus dados
        </p>

        <Suspense fallback={<div className="h-10" />}>
          <GoogleLoginButton onSuccess={onSuccess} onError={onError} />
        </Suspense>

        <p className="mt-4 text-xs text-muted-foreground">
          Apenas e-mails autorizados terão acesso.
        </p>
      </div>
    </div>
  )
}
