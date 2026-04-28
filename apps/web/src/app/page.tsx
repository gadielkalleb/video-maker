import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            AI Video Studio
          </h1>
          <p className="text-2xl text-slate-600 dark:text-slate-400 mb-8">
            Transforme texto em vídeos profissionais em minutos, não horas
          </p>
          <p className="text-lg text-slate-500 dark:text-slate-500 mb-12 max-w-2xl mx-auto">
            Crie vídeos promocionais de alta qualidade para e-commerce, agências e redes sociais usando IA.
            Sem necessidade de habilidades técnicas.
          </p>

          <div className="flex gap-4 justify-center mb-16">
            <Link
              href="/signup"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-lg transition shadow-lg"
            >
              Começar Grátis
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 border-2 border-slate-300 hover:border-slate-400 text-lg font-medium rounded-lg transition"
            >
              Entrar
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 p-8">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-bold mb-3">Script com IA</h3>
              <p className="text-slate-600 dark:text-slate-400">
                GPT-4 Turbo gera roteiros comerciais otimizados automaticamente
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 p-8">
              <div className="text-4xl mb-4">🔊</div>
              <h3 className="text-xl font-bold mb-3">Narração Natural</h3>
              <p className="text-slate-600 dark:text-slate-400">
                ElevenLabs converte texto em voz profissional em 3 idiomas
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 p-8">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Render Rápido</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Vídeo Full HD pronto em 2-5 minutos, pronto para redes sociais
              </p>
            </div>
          </div>

          {/* Pricing Preview */}
          <div className="mt-20 bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 p-8">
            <h2 className="text-3xl font-bold mb-6">Comece Grátis</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              3 vídeos grátis para testar. Sem cartão de crédito necessário.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border-2 rounded-lg p-6">
                <div className="text-xl font-bold mb-2">Free</div>
                <div className="text-3xl font-bold mb-4">$0<span className="text-lg font-normal">/mês</span></div>
                <ul className="text-left space-y-2 text-sm">
                  <li>✓ 3 vídeos (teste)</li>
                  <li>✓ Full HD 1080p</li>
                  <li>✓ 3 idiomas</li>
                </ul>
              </div>

              <div className="border-2 border-blue-600 rounded-lg p-6 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Popular
                </div>
                <div className="text-xl font-bold mb-2">Starter</div>
                <div className="text-3xl font-bold mb-4">$29<span className="text-lg font-normal">/mês</span></div>
                <ul className="text-left space-y-2 text-sm">
                  <li>✓ 10 vídeos/mês</li>
                  <li>✓ Sem watermark</li>
                  <li>✓ Suporte email</li>
                </ul>
              </div>

              <div className="border-2 rounded-lg p-6">
                <div className="text-xl font-bold mb-2">Business</div>
                <div className="text-3xl font-bold mb-4">$49<span className="text-lg font-normal">/mês</span></div>
                <ul className="text-left space-y-2 text-sm">
                  <li>✓ 50 vídeos/mês</li>
                  <li>✓ Suporte prioritário</li>
                  <li>✓ Analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

