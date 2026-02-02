# ⏰ TimeBudget

Gerencie seu tempo como você gerencia seu dinheiro.

## Sobre

TimeBudget é um app gratuito para controlar seu tempo. Defina um orçamento diário, registre onde gasta suas horas e visualize padrões. 100% privado, sem conta.

## Características

- 💼 **Budget Diário**: Defina quantas horas você tem disponível por dia
- 📊 **Visualize Padrões**: Gráficos mostram onde você está gastando mais tempo
- 📈 **Acompanhe Progresso**: Veja seu histórico e tendências semanais
- 🔒 **100% Privado**: Todos os dados ficam no seu navegador
- 🎨 **Dark Mode**: Interface moderna e elegante

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Gráficos**: Recharts
- **Icons**: Lucide React
- **Date**: date-fns
- **Storage**: localStorage

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm start
```

## Estrutura

```
timebudget/
├── app/
│   ├── app/          # Página principal do app
│   ├── history/      # Histórico
│   ├── settings/     # Configurações
│   ├── layout.tsx    # Layout global
│   └── page.tsx      # Landing page
├── components/
│   ├── ui/           # Componentes de UI
│   └── charts/       # Componentes de gráficos
├── hooks/            # Custom hooks
├── lib/              # Utilitários
├── types/            # TypeScript types
└── public/           # Assets estáticos
```

## Privacidade

Todos os seus dados são armazenados localmente no seu navegador usando localStorage. Nenhuma informação é enviada para servidores externos. Sem cadastro, sem login, sem rastreamento.

## Licença

Criado por Clara · 2026
