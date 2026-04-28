import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">
              Bem-vindo de volta!
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              {user.email}
            </p>
          </div>

          {/* Action Card */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border-2 p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Gerar Novo Vídeo</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Crie vídeos promocionais profissionais em minutos usando IA
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition">
                Começar Agora
              </button>
              <button className="px-6 py-3 border-2 border-slate-300 hover:border-slate-400 rounded-lg transition">
                Ver Meus Vídeos
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow border-2 p-6">
              <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                Vídeos Gerados
              </div>
              <div className="text-3xl font-bold">0</div>
              <div className="text-sm text-slate-500 mt-2">
                3 restantes no plano Free
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow border-2 p-6">
              <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                Plano Atual
              </div>
              <div className="text-3xl font-bold">Free</div>
              <div className="text-sm text-blue-600 mt-2 cursor-pointer hover:text-blue-700">
                Fazer Upgrade →
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow border-2 p-6">
              <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                Tempo Médio
              </div>
              <div className="text-3xl font-bold">-</div>
              <div className="text-sm text-slate-500 mt-2">
                Por vídeo
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

