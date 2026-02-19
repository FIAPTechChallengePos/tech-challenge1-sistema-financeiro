import '../src/styles/globals.css'
import type { AppProps } from 'next/app'
import { ThemeProvider } from '../src/hooks/useTheme'
import { AuthProvider } from '../src/presentation/providers/AuthProvider'
import { TransactionsProvider } from '../src/modules/transactions'
import { PreloadRoutes } from '../src/shared/components/PreloadRoutes'
import { AuthGuard } from '../src/shared/components/AuthGuard'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TransactionsProvider>
          <PreloadRoutes />
          <AuthGuard>
            <Component {...pageProps} />
          </AuthGuard>
        </TransactionsProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}