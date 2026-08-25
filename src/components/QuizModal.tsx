import React, { useState } from 'react';
import { X, Brain, CheckCircle2, XCircle, Sparkles, ArrowRight, RotateCcw, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAskMentorAboutTopic: (question: string) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  onAskMentorAboutTopic,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentIndex];

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
    setShowResult(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
      if (score >= 3) {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-pink-500/30 p-5 sm:p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/30">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Validador de Conocimientos</h2>
              <p className="text-xs font-bold text-pink-300">
                Ponte a prueba en ventas y finanzas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!quizFinished ? (
          <div className="space-y-4">
            {/* Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>Pregunta {currentIndex + 1} de {QUIZ_QUESTIONS.length}</span>
                <span>Categoría: <strong className="text-pink-400">{currentQ.category}</strong></span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-500 transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white font-bold text-sm sm:text-base leading-snug">
              {currentQ.question}
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let btnStyle = 'bg-slate-950 border-slate-800 hover:border-pink-500/40 hover:bg-slate-800/60';

                if (showResult) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-200';
                  } else {
                    btnStyle = 'bg-slate-950/50 border-slate-800/50 opacity-50';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={showResult}
                    className={`w-full text-left p-3.5 rounded-2xl border font-medium text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {showResult && (
                      <div>
                        {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
                        {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Result & Mentor Tip */}
            {showResult && (
              <div className="space-y-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 animate-in fade-in">
                <div className="text-xs leading-relaxed text-slate-300">
                  <strong className="text-amber-400 block mb-1">Explicación del Mentor:</strong>
                  {currentQ.explanation}
                </div>

                <div className="p-2.5 rounded-xl bg-pink-500/10 border border-pink-500/20 text-xs text-pink-200 font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-pink-400 flex-shrink-0" />
                  <span>Tip Pro: {currentQ.mentorTip}</span>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/20 hover:brightness-110 active:scale-95 transition-all"
                >
                  <span>{currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Finished Screen */
          <div className="text-center space-y-4 py-4">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 shadow-xl">
              <Award className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-white">¡Test Completado!</h3>
              <p className="text-xs text-slate-400">
                Tu puntuación final:
              </p>
              <div className="text-3xl font-black text-pink-400">
                {score} / {QUIZ_QUESTIONS.length}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-medium px-4">
              {score === QUIZ_QUESTIONS.length
                ? '¡Impresionante! Tienes mentalidad de vendedor pro. Estás listo para cerrar ventas reales con confianza.'
                : score >= 3
                ? '¡Muy buen trabajo! Tienes las bases claras. Sigue practicando las simulaciones con VENTURE UP.'
                : '¡Buen intento! Cada error es un aprendizaje. Practica con el mentor para dominar las ventas.'}
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  onClose();
                  onAskMentorAboutTopic('¡Hola VENTURE UP! Acabo de hacer el test de conocimientos. Ayúdame a repasar los puntos clave para vender más hoy.');
                }}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pink-500/30 hover:brightness-110 active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Profundizar con VENTURE UP en el Chat</span>
              </button>

              <button
                onClick={handleRestart}
                className="w-full py-2.5 px-4 rounded-2xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Repetir el Test</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
