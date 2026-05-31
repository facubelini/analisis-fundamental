import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';

export default function QuizSection({ questions, moduleId }) {
  const { saveQuizScore, quizScores } = useApp();

  const previousResult = quizScores[moduleId] ?? null;

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showRetry, setShowRetry] = useState(false);

  const allAnswered = questions.length > 0 && Object.keys(answers).length === questions.length;

  function selectAnswer(qIndex, optIndex) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  }

  function handleSubmit() {
    if (!allAnswered) return;
    const score = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
      0
    );
    saveQuizScore(moduleId, score, questions.length);
    setSubmitted(true);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setShowRetry(false);
  }

  const score = submitted
    ? questions.reduce((acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0), 0)
    : null;

  // Show previous score screen (not retrying)
  if (previousResult && !submitted && !showRetry) {
    const pct = Math.round((previousResult.score / previousResult.total) * 100);
    const passed = pct >= 70;
    return (
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden my-6">
        <div className="bg-blue-600 px-6 py-4">
          <h3 className="text-white font-bold text-lg">Quiz del Módulo</h3>
        </div>
        <div className="p-6 text-center">
          <div
            className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 text-3xl font-bold ${
              passed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {pct}%
          </div>
          <p className="text-gray-700 mb-1 text-lg font-medium">
            Resultado anterior
          </p>
          <p className="text-gray-500 mb-6">
            {previousResult.score} de {previousResult.total} respuestas correctas
          </p>
          <button
            onClick={() => setShowRetry(true)}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden my-6">
      <div className="bg-blue-600 px-6 py-4 flex items-center justify-between">
        <h3 className="text-white font-bold text-lg">Quiz del Módulo</h3>
        {!submitted && (
          <span className="text-blue-200 text-sm">
            {Object.keys(answers).length}/{questions.length} respondidas
          </span>
        )}
      </div>

      <div className="divide-y divide-gray-100">
        {questions.map((q, qIndex) => {
          const selected = answers[qIndex];
          const isCorrect = submitted && selected === q.correct;
          const isWrong = submitted && selected !== undefined && selected !== q.correct;

          return (
            <div key={qIndex} className="p-6">
              <p className="font-medium text-gray-900 mb-4">
                <span className="text-blue-600 font-bold mr-2">{qIndex + 1}.</span>
                {q.q}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const isSelected = selected === optIndex;
                  const isCorrectOption = submitted && optIndex === q.correct;
                  const isWrongSelected = submitted && isSelected && !isCorrect;

                  let optionClass =
                    'flex items-start gap-3 w-full px-4 py-3 rounded-lg border text-left text-sm transition-all ';

                  if (!submitted) {
                    optionClass += isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-900 font-medium'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-700 cursor-pointer';
                  } else if (isCorrectOption) {
                    optionClass += 'border-emerald-400 bg-emerald-50 text-emerald-900 font-medium';
                  } else if (isWrongSelected) {
                    optionClass += 'border-red-400 bg-red-50 text-red-900 font-medium';
                  } else {
                    optionClass += 'border-gray-100 bg-gray-50 text-gray-400';
                  }

                  return (
                    <button
                      key={optIndex}
                      onClick={() => selectAnswer(qIndex, optIndex)}
                      disabled={submitted}
                      className={optionClass}
                    >
                      <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5">
                        {!submitted && isSelected && (
                          <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                        )}
                        {submitted && isCorrectOption && (
                          <svg className="w-3 h-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        {submitted && isWrongSelected && (
                          <svg className="w-3 h-3 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        )}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {submitted && q.explanation && (
                <div
                  className={`mt-4 p-3 rounded-lg text-sm ${
                    isCorrect
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                      : 'bg-amber-50 border border-amber-200 text-amber-800'
                  }`}
                >
                  <span className="font-medium">Explicación: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`inline-flex items-center gap-2 font-medium px-6 py-2.5 rounded-lg transition-colors ${
              allAnswered
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Ver resultados
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div>
              <span className="font-bold text-lg">
                Resultado:{' '}
                <span
                  className={
                    score / questions.length >= 0.7
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }
                >
                  {score}/{questions.length}
                </span>
              </span>
              <span className="ml-2 text-gray-500 text-sm">
                ({Math.round((score / questions.length) * 100)}%)
              </span>
            </div>
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-2 text-sm bg-white border border-gray-300 hover:border-blue-400 text-gray-700 hover:text-blue-600 font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Reintentar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
