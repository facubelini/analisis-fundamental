import { useApp } from '../context/AppContext.jsx';
import modules from '../data/modules.js';
import { Link } from 'react-router-dom';

function encouragingMessage(percent) {
  if (percent === 0) return '¡Empezá hoy! El primer módulo te llevará menos de 20 minutos.';
  if (percent < 25) return 'Buen comienzo. Seguí así, cada módulo suma conocimiento real.';
  if (percent < 50) return '¡Vas por buen camino! Ya dominás los fundamentos básicos.';
  if (percent < 75) return 'A mitad del camino y ya sabés más que la mayoría. ¡No pares!';
  if (percent < 100) return '¡Casi terminás! Unos pocos módulos más y dominarás el análisis fundamental completo.';
  return '¡Curso completado! Ya tenés las herramientas para analizar cualquier empresa.';
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CircleIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="9" strokeWidth={2} />
    </svg>
  );
}

export default function Progress() {
  const { progressPercent, completedModules, quizScores } = useApp();
  const completedCount = completedModules.size;
  const total = modules.length;

  const quizTaken = modules.filter((m) => quizScores[m.id] !== undefined);

  function handleReset() {
    const confirmed = window.confirm(
      '¿Seguro que querés reiniciar tu progreso? Se borrarán todos los módulos completados, quizzes y datos de análisis. Esta acción no se puede deshacer.'
    );
    if (confirmed) {
      localStorage.removeItem('af_completed');
      localStorage.removeItem('af_quiz_scores');
      localStorage.removeItem('af_analysis');
      window.location.reload();
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Large % number */}
          <div className="flex items-end gap-4 mb-2">
            <span className="text-6xl font-extrabold text-indigo-600">{progressPercent}%</span>
            <div className="pb-2">
              <p className="text-lg font-semibold text-gray-800">
                {completedCount} de {total} módulos completados
              </p>
              <p className="text-sm text-gray-500">{encouragingMessage(progressPercent)}</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-indigo-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Module completion grid (4 cols on desktop) */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Estado de módulos</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {modules.map((mod) => {
              const done = completedModules.has(mod.id);
              return (
                <Link
                  key={mod.id}
                  to={`/curso/${mod.id}`}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-3 py-4 text-center transition-all hover:shadow-sm ${
                    done
                      ? 'bg-green-50 border-green-200 hover:border-green-300'
                      : 'bg-white border-gray-200 hover:border-indigo-200'
                  }`}
                >
                  <span className="text-xl">{mod.icon}</span>
                  <span
                    className={`text-xs font-semibold ${
                      done ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    #{mod.id}
                  </span>
                  <span className="text-xs font-medium text-gray-700 leading-snug text-center line-clamp-2">
                    {mod.title}
                  </span>
                  <span
                    className={`mt-1 ${done ? 'text-green-500' : 'text-gray-300'}`}
                    title={done ? 'Completado' : 'Pendiente'}
                  >
                    {done ? <CheckIcon /> : <CircleIcon />}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quiz scores section */}
        {quizTaken.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Resultados de quizzes</h2>
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
              {quizTaken.map((mod) => {
                const { score, total: t } = quizScores[mod.id];
                const pct = Math.round((score / t) * 100);
                return (
                  <div key={mod.id} className="flex items-center justify-between px-5 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-lg flex-shrink-0">{mod.icon}</span>
                      <Link
                        to={`/curso/${mod.id}`}
                        className="text-sm text-gray-800 font-medium hover:text-indigo-600 transition-colors truncate"
                      >
                        {mod.title}
                      </Link>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                      <span className="text-xs text-gray-500">
                        {score}/{t}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          pct >= 80
                            ? 'bg-green-100 text-green-700'
                            : pct >= 50
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Reset button */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-base font-semibold text-gray-700 mb-2">Restablecer progreso</h2>
          <p className="text-sm text-gray-500 mb-4">
            Esto borrará todos tus módulos completados, quizzes y datos de análisis. Esta acción no
            se puede deshacer.
          </p>
          <button
            onClick={handleReset}
            className="text-sm font-medium text-red-600 border border-red-200 rounded-lg px-4 py-2 hover:bg-red-50 transition-colors"
          >
            Reiniciar progreso
          </button>
        </div>
      </div>
    </div>
  );
}
