import { useState, useEffect } from 'react';

function readLocalStorage(key, initialValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return initialValue;
    return JSON.parse(raw);
  } catch {
    return initialValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readLocalStorage(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable or quota exceeded — silently ignore
    }
  }, [key, value]);

  return [value, setValue];
}
