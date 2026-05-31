import { useState } from 'react';

export default function Tooltip({ text, children, className = '' }) {
  const [visible, setVisible] = useState(false);

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <span
        className="inline-flex cursor-help border-b border-dotted border-gray-400"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        {children}
      </span>

      {visible && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none">
          <span className="block bg-gray-900 text-white text-xs rounded-lg p-3 max-w-xs shadow-lg w-max">
            {text}
          </span>
          {/* Triangle pointer */}
          <span className="block w-0 h-0 mx-auto border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
        </span>
      )}
    </span>
  );
}
