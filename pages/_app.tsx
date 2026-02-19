import '../src/styles/globals.css'
import type { AppProps } from 'next/app'
import { ThemeProvider } from '../src/hooks/useTheme'
import { TransactionsProvider } from '../src/modules/transactions'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <TransactionsProvider>
        <Component {...pageProps} />
      </TransactionsProvider>
    </ThemeProvider>
  )
}