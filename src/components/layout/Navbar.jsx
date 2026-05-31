import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';

const navLinks = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/curso', label: 'Curso' },
  { to: '/herramienta', label: 'Herramienta' },
  { to: '/glosario', label: 'Glosario' },
  { to: '/progreso', label: 'Progreso' },
];

const linkClass = ({ isActive }) =>
  isActive
    ? 'text-indigo-600 font-semibold'
    : 'text-gray-600 hover:text-indigo-600 transition-colors duration-150';

export default function Navbar() {
  const { progressPercent } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-800 hover:text-indigo-600 transition-colors">
          <span>📈</span>
          <span>Análisis Fundamental</span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right: progress badge + hamburger */}
        <div className="flex items-center gap-3">
          <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap">
            {progressPercent}% completado
          </span>

          {/* Hamburger button (mobile only) */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus:outline-none"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="md:hidden absolute left-0 right-0 bg-white shadow-md z-40 px-4 py-4 flex flex-col gap-4">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={linkClass}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
