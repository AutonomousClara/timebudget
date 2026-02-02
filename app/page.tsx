import Link from 'next/link';
import { Clock, TrendingUp, PieChart, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="text-6xl mb-6">⏰</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Gerencie seu tempo como dinheiro
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Descubra para onde seu tempo está indo. Defina um orçamento diário,
            registre suas atividades e visualize como você gasta suas horas.
          </p>
          <Link
            href="/app"
            className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/30"
          >
            Começar Grátis
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            100% gratuito · Sem cadastro · Seus dados ficam no seu dispositivo
          </p>
        </div>
      </header>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all">
            <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Budget Diário</h3>
            <p className="text-gray-400">
              Defina quantas horas você tem disponível por dia e acompanhe seu saldo em tempo real.
            </p>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all">
            <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <PieChart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Visualize Padrões</h3>
            <p className="text-gray-400">
              Gráficos e relatórios mostram onde você está gastando mais tempo e ajudam a identificar padrões.
            </p>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-all">
            <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Acompanhe Progresso</h3>
            <p className="text-gray-400">
              Veja seu histórico, tendências semanais e descubra como melhorar seu uso do tempo.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-gray-800/50 border border-gray-700 rounded-xl p-8 text-center">
          <Lock className="w-12 h-12 mx-auto mb-4 text-green-400" />
          <h3 className="text-2xl font-semibold mb-3">100% Privado e Local</h3>
          <p className="text-gray-400 mb-4">
            Todos os seus dados ficam armazenados apenas no seu navegador.
            Nenhuma informação é enviada para servidores externos.
            Sem cadastro, sem login, sem rastreamento.
          </p>
          <p className="text-sm text-gray-500">
            Você tem controle total sobre suas informações.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para ter controle do seu tempo?
          </h2>
          <p className="text-gray-400 mb-8">
            Comece agora mesmo. Não precisa de cadastro.
          </p>
          <Link
            href="/app"
            className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:opacity-90 transition-all shadow-lg shadow-purple-500/30"
          >
            Começar Grátis
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-gray-800">
        <div className="text-center text-gray-500 text-sm">
          <p>TimeBudget · Criado por Clara · {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
