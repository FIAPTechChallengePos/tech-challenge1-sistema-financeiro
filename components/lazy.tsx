/**
 * Componentes carregados sob demanda (lazy loading) para reduzir o bundle inicial.
 * Cada um exibe um fallback leve enquanto o chunk é baixado.
 */

import dynamic from "next/dynamic";

function LoadingBlock({ label = "Carregando..." }: { label?: string }) {
  return (
    <div
      className="flex min-h-[120px] items-center justify-center rounded-lg border border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
      role="status"
      aria-live="polite"
    >
      <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
    </div>
  );
}

export const LazyDashboard = dynamic(() => import("./Dashboard").then((m) => ({ default: m.Dashboard })), {
  loading: () => <LoadingBlock label="Carregando painel..." />,
  ssr: true,
});

export const LazyTransactionList = dynamic(
  () => import("./TransactionList").then((m) => ({ default: m.TransactionList })),
  {
    loading: () => <LoadingBlock label="Carregando lista..." />,
    ssr: true,
  }
);

export const LazyTransactionForm = dynamic(
  () => import("./TransactionForm").then((m) => ({ default: m.TransactionForm })),
  {
    loading: () => <LoadingBlock label="Carregando formulário..." />,
    ssr: true,
  }
);

export const LazyStatement = dynamic(() => import("./Statement").then((m) => ({ default: m.Statement })), {
  loading: () => <LoadingBlock label="Carregando extrato..." />,
  ssr: true,
});

export const LazyNewTransaction = dynamic(
  () => import("./NewTransaction").then((m) => ({ default: m.NewTransaction })),
  {
    loading: () => <LoadingBlock label="Carregando formulário..." />,
    ssr: true,
  }
);

export const LazyLayout = dynamic(() => import("./Layout").then((m) => ({ default: m.Layout })), {
  loading: () => <LoadingBlock label="Carregando..." />,
  ssr: true,
});
