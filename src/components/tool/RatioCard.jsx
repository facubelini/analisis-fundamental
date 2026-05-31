import { Link } from 'react-router-dom';
import { interpretRatio, statusColors } from '../../utils/ratioInterpretation.js';

function formatValue(value, unit) {
  if (value == null || isNaN(value)) return '—';
  const rounded = parseFloat(value.toFixed(2));
  if (unit === '%') return `${rounded}%`;
  if (unit === 'x') return `${rounded}x`;
  if (unit === '$') return `$${rounded.toLocaleString('es-AR')}`;
  return String(rounded);
}

const borderColorMap = {
  good: 'border-l-green-500',
  neutral: 'border-l-yellow-500',
  watch: 'border-l-orange-500',
  bad: 'border-l-red-500',
  na: 'border-l-gray-300',
};

export default function RatioCard({ label, value, unit = '', ratioKey, moduleLink }) {
  const interpretation = interpretRatio(ratioKey, value);
  const { status, label: statusLabel, explanation } = interpretation;
  const colors = statusColors[status] || statusColors.na;
  const borderColor = borderColorMap[status] || borderColorMap.na;

  return (
    <div
      className={`bg-white border border-gray-200 border-l-4 ${borderColor} rounded-lg p-4 shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm font-semibold text-gray-700 leading-tight">{label}</span>
        <span
          className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${colors.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} inline-block`} />
          {statusLabel}
        </span>
      </div>

      <div className={`text-2xl font-bold ${status === 'na' ? 'text-gray-400' : 'text-gray-900'}`}>
        {formatValue(value, unit)}
      </div>

      <p className="text-xs text-gray-500 leading-relaxed">{explanation}</p>

      {moduleLink != null && (
        <Link
          to={`/modulo/${moduleLink}`}
          className="mt-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:underline self-start"
        >
          Aprender &rarr; Módulo {moduleLink}
        </Link>
      )}
    </div>
  );
}
