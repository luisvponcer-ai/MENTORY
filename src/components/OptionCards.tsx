import React from 'react';
import { MENTOR_OPTIONS } from '../data/mentorOptions';
import { TopicOption } from '../types';
import { ChevronRight, ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

interface OptionCardsProps {
  onSelectOption: (option: TopicOption) => void;
  onDirectRoleplay: () => void;
  onDirectFinance: () => void;
  onDirectRiskAnalysis: () => void;
}

export const OptionCards: React.FC<OptionCardsProps> = ({
  onSelectOption,
  onDirectRoleplay,
  onDirectFinance,
  onDirectRiskAnalysis,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Friendly Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-amber-500/30 p-6 sm:p-7 shadow-2xl">
        {/* Glow decoration */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Mentor Digital para Emprendedores
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight">
            ¡Hola! 👋 <br />
            <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200 bg-clip-text text-transparent">
              ¿Qué estás buscando hoy?
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Aprende a vender sin miedo, negocia con clientes, calcula tus ganancias, evalúa riesgos de negocio y simula situaciones reales. Elige una opción o escríbeme abajo.
          </p>

          {/* Quick Highlight Buttons */}
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              onClick={onDirectRiskAnalysis}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white text-sm font-black shadow-lg shadow-rose-600/30 hover:brightness-110 active:scale-95 transition-all"
            >
              <span>🛡️ Análisis de Riesgos</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onDirectRoleplay}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 text-sm font-black shadow-lg shadow-orange-500/30 hover:brightness-110 active:scale-95 transition-all"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>Simular Venta en Vivo</span>
            </button>

            <button
              onClick={onDirectFinance}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-slate-200 text-sm font-bold hover:bg-slate-700/80 active:scale-95 transition-all"
            >
              <span>📊 Ganancia = Ventas - Gastos</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid of 7 Required Options */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-black tracking-wider uppercase text-slate-400">
            Opciones Rápidas de Mentoría
          </h2>
          <span className="text-xs font-semibold text-amber-400/90 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Práctico
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {MENTOR_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelectOption(opt)}
              className="group relative text-left p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/90 transition-all duration-200 shadow-md hover:shadow-xl hover:shadow-amber-500/5 active:scale-[0.98] flex flex-col justify-between"
            >
              {/* Header inside card */}
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 rounded-2xl bg-slate-800/80 border border-slate-700/80 group-hover:scale-110 transition-transform">
                    {opt.emoji}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-base sm:text-lg text-white group-hover:text-amber-300 transition-colors">
                      {opt.title}
                    </h3>
                    <span className="inline-block text-[11px] font-bold text-slate-400">
                      {opt.badgeText}
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-amber-300 group-hover:bg-amber-500/20 transition-all">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* Tagline / Subtitle */}
              <p className="text-xs sm:text-sm text-slate-300 font-medium line-clamp-2 mt-1 leading-snug">
                {opt.tagline}
              </p>

              {/* Action pill */}
              <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-bold text-amber-400/80 group-hover:text-amber-300">
                <span>Comenzar mentoría</span>
                <span className="text-slate-500 group-hover:text-slate-300 font-normal">
                  Toca para iniciar
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
