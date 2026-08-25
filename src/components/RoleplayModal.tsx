import React from 'react';
import { X, Target, Zap, ArrowRight, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { ROLEPLAY_SCENARIOS } from '../data/roleplayScenarios';
import { RoleplayScenario } from '../types';

interface RoleplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScenario: (scenario: RoleplayScenario) => void;
}

export const RoleplayModal: React.FC<RoleplayModalProps> = ({
  isOpen,
  onClose,
  onSelectScenario,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl bg-slate-900 border border-amber-500/30 p-5 sm:p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Simulador de Ventas en Vivo</h2>
              <p className="text-xs font-bold text-amber-400">
                "Yo seré el cliente y tú serás el vendedor 🛍️"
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

        {/* Instructions */}
        <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3.5 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-200 leading-relaxed">
            <span className="font-black text-amber-300 block mb-0.5">¿Cómo funciona?</span>
            VENTURE UP adoptará el papel del cliente. Tú respondes con tus mejores argumentos y el mentor analizará tus aciertos (👏), qué puedes mejorar (💡) y te dará otra oportunidad para perfeccionarlo.
          </div>
        </div>

        {/* Scenarios List */}
        <div className="space-y-3 pt-1">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            Selecciona un escenario de práctica:
          </h3>

          <div className="space-y-2.5">
            {ROLEPLAY_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                onClick={() => {
                  onSelectScenario(sc);
                  onClose();
                }}
                className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800/60 transition-all group flex flex-col gap-2 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl p-1.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                      {sc.icon}
                    </span>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors">
                        {sc.title}
                      </h4>
                      <span className="text-[11px] font-bold text-slate-400">
                        {sc.targetSkill}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                      sc.difficulty === 'Fácil'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        : sc.difficulty === 'Intermedio'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                    }`}
                  >
                    {sc.difficulty}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-medium">
                  {sc.description}
                </p>

                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-amber-200/90 italic flex items-center gap-2">
                  <span className="font-bold text-amber-400 not-italic flex-shrink-0">
                    Cliente dice:
                  </span>
                  <span className="line-clamp-1">"{sc.initialCustomerPhrase}"</span>
                </div>

                <div className="flex items-center justify-between text-[11px] font-bold text-amber-400 group-hover:text-amber-300 pt-1">
                  <span>Iniciar simulación ahora</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
