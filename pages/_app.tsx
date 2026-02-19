import '../src/styles/globals.css'
import type { AppProps } from 'next/app'
import { ThemeProvider } from '../src/hooks/useTheme'
import { TransactionsProvider } from '../src/modules/transactions'
import { PreloadRoutes } from '../src/shared/components/PreloadRoutes'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <TransactionsProvider>
        <PreloadRoutes />
        <Component {...pageProps} />
      </TransactionsProvider>
    </ThemeProvider>
  )
}