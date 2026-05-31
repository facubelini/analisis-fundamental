import { useState } from 'react';
import { Link } from 'react-router-dom';
import glossary from '../data/glossary.js';

export default function Glossary() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = glossary.filter((item) => {
    const q = searchTerm.toLowerCase();
    return (
      item.term.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q)
    );
  });

  const sortedTerms = [...filteredTerms].sort((a, b) =>
    a.term.localeCompare(b.term, 'es')
  );

  // Group by first letter
  const groups = {};
  sortedTerms.forEach((item) => {
    const letter = item.term[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(item);
  });
  const letters = Object.keys(groups).sort((a, b) => a.localeCompare(b, 'es'));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Glosario Financiero</h1>
          <p className="text-gray-500 mb-6">
            Todos los términos del curso explicados en lenguaje simple.
          </p>

          {/* Search */}
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar término o definición..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          {filteredTerms.length > 0 && (
            <p className="mt-2 text-xs text-gray-400">
              {filteredTerms.length} término{filteredTerms.length !== 1 ? 's' : ''} encontrado
              {filteredTerms.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
      </div>

      {/* Glossary content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {letters.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">
              No se encontraron términos para &quot;{searchTerm}&quot;.
            </p>
          </div>
        )}

        {letters.map((letter) => (
          <div key={letter} className="mb-10">
            {/* Letter header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-extrabold text-indigo-600 w-8">{letter}</span>
              <div className="flex-1 h-px bg-indigo-100" />
            </div>

            <div className="space-y-4">
              {groups[letter].map((item) => (
                <div
                  key={item.term}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{item.term}</p>
                    {item.moduleId && (
                      <Link
                        to={`/curso/${item.moduleId}`}
                        className="flex-shrink-0 text-xs font-medium bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-2.5 py-0.5 rounded-full transition-colors whitespace-nowrap"
                      >
                        → Módulo {item.moduleId}
                      </Link>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.definition}</p>
                  {item.example && (
                    <p className="text-xs text-gray-400 italic border-l-2 border-gray-200 pl-3 mt-2">
                      {item.example}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
