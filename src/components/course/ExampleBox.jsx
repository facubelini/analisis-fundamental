export default function ExampleBox({ company, data, children }) {
  return (
    <div className="my-6 rounded-xl border border-purple-200 bg-purple-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-3 bg-purple-100 border-b border-purple-200">
        <span className="text-lg" role="img" aria-label="gráfico">
          📊
        </span>
        <h4 className="font-semibold text-purple-900 text-sm sm:text-base">
          Ejemplo:{' '}
          <span className="font-bold">{company}</span>
        </h4>
      </div>

      <div className="p-5">
        {/* Data grid */}
        {data && data.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-4">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-2 py-1.5 border-b border-purple-100 last:border-b-0"
              >
                <span className="text-sm text-purple-700 min-w-0">
                  {item.label}
                </span>
                <span
                  className={`text-sm text-right flex-shrink-0 ${
                    item.highlight
                      ? 'font-bold text-purple-900'
                      : 'text-purple-800'
                  }`}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Children explanation */}
        {children && (
          <div className="mt-3 text-sm text-purple-800 leading-relaxed space-y-2">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
