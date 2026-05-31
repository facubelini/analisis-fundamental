import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const TOTAL_MODULES = 12;

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable or quota exceeded — silently ignore
  }
}

export function AppProvider({ children }) {
  const [completedModules, setCompletedModules] = useState(() => {
    const arr = readLS('af_completed', []);
    return new Set(Array.isArray(arr) ? arr : []);
  });

  const [quizScores, setQuizScores] = useState(() =>
    readLS('af_quiz_scores', {})
  );

  const [analysisData, setAnalysisDataState] = useState(() =>
    readLS('af_analysis', {})
  );

  const [apiKey, setApiKeyState] = useState(() =>
    readLS('af_apikey', '')
  );

  // Persist completedModules as array
  useEffect(() => {
    writeLS('af_completed', Array.from(completedModules));
  }, [completedModules]);

  useEffect(() => {
    writeLS('af_quiz_scores', quizScores);
  }, [quizScores]);

  useEffect(() => {
    writeLS('af_analysis', analysisData);
  }, [analysisData]);

  useEffect(() => {
    writeLS('af_apikey', apiKey);
  }, [apiKey]);

  function markModuleComplete(id) {
    setCompletedModules(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }

  function isModuleComplete(id) {
    return completedModules.has(id);
  }

  function saveQuizScore(moduleId, score, total) {
    setQuizScores(prev => ({
      ...prev,
      [moduleId]: { score, total },
    }));
  }

  function setAnalysisData(data) {
    setAnalysisDataState(data);
  }

  function setApiKey(key) {
    setApiKeyState(key);
  }

  const progressPercent = Math.round(
    (completedModules.size / TOTAL_MODULES) * 100
  );

  const value = {
    completedModules,
    quizScores,
    analysisData,
    apiKey,
    markModuleComplete,
    isModuleComplete,
    saveQuizScore,
    progressPercent,
    setAnalysisData,
    setApiKey,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
