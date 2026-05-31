const colorClasses = {
  indigo: 'bg-indigo-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  red: 'bg-red-500',
};

const heightClasses = {
  sm: 'h-1.5',
  md: 'h-2.5',
};

function resolveColor(value, colorProp) {
  if (colorProp) return colorClasses[colorProp] ?? colorClasses.indigo;
  if (value < 30) return colorClasses.red;
  if (value <= 70) return colorClasses.yellow;
  return colorClasses.green;
}

export default function ProgressBar({ value = 0, showLabel = false, color, height = 'md' }) {
  const clamped = Math.min(100, Math.max(0, value));
  const barColor = resolveColor(clamped, color);
  const barHeight = heightClasses[height] ?? heightClasses.md;

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 bg-gray-200 rounded-full overflow-hidden ${barHeight}`}>
        <div
          className={`${barHeight} ${barColor} rounded-full transition-all duration-500 ease-in-out`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs font-medium text-gray-600 w-8 text-right">
          {clamped}%
        </span>
      )}
    </div>
  );
}
