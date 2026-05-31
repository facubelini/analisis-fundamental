import { useApp } from '../context/AppContext.jsx';
import modules from '../data/modules.js';
import ModuleCard from '../components/ui/ModuleCard.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';

export default function Course() {
  const { progressPercent, completedModules, isModuleComplete } = useApp();
  const completedCount = completedModules.size;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
            📚 El Curso
          </h1>
          <p className="text-gray-500 mb-6">
            Recorrido completo desde los conceptos básicos hasta la valuación avanzada.
            Accedé a cualquier módulo en el orden que prefieras.
          </p>

          {/* Progress section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>{completedCount} de 12 módulos completados</span>
              <span className="font-semibold text-indigo-600">{progressPercent}%</span>
            </div>
            <ProgressBar value={progressPercent} />
          </div>
        </div>
      </div>

      {/* Module grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((m) => (
            <ModuleCard
              key={m.id}
              module={m}
              isCompleted={isModuleComplete(m.id)}
            />
          ))}
        </div>

        {completedCount === 0 && (
          <p className="text-center text-sm text-gray-400 mt-10">
            Hacé clic en cualquier módulo para empezar. ¡No hay orden obligatorio!
          </p>
        )}
      </div>
    </div>
  );
}
