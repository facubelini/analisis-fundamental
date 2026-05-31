import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import modules from '../../data/modules.js';

export default function LessonLayout({ moduleId, title, icon, children }) {
  const { markModuleComplete, isModuleComplete } = useApp();
  const navigate = useNavigate();

  const completed = isModuleComplete(moduleId);

  const currentIndex = modules.findIndex((m) => m.id === moduleId);
  const currentModule = modules[currentIndex] ?? {};
  const prevModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;

  const difficultyColor = {
    Básico: 'bg-green-100 text-green-800',
    Intermedio: 'bg-yellow-100 text-yellow-800',
    Avanzado: 'bg-red-100 text-red-800',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-blue-600 transition-colors">
          Inicio
        </Link>
        <span>/</span>
        <Link to="/curso" className="hover:text-blue-600 transition-colors">
          Curso
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate">{title}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start gap-4">
          {icon && (
            <span className="text-4xl flex-shrink-0" role="img" aria-label={title}>
              {icon}
            </span>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">
              {title}
            </h1>
            <div className="flex flex-wrap gap-2 items-center">
              {currentModule.difficulty && (
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    difficultyColor[currentModule.difficulty] ?? 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {currentModule.difficulty}
                </span>
              )}
              {currentModule.duration && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {currentModule.duration}
                </span>
              )}
              {completed && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Completado
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-gray max-w-none mb-10">
        {children}
      </div>

      {/* Completion */}
      <div className="border-t border-gray-200 pt-8 mb-6">
        {completed ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Módulo completado</span>
            </div>
            <button
              onClick={() => markModuleComplete(moduleId)}
              className="text-sm text-gray-500 underline hover:text-gray-700 transition-colors"
            >
              Repasar nuevamente
            </button>
          </div>
        ) : (
          <button
            onClick={() => markModuleComplete(moduleId)}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium px-6 py-3 rounded-lg transition-colors shadow-sm"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Marcar como completado
          </button>
        )}
      </div>

      {/* Prev / Next navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-3 border-t border-gray-200 pt-6">
        {prevModule ? (
          <Link
            to={prevModule.path}
            className="flex items-center gap-2 group text-sm text-gray-600 hover:text-blue-600 transition-colors min-w-0"
          >
            <svg className="w-4 h-4 flex-shrink-0 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="truncate">
              <span className="block text-xs text-gray-400">Anterior</span>
              {prevModule.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextModule ? (
          <Link
            to={nextModule.path}
            className="flex items-center gap-2 group text-sm text-gray-600 hover:text-blue-600 transition-colors min-w-0 sm:text-right sm:flex-row-reverse"
          >
            <svg className="w-4 h-4 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="truncate">
              <span className="block text-xs text-gray-400">Siguiente</span>
              {nextModule.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
