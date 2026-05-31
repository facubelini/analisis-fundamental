import { Link } from 'react-router-dom';

const difficultyColor = {
  Principiante: 'bg-green-100 text-green-700',
  Básico: 'bg-green-100 text-green-700',
  Intermedio: 'bg-yellow-100 text-yellow-700',
  Avanzado: 'bg-red-100 text-red-700',
};

export default function ModuleCard({ module, isCompleted = false, isLocked = false }) {
  const { id, title, description, icon, duration, difficulty } = module;

  const cardBase =
    'relative flex flex-col bg-white border rounded-xl p-5 transition-all duration-200 select-none';
  const cardState = isLocked
    ? 'opacity-60 cursor-not-allowed border-gray-200'
    : isCompleted
    ? 'border-l-4 border-l-green-500 border-gray-200 hover:shadow-md cursor-pointer'
    : 'border-gray-200 hover:shadow-md hover:border-indigo-200 cursor-pointer';

  const inner = (
    <div className={`${cardBase} ${cardState}`}>
      {/* Module number badge */}
      <span className="absolute top-4 right-4 text-xs font-semibold text-gray-400">
        #{id}
      </span>

      {/* Icon */}
      <span className="text-2xl mb-3">{icon}</span>

      {/* Title */}
      <h3 className="text-base font-semibold text-gray-900 mb-1 pr-6">{title}</h3>

      {/* Description — 2-line clamp */}
      <p className="text-sm text-gray-500 line-clamp-2 mb-4">{description}</p>

      {/* Footer row */}
      <div className="mt-auto flex flex-wrap items-center gap-2">
        {/* Duration pill */}
        <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 rounded-full px-2.5 py-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {duration}
        </span>

        {/* Difficulty */}
        {difficulty && (
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${difficultyColor[difficulty] ?? 'bg-gray-100 text-gray-600'}`}>
            {difficulty}
          </span>
        )}

        {/* Completion badge */}
        {isCompleted && (
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-100 rounded-full px-2.5 py-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Completado
          </span>
        )}

        {/* Lock icon */}
        {isLocked && (
          <span className="ml-auto text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </span>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return <div>{inner}</div>;
  }

  return (
    <Link to={`/curso/${id}`} className="block no-underline">
      {inner}
    </Link>
  );
}
