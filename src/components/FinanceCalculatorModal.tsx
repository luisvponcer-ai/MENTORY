import React, { useState } from 'react';
import { X, Calculator, ArrowRight, DollarSign, TrendingUp, AlertCircle, Sparkles } from 'lucide-react';

interface FinanceCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendToMentor: (prompt: string, financialData: any) => void;
}

export const FinanceCalculatorModal: React.FC<FinanceCalculatorModalProps> = ({
  isOpen,
  onClose,
  onSendToMentor,
}) => {
  const [productName, setProductName] = useState('Mi Producto / Servicio');
  const [unitCost, setUnitCost] = useState<number | ''>(5);
  const [salePrice, setSalePrice] = useState<number | ''>(12);
  const [unitsSold, setUnitsSold] = useState<number | ''>(20);
  const [extraExpenses, setExtraExpenses] = useState<number | ''>(15);

  if (!isOpen) return null;

  const numUnitCost = typeof unitCost === 'number' ? unitCost : 0;
  const numSalePrice = typeof salePrice === 'number' ? salePrice : 0;
  const numUnits = typeof unitsSold === 'number' ? unitsSold : 0;
  const numExtra = typeof extraExpenses === 'number' ? extraExpenses : 0;

  // Formula: Ganancia = Ventas - Gastos
  const totalSales = numSalePrice * numUnits;
  const productCosts = numUnitCost * numUnits;
  const totalExpenses = productCosts + numExtra;
  const netProfit = totalSales - totalExpenses;
  const margin = totalSales > 0 ? ((netProfit / totalSales) * 100).toFixed(1) : '0';

  const handleConsultMentor = () => {
    const message = `📊 Hola VENTURE UP, ayúdame a analizar mis números financieros:
- Producto: ${productName}
- Costo por producto: $${numUnitCost}
- Precio de venta unitario: $${numSalePrice}
- Unidades vendidas: ${numUnits}
- Ventas totales: $${totalSales}
- Gastos totales (costo de productos + extras de empaque/envío): $${totalExpenses}
- Ganancia neta calculada (Ganancia = Ventas - Gastos): $${netProfit} (${margin}% margen)

¿Qué opinas de estos números y qué consejo me das para ganar más mañana?`;

    onSendToMentor(message, {
      costPerUnit: numUnitCost,
      unitsSold: numUnits,
      totalSales,
      totalExpenses,
      netProfit,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-purple-500/30 p-5 sm:p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Calculadora de Ganancias</h2>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wide">
                Fórmula: Ganancia = Ventas - Gastos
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

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Nombre de tu producto o servicio
            </label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-semibold focus:outline-none focus:border-purple-400"
              placeholder="Ej: Camisetas estampadas, Postres, etc."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Costo unitario ($)
                <span className="block text-[10px] font-normal text-slate-400">¿Cuánto te cuesta producirlo?</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={unitCost}
                  onChange={(e) => setUnitCost(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  className="w-full pl-7 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Precio de venta ($)
                <span className="block text-[10px] font-normal text-slate-400">¿A cuánto lo vendes al cliente?</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  className="w-full pl-7 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Unidades vendidas
                <span className="block text-[10px] font-normal text-slate-400">Cantidad vendida</span>
              </label>
              <input
                type="number"
                min="1"
                value={unitsSold}
                onChange={(e) => setUnitsSold(e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Gastos extras ($)
                <span className="block text-[10px] font-normal text-slate-400">Empaques, envíos, pasajes</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={extraExpenses}
                  onChange={(e) => setExtraExpenses(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  className="w-full pl-7 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-bold focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800/80 pb-2">
            <span>Ventas Totales:</span>
            <span className="font-extrabold text-emerald-400 text-sm">${totalSales.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800/80 pb-2">
            <span>Gastos Totales (Costo + Extras):</span>
            <span className="font-extrabold text-rose-400 text-sm">-${totalExpenses.toFixed(2)}</span>
          </div>

          <div className="flex justify-between items-center pt-1">
            <div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Tu Ganancia Neta:
              </span>
              <span className="text-[11px] text-amber-400 font-medium">Margen: {margin}%</span>
            </div>
            <span
              className={`text-2xl font-black ${
                netProfit >= 0 ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              ${netProfit.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-2">
          <button
            onClick={handleConsultMentor}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-black text-sm shadow-lg shadow-purple-500/25 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Consultar estos números con VENTURE UP</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-[11px] text-slate-400">
            VENTURE UP te dará recomendaciones personalizadas para aumentar tus ventas y reducir tus gastos.
          </p>
        </div>
      </div>
    </div>
  );
};
