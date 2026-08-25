import React, { useState } from 'react';
import { X, BookOpen, Copy, Check, MessageSquare, Sparkles, AlertTriangle } from 'lucide-react';
import { QUICK_SALES_TIPS } from '../data/salesPlaybook';

interface SalesPlaybookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendScriptToChat: (script: string) => void;
}

export const SalesPlaybookModal: React.FC<SalesPlaybookModalProps> = ({
  isOpen,
  onClose,
  onSendScriptToChat,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl bg-slate-900 border border-emerald-500/30 p-5 sm:p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Guiones y Respuestas de Venta</h2>
              <p className="text-xs font-bold text-emerald-300">
                Frases exactas para copiar y cerrar más ventas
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

        {/* List of Tips */}
        <div className="space-y-3.5">
          {QUICK_SALES_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 shadow-md"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm sm:text-base text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {tip.title}
                </h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                  {tip.category}
                </span>
              </div>

              <p className="text-xs text-slate-400 italic">
                Situación: {tip.situation}
              </p>

              {/* Phrase to say */}
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400">
                  <span>✅ Qué decir (Fórmula Ganadora):</span>
                  <button
                    onClick={() => handleCopy(tip.id, tip.phraseToSay)}
                    className="inline-flex items-center gap-1 text-[10px] bg-emerald-500/20 hover:bg-emerald-500/30 px-2 py-1 rounded-md text-emerald-300 transition-colors"
                  >
                    {copiedId === tip.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copiar frase</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-emerald-100 font-semibold leading-snug">
                  {tip.phraseToSay}
                </p>
              </div>

              {/* Phrase to avoid */}
              <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/20 text-xs text-rose-200">
                <span className="font-bold text-rose-400 flex items-center gap-1.5 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Evita decir esto:
                </span>
                <p className="text-[11px] text-rose-300/90 line-through decoration-rose-400">
                  {tip.phraseToAvoid}
                </p>
              </div>

              {/* Why it works */}
              <div className="text-[11px] text-slate-300 leading-relaxed pt-1 flex items-start justify-between gap-3">
                <span>
                  <strong className="text-amber-400">Por qué funciona:</strong> {tip.whyItWorks}
                </span>

                <button
                  onClick={() => {
                    onClose();
                    onSendScriptToChat(
                      `¡Hola VENTURE UP! Quiero que me ayudes a adaptar este guion para mi producto: "${tip.phraseToSay}". Mi negocio vende: [escribe tu producto aquí]`
                    );
                  }}
                  className="flex-shrink-0 text-[10px] font-bold text-amber-400 hover:text-amber-300 underline"
                >
                  Personalizar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
