import React, { useState } from 'react';
import { X, ShieldAlert, Sparkles, Send, CheckCircle2, AlertTriangle, AlertCircle, ArrowRight, Building2, Tag, Users, DollarSign, Target, HelpCircle } from 'lucide-react';
import { RiskAnalysisData } from '../types';

interface RiskAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendToMentor: (prompt: string, riskData?: RiskAnalysisData) => void;
}

export const RiskAnalysisModal: React.FC<RiskAnalysisModalProps> = ({
  isOpen,
  onClose,
  onSendToMentor,
}) => {
  const [formData, setFormData] = useState<RiskAnalysisData>({
    enterpriseName: '',
    sector: '',
    productOrService: '',
    targetAudience: '',
    investment: '',
    price: '',
    competition: '',
  });

  const [activePreset, setActivePreset] = useState<string | null>(null);

  if (!isOpen) return null;

  const presets = [
    {
      label: '🍰 Repostería Artesanal & Postres',
      data: {
        enterpriseName: 'Dulce Antojo',
        sector: 'Alimentos y Gastronomía',
        productOrService: 'Pasteles personalizados y postres en vaso para cumpleaños y regalos',
        targetAudience: 'Jóvenes y familias de 18 a 40 años que buscan detalles dulces para celebrar',
        investment: '$200 USD para insumos iniciales, empaques ecológicos y moldes',
        price: '$15 por pastel mediano / $3 por postre en vaso',
        competition: 'Panaderías tradicionales y otras cuentas locales de Instagram',
      },
    },
    {
      label: '👕 Ropa Urbana & Accesorios',
      data: {
        enterpriseName: 'Urban Streetwear',
        sector: 'Moda y Ropa Juvenil',
        productOrService: 'Camisetas oversized y gorras con estampados propios y exclusivos',
        targetAudience: 'Adolescentes y universitarios de 15 a 25 años amantes de la moda urbana',
        investment: '$350 USD para lote inicial de prendas lisas y estampado',
        price: '$20 por camiseta / $12 por gorra',
        competition: 'Tiendas de centros comerciales y marcas independientes por TikTok',
      },
    },
    {
      label: '📱 Servicio de Edición & Contenido',
      data: {
        enterpriseName: 'ClipStudio Media',
        sector: 'Servicios Digitales y Creación de Contenido',
        productOrService: 'Paquetes de edición de Reels y TikToks para pequeños negocios',
        targetAudience: 'Emprendedores locales y creadores sin tiempo para editar sus videos',
        investment: '$50 USD para software de edición y almacenamiento en la nube',
        price: '$80 USD por pack mensual de 8 videos cortos editados',
        competition: 'Editores freelance en plataformas online y agencias digitales',
      },
    },
  ];

  const handleApplyPreset = (preset: typeof presets[0]) => {
    setActivePreset(preset.label);
    setFormData(preset.data);
  };

  const handleDirectAskProtocol = () => {
    onSendToMentor('Quiero hacer un análisis de riesgos');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedPrompt = `¡Hola VENTURE UP! Quiero hacer un análisis de riesgos para mi emprendimiento con estos datos:

1. **Nombre del emprendimiento**: ${formData.enterpriseName || 'Mi Negocio'}
2. **Sector**: ${formData.sector || 'Comercio / Servicios'}
3. **Producto/servicio**: ${formData.productOrService || 'Productos para la venta'}
4. **Público objetivo**: ${formData.targetAudience || 'Clientes en general'}
5. **Inversión**: ${formData.investment || 'Inversión inicial'}
6. **Precio**: ${formData.price || 'Precio competitivo'}
7. **Competencia**: ${formData.competition || 'Competidores del sector'}

Por favor presenta los resultados usando estrictamente el formato:
🔴 RIESGOS (Rojo): [Elemento] - [Porcentaje]% - [Explicación].
🟡 FACTORES CLAVE (Amarillo): [Elemento] - [Porcentaje]% - [Explicación].
🟢 FORTALEZAS (Verde): [Elemento] - [Porcentaje]% - [Explicación].
Nota: Siempre aclara que estos porcentajes son estimaciones orientativas.`;

    onSendToMentor(formattedPrompt, formData);
    onClose();
  };

  const isFormValid =
    formData.enterpriseName.trim() !== '' &&
    formData.sector.trim() !== '' &&
    formData.productOrService.trim() !== '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-rose-500/30 rounded-3xl w-full max-w-xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-rose-950/60 via-slate-900 to-amber-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-extrabold text-base sm:text-lg text-white flex items-center gap-2">
                Análisis de Riesgos
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-wider">
                  Protocolo Oficial
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                🔴 Riesgos &nbsp;•&nbsp; 🟡 Factores Clave &nbsp;•&nbsp; 🟢 Fortalezas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          {/* Fast Protocol Trigger Banner */}
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Activación por comando directo
              </p>
              <p className="text-[11px] text-slate-400">
                También puedes pedirle al mentor <span className="text-rose-200 font-semibold">"Quiero hacer un análisis de riesgos"</span> directamente en el chat.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDirectAskProtocol}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold whitespace-nowrap transition-all shadow-sm"
            >
              Pedir en Chat
            </button>
          </div>

          {/* Preset Buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              ⚡ Opciones rápidas de ejemplo para probar:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {presets.map((preset, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                    activePreset === preset.label
                      ? 'bg-rose-500/20 border-rose-500 text-white font-semibold shadow-sm'
                      : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form id="risk-analysis-form" onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  1. Nombre del emprendimiento *
                </label>
                <input
                  type="text"
                  required
                  value={formData.enterpriseName}
                  onChange={(e) => setFormData({ ...formData, enterpriseName: e.target.value })}
                  placeholder="Ej. Sweet Berry, Moda X..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  2. Sector *
                </label>
                <input
                  type="text"
                  required
                  value={formData.sector}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  placeholder="Ej. Gastronomía, Ropa, Belleza..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                3. Producto o servicio ofrecido *
              </label>
              <input
                type="text"
                required
                value={formData.productOrService}
                onChange={(e) => setFormData({ ...formData, productOrService: e.target.value })}
                placeholder="Ej. Cupcakes personalizados con entrega a domicilio..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                4. Público objetivo
              </label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                placeholder="Ej. Estudiantes y jóvenes de 16 a 28 años en mi ciudad..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  5. Inversión estimada
                </label>
                <input
                  type="text"
                  value={formData.investment}
                  onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
                  placeholder="Ej. $100 USD iniciales..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  6. Precio de venta
                </label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Ej. $5 por unidad / pack de $12..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                7. Competencia principal
              </label>
              <input
                type="text"
                value={formData.competition}
                onChange={(e) => setFormData({ ...formData, competition: e.target.value })}
                placeholder="Ej. Vendedores locales en redes sociales y tiendas físicas..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
            </div>
          </form>

          {/* Information box */}
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              Estructura de respuesta garantizada:
            </p>
            <p>🔴 <strong>RIESGOS:</strong> Evaluación de vulnerabilidades y puntos a proteger.</p>
            <p>🟡 <strong>FACTORES CLAVE:</strong> Elementos determinantes para no fallar.</p>
            <p>🟢 <strong>FORTALEZAS:</strong> Ventajas competitivas para explotar al máximo.</p>
            <p className="text-amber-400/90 text-[10px]">
              * Todos los porcentajes calculados son estimaciones orientativas para guiar tus decisiones.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            Cancelar
          </button>

          <button
            type="submit"
            form="risk-analysis-form"
            disabled={!isFormValid}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
              isFormValid
                ? 'bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-white shadow-rose-500/20 active:scale-95'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <span>Generar Análisis de Riesgos</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
