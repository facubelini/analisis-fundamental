import { Link } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/curso', label: 'Curso' },
  { to: '/herramienta', label: 'Herramienta' },
  { to: '/glosario', label: 'Glosario' },
  { to: '/progreso', label: 'Progreso' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto py-8 px-4 flex flex-col gap-6">

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-300 text-amber-900 rounded-lg px-4 py-3 text-sm">
          <p>
            <span className="font-bold">⚠️ Aviso Legal:</span>{' '}
            Este contenido tiene únicamente fines educativos. No constituye asesoramiento financiero
            ni recomendación de inversión. Formá tu propio criterio o consultá a un profesional
            antes de tomar decisiones de inversión.
          </p>
        </div>

        {/* Top row: Logo + tagline */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white hover:text-indigo-400 transition-colors">
            <span>📈</span>
            <span>Análisis Fundamental</span>
          </Link>
          <p className="text-gray-400 text-sm">Aprende a invertir desde cero</p>
        </div>

        {/* Middle row: Nav links */}
        <nav className="flex flex-wrap gap-4">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="text-gray-300 hover:text-white transition-colors text-sm"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Bottom row: Copyright */}
        <p className="text-gray-500 text-xs border-t border-gray-700 pt-4">
          © 2025 · Análisis Fundamental · Proyecto educativo
        </p>
      </div>
    </footer>
  );
}
