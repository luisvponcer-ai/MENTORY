import React from 'react';
import { Sparkles, MessageSquare, Flame, Volume2, VolumeX, RotateCcw, Target, Calculator, Brain, BookOpen, ShieldAlert, History, Plus } from 'lucide-react';

interface HeaderProps {
  onOpenRoleplay: () => void;
  onOpenFinance: () => void;
  onOpenRiskAnalysis: () => void;
  onOpenQuiz: () => void;
  onOpenPlaybook: () => void;
  onOpenHistory: () => void;
  onResetChat: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  hasActiveMessages: boolean;
  onBackToHome: () => void;
  savedEvidenceCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenRoleplay,
  onOpenFinance,
  onOpenRiskAnalysis,
  onOpenQuiz,
  onOpenPlaybook,
  onOpenHistory,
  onResetChat,
  audioEnabled,
  onToggleAudio,
  hasActiveMessages,
  onBackToHome,
  savedEvidenceCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-3xl mx-auto px-4 py-3">
        {/* Main Branding Row */}
        <div className="flex items-center justify-between gap-2">
          {/* Logo & Title */}
          <button
            onClick={onBackToHome}
            className="flex items-center gap-3 text-left group focus:outline-none"
            title="Ir al inicio de VENTURE UP"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 p-0.5 shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-amber-400 via-orange-300 to-yellow-200 bg-clip-text text-transparent">
                  VENTURE UP
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-ping" />
                  En línea
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
                Mentor Digital
              </p>
            </div>
          </button>

          {/* Quick Controls */}
          <div className="flex items-center gap-1.5">
            {/* Evidences History Button */}
            <button
              onClick={onOpenHistory}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800/90 border border-slate-700 hover:border-amber-500/40 text-slate-300 hover:text-amber-300 transition-all text-xs font-bold shadow-sm"
              title="Ver historial de evidencias guardadas"
            >
              <History className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xs:inline">Historial</span>
              <span className="px-1.5 py-0.2 rounded-md bg-amber-500/20 text-amber-300 text-[10px]">
                {savedEvidenceCount}
              </span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={onToggleAudio}
              className={`p-2 rounded-xl border transition-all ${
                audioEnabled
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-sm'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
              title={audioEnabled ? 'Voz del mentor activada (clic para desactivar)' : 'Activar voz del mentor'}
              aria-label="Voz del mentor"
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Streak Counter */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold">
              <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
              <span>Racha #1</span>
            </div>

            {/* Reset Chat if has messages */}
            {hasActiveMessages && (
              <button
                onClick={onResetChat}
                className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition-colors"
                title="Nueva conversación (guarda la actual en el historial)"
                aria-label="Nueva conversación"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Tools Floating Ribbon */}
        <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <button
            onClick={onOpenRiskAnalysis}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600/30 to-amber-600/30 border border-rose-500/40 text-rose-200 hover:text-white text-xs font-bold transition-transform active:scale-95 shadow-sm"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Análisis de Riesgos</span>
          </button>

          <button
            onClick={onOpenRoleplay}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-600/30 to-amber-600/30 border border-red-500/40 text-red-200 hover:text-white text-xs font-bold transition-transform active:scale-95"
          >
            <Target className="w-3.5 h-3.5 text-amber-400" />
            <span>Practicar Venta</span>
          </button>

          <button
            onClick={onOpenFinance}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-indigo-600/30 border border-purple-500/40 text-purple-200 hover:text-white text-xs font-bold transition-transform active:scale-95"
          >
            <Calculator className="w-3.5 h-3.5 text-purple-300" />
            <span>Calculadora Ganancia</span>
          </button>

          <button
            onClick={onOpenQuiz}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-600/30 to-rose-600/30 border border-pink-500/40 text-pink-200 hover:text-white text-xs font-bold transition-transform active:scale-95"
          >
            <Brain className="w-3.5 h-3.5 text-pink-300" />
            <span>Test Rápido</span>
          </button>

          <button
            onClick={onOpenPlaybook}
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600/30 to-teal-600/30 border border-emerald-500/40 text-emerald-200 hover:text-white text-xs font-bold transition-transform active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
            <span>Guion "Está Caro"</span>
          </button>
        </div>
      </div>
    </header>
  );
};
