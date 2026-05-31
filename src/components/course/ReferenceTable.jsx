export default function ReferenceTable({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="my-6 rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="bg-gray-800 px-5 py-3">
        <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
          Valores de Referencia
        </h3>
      </div>

      {/* Responsive scroll wrapper */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap">
                Métrica
              </th>
              <th className="px-4 py-3 text-center font-semibold text-emerald-700 whitespace-nowrap">
                Bueno
              </th>
              <th className="px-4 py-3 text-center font-semibold text-yellow-700 whitespace-nowrap">
                Neutral/Atención
              </th>
              <th className="px-4 py-3 text-center font-semibold text-red-700 whitespace-nowrap">
                Malo
              </th>
              <th className="px-4 py-3 text-left font-semibold text-gray-600 whitespace-nowrap">
                Notas
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {items.map((item, index) => (
              <tr
                key={index}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                  {item.metric}
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md font-medium whitespace-nowrap">
                    {item.good}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block bg-yellow-100 text-yellow-800 px-2.5 py-1 rounded-md font-medium whitespace-nowrap">
                    {item.neutral}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-block bg-red-100 text-red-800 px-2.5 py-1 rounded-md font-medium whitespace-nowrap">
                    {item.bad}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs max-w-xs">
                  {item.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100">
        <p className="text-xs text-gray-400 italic">
          * Los valores de referencia varían según el sector y el ciclo económico. Usarlos como guía orientativa, no como regla absoluta.
        </p>
      </div>
    </div>
  );
}
