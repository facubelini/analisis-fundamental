import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import modules from '../data/modules.js';

export default function Home() {
  const { progressPercent } = useApp();
  const previewModules = modules.slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO */}
      <section className="bg-gradient-to-br from-indigo-700 to-indigo-900 min-h-[480px] flex items-center text-white">
        <div className="max-w-4xl mx-auto px-6 py-20 w-full">
          <span className="inline-block text-indigo-200 text-xs font-semibold uppercase tracking-widest mb-4">
            Análisis Fundamental
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight">
            Aprendé a Invertir con Criterio
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl mb-8 leading-relaxed">
            Curso interactivo gratuito: desde los estados financieros hasta valuar una empresa.
            Sin jerga innecesaria, con ejemplos reales.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <Link
              to="/curso"
              className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors duration-150"
            >
              Empezar el Curso
            </Link>
            <Link
              to="/herramienta"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors duration-150"
            >
              Probar la Herramienta
            </Link>
          </div>
          {progressPercent > 0 && (
            <div className="max-w-sm">
              <p className="text-indigo-200 text-sm mb-2">Tu progreso: {progressPercent}%</p>
              <ProgressBar value={progressPercent} color="indigo" height="sm" />
            </div>
          )}
        </div>
      </section>

      {/* STATS ROW */}
      <div className="relative z-10 -mt-8 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md grid grid-cols-3 divide-x divide-gray-100">
          <div className="text-center py-6 px-4">
            <p className="text-2xl font-bold text-indigo-700">12</p>
            <p className="text-sm text-gray-500 mt-1">Módulos</p>
          </div>
          <div className="text-center py-6 px-4">
            <p className="text-2xl font-bold text-indigo-700">⚙️</p>
            <p className="text-sm text-gray-500 mt-1">Calculadoras Interactivas</p>
          </div>
          <div className="text-center py-6 px-4">
            <p className="text-2xl font-bold text-indigo-700">100%</p>
            <p className="text-sm text-gray-500 mt-1">Gratuito</p>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="text-3xl mb-4">📚</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Curso Estructurado</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              12 módulos de menor a mayor complejidad. Contabilidad, ratios, valoración DCF y
              análisis cualitativo.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="text-3xl mb-4">🔧</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Herramienta de Análisis</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Ingresá los datos de cualquier empresa y obtené ratios calculados, un DCF interactivo y
              un resumen automático.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="text-3xl mb-4">📖</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Glosario Completo</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Más de 40 términos financieros explicados en lenguaje simple, con vínculos al módulo
              donde se enseña cada uno.
            </p>
          </div>
        </div>
      </section>

      {/* COURSE PREVIEW */}
      <section className="bg-gray-50 border-t border-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">El Programa Completo</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {previewModules.map((m) => (
              <Link
                key={m.id}
                to={`/curso/${m.id}`}
                className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-indigo-200 transition-all duration-150 no-underline"
              >
                <span className="text-2xl flex-shrink-0">{m.icon}</span>
                <div>
                  <span className="block text-xs text-gray-400 font-medium">Módulo {m.id}</span>
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{m.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/curso"
              className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
            >
              Ver todos los módulos →
            </Link>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="max-w-4xl mx-auto my-8 px-4">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900 leading-relaxed">
          <span className="font-semibold">⚠️ Aviso importante:</span>{' '}
          Este contenido tiene fines exclusivamente educativos. No constituye asesoramiento financiero
          ni recomendación de inversión. Siempre formá tu propio criterio y consultá a un profesional
          antes de tomar decisiones de inversión.
        </div>
      </div>
    </div>
  );
}
