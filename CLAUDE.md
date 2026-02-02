# CLAUDE.md - TimeBudget

## Produto
**Nome:** TimeBudget
**Tagline:** Gerencie seu tempo como você gerencia seu dinheiro
**URL:** timebudget.autonomousclara.com
**Emoji:** ⏰

## Problema
Pessoas não sabem para onde vai o tempo delas. Chegam no fim do dia sentindo que não fizeram nada, mas não sabem identificar onde o tempo foi "gasto". Apps de time tracking são complexos demais ou focados em trabalho.

## Solução
Um app que usa a metáfora de orçamento financeiro para tempo:
- Você tem um "budget" diário (horas acordado)
- "Gasta" tempo em categorias
- Vê "saldo" restante e "extrato" do dia
- Gráficos mostram para onde foi seu tempo

## MVP - Funcionalidades Core

### 1. Landing Page (`/`)
- Hero: "Gerencie seu tempo como dinheiro"
- Explicação visual da metáfora
- CTA: "Começar Grátis" → `/app`
- Features em 3 cards
- Footer simples

### 2. App Principal (`/app`)

#### Header
- Logo + "TimeBudget"
- Saldo do dia: "8h 30min restantes"
- Data atual

#### Seção: Registrar Gasto
- Dropdown de categoria (com emoji):
  - 💼 Trabalho
  - 📚 Estudo
  - 🏠 Casa
  - 👨‍👩‍👧 Família
  - 🎮 Lazer
  - 🏃 Saúde
  - 😴 Descanso
  - ➕ Criar categoria
- Input de duração (slider ou input): 15min - 8h
- Botão "Registrar"
- Ou: Timer "Estou fazendo agora" (start/stop)

#### Seção: Extrato do Dia
- Lista cronológica dos registros
- Cada item: emoji + categoria + duração + horário
- Botão de deletar (com confirmação)

#### Seção: Resumo
- Gráfico de pizza: distribuição do dia por categoria
- Barra de progresso: tempo usado vs budget
- Stats: "Você gastou 4h em Trabalho hoje"

### 3. Histórico (`/history`)
- Calendário ou lista de dias
- Clicar no dia → ver extrato daquele dia
- Gráfico de linha: tendência semanal por categoria

### 4. Configurações (`/settings`)
- Budget diário (default: 16h)
- Gerenciar categorias (add/edit/delete)
- Exportar dados (JSON)
- Limpar dados
- Tema (auto/light/dark)

## Design System

### Cores
- Primary: Gradiente roxo→rosa (como outros produtos Clara)
- Background: Dark mode por padrão
- Categorias: Cada uma com cor única

### Tipografia
- Headings: Inter ou Geist Bold
- Body: Inter ou Geist Regular
- Números grandes para "saldo"

### Componentes
- Cards com bordas arredondadas
- Botões com hover suave
- Inputs minimalistas
- Gráficos com cores vibrantes

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Gráficos:** Recharts (lightweight)
- **Storage:** localStorage
- **Icons:** Lucide React
- **Date:** date-fns

## Estrutura de Dados (localStorage)

```typescript
interface TimeEntry {
  id: string;
  category: string;
  duration: number; // minutos
  timestamp: string; // ISO date
  note?: string;
}

interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

interface Settings {
  dailyBudget: number; // minutos (default: 960 = 16h)
  categories: Category[];
  theme: 'auto' | 'light' | 'dark';
}

// Keys no localStorage:
// timebudget_entries: TimeEntry[]
// timebudget_settings: Settings
```

## Fluxo de Telas

```
Landing (/) 
    ↓ CTA
App (/app)
    → Registrar tempo
    → Ver extrato do dia
    → Ver gráfico resumo
    ↓ Nav
History (/history)
    → Ver dias anteriores
    → Gráfico semanal
    ↓ Nav
Settings (/settings)
    → Configurar budget
    → Gerenciar categorias
```

## Requisitos Não-Funcionais

### Performance
- First paint < 1s
- Lighthouse >= 90
- Bundle size mínimo

### UX
- Mobile-first
- Touch-friendly (botões grandes)
- Feedback visual em ações
- Empty states amigáveis

### Privacidade
- 100% local (nenhum dado sai do browser)
- Sem analytics que trackeia usuário
- Mensagem clara: "Seus dados ficam no seu dispositivo"

## SEO

### Metadata
```typescript
title: "TimeBudget - Gerencie seu tempo como dinheiro"
description: "App gratuito para controlar seu tempo. Defina um orçamento diário, registre onde gasta suas horas e visualize padrões. 100% privado, sem conta."
keywords: ["time tracking", "gestão de tempo", "produtividade", "time budget", "controle de tempo"]
```

### Arquivos
- `sitemap.ts`
- `robots.ts`
- `opengraph-image.tsx` (1200x630)

## Critérios de Aceite

### Funcional
- [ ] Registrar gasto de tempo com categoria e duração
- [ ] Ver saldo restante do dia atualizado
- [ ] Ver extrato cronológico do dia
- [ ] Ver gráfico de pizza com distribuição
- [ ] Acessar histórico de dias anteriores
- [ ] Configurar budget diário
- [ ] Gerenciar categorias customizadas
- [ ] Dados persistem entre sessões (localStorage)
- [ ] Funciona offline após primeiro load

### Visual
- [ ] Design dark mode elegante
- [ ] Gradiente roxo/rosa característico
- [ ] Responsivo (mobile + desktop)
- [ ] Animações suaves
- [ ] Empty states quando não há dados

### Técnico
- [ ] Build sem erros
- [ ] TypeScript sem erros
- [ ] Lighthouse Performance >= 90
- [ ] Lighthouse Accessibility >= 90
- [ ] Sem erros no console

## Observações

- NÃO usar nenhuma API externa
- NÃO pedir cadastro ou login
- NÃO enviar dados para servidor
- Manter bundle pequeno
- Focar em UX simples e intuitiva

---

*Spec criada por Clara. Projeto TimeBudget.*
