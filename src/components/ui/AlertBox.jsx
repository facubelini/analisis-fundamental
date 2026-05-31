const typeConfig = {
  info: {
    icon: 'ℹ️',
    border: 'border-blue-400',
    bg: 'bg-blue-50',
    title: 'text-blue-800',
    text: 'text-blue-700',
  },
  tip: {
    icon: '💡',
    border: 'border-green-400',
    bg: 'bg-green-50',
    title: 'text-green-800',
    text: 'text-green-700',
  },
  warning: {
    icon: '⚠️',
    border: 'border-amber-400',
    bg: 'bg-amber-50',
    title: 'text-amber-800',
    text: 'text-amber-700',
  },
  example: {
    icon: '📊',
    border: 'border-purple-400',
    bg: 'bg-purple-50',
    title: 'text-purple-800',
    text: 'text-purple-700',
  },
  'key-concept': {
    icon: '🔑',
    border: 'border-indigo-400',
    bg: 'bg-indigo-50',
    title: 'text-indigo-800',
    text: 'text-indigo-700',
  },
};

export default function AlertBox({ type = 'info', title, children }) {
  const config = typeConfig[type] ?? typeConfig.info;

  return (
    <div className={`rounded-xl border-l-4 ${config.border} ${config.bg} p-4 mb-4`}>
      <div className="flex items-start gap-3">
        <span className="text-lg leading-none mt-0.5" role="img" aria-label={type}>
          {config.icon}
        </span>
        <div className="flex-1 min-w-0">
          {title && (
            <p className={`text-sm font-semibold mb-1 ${config.title}`}>{title}</p>
          )}
          <div className={`text-sm ${config.text}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}
