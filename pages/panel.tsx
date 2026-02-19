import { LazyLayout as Layout } from "../components/lazy";
import { LazyDashboard as Dashboard } from "../components/lazy";
import { LazyStatement as Statement } from "../components/lazy";
import { LazyNewTransaction as NewTransaction } from "../components/lazy";
import { ThemeToggle } from "../components/ThemeToggle";
import routes from "../lib/routes";
import Link from "next/link";
import { useAuth } from "../src/presentation/providers/AuthProvider";

export default function PanelPage() {
  const { logout, user } = useAuth();

  return (
    <Layout>
      <section className="h-full w-full bg-gray-100 dark:bg-gray-800 flex flex-col mt-0 xl:mt-0 overflow-x-hidden">
       {/*Desktop*/}
         <div className="w-full flex flex-wrap gap-4 sm:gap-5 pt-6 pl-4 pr-4 sm:pl-8 sm:pr-8 pb-6 font-bold items-center">
           <Link className="text-gray-900 dark:text-gray-100 hover:text-green-500 hover:border-b-2 hover:border-green-500" href={routes.cadastro}>Início</Link>
           <Link className="text-gray-900 dark:text-gray-100 hover:text-green-500 hover:border-b-2 hover:border-green-500" href={routes.transacoes}>Transações</Link>
           <div className="ml-auto flex items-center gap-3 flex-wrap">
             {user && (
               <>
                 <span className="text-sm font-normal text-gray-700 dark:text-gray-300" title={user.email}>
                   {user.name}
                 </span>
                 <span className="hidden sm:inline text-gray-300 dark:text-gray-600" aria-hidden="true">|</span>
                 <button
                   type="button"
                   onClick={logout}
                   className="text-sm font-semibold text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:underline focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded px-2 py-1"
                   aria-label="Sair da sessão"
                 >
                   Sair
                 </button>
                 <span className="hidden sm:inline text-gray-300 dark:text-gray-600" aria-hidden="true">|</span>
               </>
             )}
             <ThemeToggle />
           </div>
        </div>
        <div className="bg-sky-200 dark:bg-blue-violet-50 flex flex-grow">
          <div className="flex w-full flex-col gap-6 p-2 xs:p-3 sm:p-4 md:p-5 lg:p-6">
            <div className="flex flex-col 2md:flex-row gap-6">
              <div className="mx-auto bg-sky-900 rounded-xl shadow-md overflow-visible w-full xl:max-w-2/3">
                <Dashboard  
                  onToggleBalance={() => {}}
                  onRefresh={() => console.log('Recarregar')}
                  showRefreshButton={false}
                  aria-label="Painel de controle financeiro"
                >
                <></>
                </Dashboard>
              </div>
              <div className="order-3 2md:order-none 2md:w-1/3">
                <div className="mx-auto overflow-hidden rounded-xl shadow-md">
                  <Statement
                    showDetails={false}
                    showAllTransactions={false}
                    customTitle="Transações"
                    showLastTransactionsSubtitle={true}
                    swapColumns={false}
                  />
                </div>
              </div>
            </div>
            {/* Nova Transação (abaixo, ocupando largura total) */}
            <div className="order-2 2md:order-none w-full">
              <NewTransaction />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
} 