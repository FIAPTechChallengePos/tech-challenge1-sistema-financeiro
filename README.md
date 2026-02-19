# Sistema Financeiro

Sistema para controle financeiro pessoal com interface acessível, arquitetura modular (Clean Architecture), autenticação e otimizações de performance.

---

## Tecnologias utilizadas

- **Next.js 15** – Framework React com SSR, roteamento e otimizações
- **React 19** – Interface e componentes
- **TypeScript** – Tipagem estática
- **Tailwind CSS** – Estilização e tema (claro/escuro)
- **Arquitetura** – Separação em camadas (domínio, aplicação, infraestrutura, apresentação), state management com Context + useReducer, cache em memória e lazy loading

---

## Pré-requisitos

- **Node.js** (versão LTS, ex.: 18 ou 20)
- **npm** (ou yarn/pnpm)
- **Git**

---

## Passo a passo para rodar a aplicação localmente

### 1. Clonar o repositório

```bash
git clone https://github.com/FIAPTechChallengePos/tech-challenge1-sistema-financeiro.git
cd tech-challenge1-sistema-financeiro
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

### 4. Acessar no navegador

Abra: **http://localhost:3000**

- A **primeira página** exibida é sempre a de **login** (a rota `/` redireciona para `/login`).
- **Credenciais de demonstração:**  
  - E-mail: `usuario@email.com`  
  - Senha: `senha`
- Após o login você é redirecionado ao **Painel** (`/panel`) e pode acessar **Transações** (`/transactions`).

---

## Scripts disponíveis

| Comando        | Descrição                                      |
|----------------|------------------------------------------------|
| `npm run dev`  | Inicia o servidor de desenvolvimento          |
| `npm run build`| Gera os arquivos otimizados para produção      |
| `npm run start`| Inicia o servidor em modo produção             |
| `npm run lint` | Executa o ESLint para análise de código        |

---

## Estrutura do projeto

- **`pages/`** – Rotas (Next.js)
- **`components/`** – Componentes de UI e lazy loading
- **`src/domain/`** – Entidades e regras de negócio
- **`src/application/`** – Casos de uso e portas
- **`src/infrastructure/`** – Repositórios e serviços (ex.: auth mock)
- **`src/presentation/`** – Providers, estado e reducers
- **`src/shared/`** – Utilitários (cache, criptografia, debounce)
- **`lib/`** – Rotas e configurações compartilhadas

---

## Segurança

- **Autenticação**: login com validação de senha (hash SHA-256 no fluxo de demo).
- **Sessão**: token armazenado no `sessionStorage` de forma criptografada (AES-GCM).
- **Rotas protegidas**: `/panel` e `/transactions` exigem login; redirecionamento para `/login` quando não autenticado.
