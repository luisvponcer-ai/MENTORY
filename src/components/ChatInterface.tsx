import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Sparkles,
  Bot,
  User,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Target,
  Calculator,
  ArrowRight,
  TrendingUp,
  Flame,
  HelpCircle,
} from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (text: string) => void;
  activeTopic?: string | null;
  onOpenRoleplay: () => void;
  onOpenFinance: () => void;
  onOpenRiskAnalysis: () => void;
  onOpenHistory: () => void;
  audioEnabled: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  onSendMessage,
  activeTopic,
  onOpenRoleplay,
  onOpenFinance,
  onOpenRiskAnalysis,
  onOpenHistory,
  audioEnabled,
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Audio speech synthesis helper
  const handleSpeak = (messageId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingId === messageId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/[*#_~`]/g, '')
      .replace(/https?:\/\/\S+/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-ES';
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(messageId);
    window.speechSynthesis.speak(utterance);
  };

  // Play audio automatically if audioEnabled and new assistant message arrives
  useEffect(() => {
    if (!audioEnabled) return;
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.role === 'assistant') {
      handleSpeak(lastMsg.id, lastMsg.content);
    }
  }, [messages, audioEnabled]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickChip = (text: string) => {
    if (isLoading) return;
    onSendMessage(text);
  };

  // Custom Formatted Content Parser for Mentor format
  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');

    return (
      <div className="space-y-2.5 text-sm sm:text-base leading-relaxed">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={idx} className="h-1.5" />;

          // Highlight Risk Analysis sections
          if (trimmed.startsWith('🔴') || trimmed.toUpperCase().includes('RIESGOS (ROJO)') || trimmed.toUpperCase().startsWith('RIESGOS:')) {
            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-rose-950/70 border border-rose-500/40 text-rose-100 my-2 shadow-md shadow-rose-950/40"
              >
                <div className="text-xs uppercase tracking-wider text-rose-400 font-black mb-1 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                  🔴 RIESGOS:
                </div>
                <div className="font-medium text-rose-100 text-sm" dangerouslySetInnerHTML={{ __html: formatBold(trimmed.replace(/^🔴\s*(RIESGOS\s*(\(Rojo\))?:?\s*)?/i, '')) }} />
              </div>
            );
          }

          if (trimmed.startsWith('🟡') || trimmed.toUpperCase().includes('FACTORES CLAVE (AMARILLO)') || trimmed.toUpperCase().startsWith('FACTORES CLAVE:')) {
            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-amber-950/70 border border-amber-500/40 text-amber-100 my-2 shadow-md shadow-amber-950/40"
              >
                <div className="text-xs uppercase tracking-wider text-amber-400 font-black mb-1 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  🟡 FACTORES CLAVE:
                </div>
                <div className="font-medium text-amber-100 text-sm" dangerouslySetInnerHTML={{ __html: formatBold(trimmed.replace(/^🟡\s*(FACTORES CLAVE\s*(\(Amarillo\))?:?\s*)?/i, '')) }} />
              </div>
            );
          }

          if (trimmed.startsWith('🟢') || trimmed.toUpperCase().includes('FORTALEZAS (VERDE)') || trimmed.toUpperCase().startsWith('FORTALEZAS:')) {
            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-100 my-2 shadow-md shadow-emerald-950/40"
              >
                <div className="text-xs uppercase tracking-wider text-emerald-400 font-black mb-1 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  🟢 FORTALEZAS:
                </div>
                <div className="font-medium text-emerald-100 text-sm" dangerouslySetInnerHTML={{ __html: formatBold(trimmed.replace(/^🟢\s*(FORTALEZAS\s*(\(Verde\))?:?\s*)?/i, '')) }} />
              </div>
            );
          }

          if (trimmed.toLowerCase().startsWith('nota:') || trimmed.toLowerCase().includes('estimaciones orientativas')) {
            return (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-300 text-xs my-2 italic flex items-center gap-2"
              >
                <span className="text-amber-400 font-bold not-italic">ℹ️</span>
                <span dangerouslySetInnerHTML={{ __html: formatBold(trimmed) }} />
              </div>
            );
          }

          // Highlight Roleplay sections
          if (trimmed.startsWith('👏') || trimmed.toLowerCase().includes('lo que hiciste genial')) {
            return (
              <div
                key={idx}
                className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 font-semibold my-1.5 shadow-sm"
              >
                <div className="text-xs uppercase tracking-wider text-emerald-400 font-black mb-1">
                  👏 Acierto de Venta:
                </div>
                <div>{trimmed.replace(/^👏\s*/, '')}</div>
              </div>
            );
          }

          if (trimmed.startsWith('💡') || trimmed.toLowerCase().includes('oportunidad de mejora')) {
            return (
              <div
                key={idx}
                className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-200 font-semibold my-1.5 shadow-sm"
              >
                <div className="text-xs uppercase tracking-wider text-amber-400 font-black mb-1">
                  💡 Consejo de Mejora:
                </div>
                <div>{trimmed.replace(/^💡\s*/, '')}</div>
              </div>
            );
          }

          if (trimmed.startsWith('🔄') || trimmed.toLowerCase().includes('tu turno para')) {
            return (
              <div
                key={idx}
                className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-200 font-semibold my-1.5 shadow-sm"
              >
                <div className="text-xs uppercase tracking-wider text-indigo-300 font-black mb-1">
                  🔄 Nueva Oportunidad / Desafío:
                </div>
                <div>{trimmed.replace(/^🔄\s*/, '')}</div>
              </div>
            );
          }

          // Highlight Tomorrow's Sales Question
          if (
            trimmed.includes('¿Qué vendiste mañana?') ||
            trimmed.includes('¿Qué vendiste hoy?') ||
            trimmed.includes('vender más mañana')
          ) {
            return (
              <div
                key={idx}
                className="p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/40 text-amber-200 font-bold my-2 shadow-md"
              >
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-black uppercase tracking-wider mb-1">
                  <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
                  Meta de Acción:
                </div>
                <div className="text-amber-100">{trimmed}</div>
              </div>
            );
          }

          // Bullet points
          if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
            const cleanBullet = trimmed.replace(/^[-•*]\s*/, '');
            return (
              <div key={idx} className="flex items-start gap-2 text-slate-200 pl-1">
                <span className="text-amber-400 font-bold mt-1 text-xs">◆</span>
                <span dangerouslySetInnerHTML={{ __html: formatBold(cleanBullet) }} />
              </div>
            );
          }

          // Headers
          if (trimmed.startsWith('### ') || trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
            const cleanHeader = trimmed.replace(/^#+\s*/, '');
            return (
              <h4 key={idx} className="text-base sm:text-lg font-black text-amber-300 pt-2 pb-0.5">
                {cleanHeader}
              </h4>
            );
          }

          // Default text
          return (
            <p
              key={idx}
              className="text-slate-100 font-normal"
              dangerouslySetInnerHTML={{ __html: formatBold(trimmed) }}
            />
          );
        })}
      </div>
    );
  };

  const formatBold = (str: string) => {
    return str
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-300 font-bold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="text-slate-300">$1</em>');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-135px)] max-w-3xl mx-auto w-full">
      {/* Active Topic Banner if active or quick tools bar */}
      <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs overflow-x-auto no-scrollbar gap-2">
        <div className="flex items-center gap-2 text-slate-300 font-semibold flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span>Tema: <strong className="text-amber-300">{activeTopic || 'Asesoría Personalizada'}</strong></span>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={onOpenRiskAnalysis}
            className="text-[11px] font-bold text-rose-200 bg-rose-950/70 px-2.5 py-1 rounded-xl border border-rose-500/40 hover:bg-rose-900/60 transition-colors flex items-center gap-1"
          >
            <span>🛡️ Riesgos</span>
          </button>
          <button
            onClick={onOpenRoleplay}
            className="text-[11px] font-bold text-red-300 bg-red-950/60 px-2.5 py-1 rounded-xl border border-red-500/30 hover:bg-red-900/60 transition-colors"
          >
            🎯 Simulador
          </button>
          <button
            onClick={onOpenFinance}
            className="text-[11px] font-bold text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded-xl border border-purple-500/30 hover:bg-purple-900/60 transition-colors"
          >
            📊 Finanzas
          </button>
          <button
            onClick={onOpenHistory}
            className="text-[11px] font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors flex items-center gap-1"
          >
            <span>📁 Evidencias</span>
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                isUser ? 'flex-row-reverse' : 'flex-row'
              } animate-in fade-in duration-200`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md ${
                  isUser
                    ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white'
                    : 'bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-500 text-slate-950 font-black'
                }`}
              >
                {isUser ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Sparkles className="w-5 h-5 text-slate-950" />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`relative max-w-[85%] sm:max-w-[80%] rounded-3xl p-4 sm:p-5 shadow-xl ${
                  isUser
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-tr-sm border border-blue-400/30'
                    : 'bg-slate-900/95 border border-slate-800 text-slate-100 rounded-tl-sm shadow-slate-950/50'
                }`}
              >
                {/* Header info inside assistant bubble */}
                {!isUser && (
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800/80">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-xs bg-gradient-to-r from-amber-400 to-orange-300 bg-clip-text text-transparent">
                        VENTURE UP
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-400 font-bold">
                        Mentor Digital
                      </span>
                    </div>

                    {/* Actions: Speak & Copy */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.content)}
                        className={`p-1.5 rounded-lg text-xs transition-colors ${
                          speakingId === msg.id
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                        title="Escuchar respuesta"
                      >
                        {speakingId === msg.id ? (
                          <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 text-xs transition-colors"
                        title="Copiar texto"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Content */}
                {isUser ? (
                  <p className="text-sm sm:text-base font-medium whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </p>
                ) : (
                  renderFormattedContent(msg.content)
                )}

                {/* Timestamp */}
                <div
                  className={`text-[10px] font-semibold mt-2 pt-1 flex justify-end ${
                    isUser ? 'text-blue-200/80' : 'text-slate-500'
                  }`}
                >
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex items-start gap-3 animate-in fade-in">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Sparkles className="w-5 h-5 animate-spin text-slate-950" />
            </div>
            <div className="rounded-3xl rounded-tl-sm p-4 bg-slate-900 border border-slate-800 text-slate-300 text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="font-semibold text-xs text-amber-300">
                VENTURE UP está preparando su mejor consejo...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Suggestion Chips */}
      <div className="px-4 py-2 overflow-x-auto no-scrollbar flex items-center gap-2 bg-slate-950/80 border-t border-slate-800/80">
        <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex-shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" /> Atajos:
        </span>

        <button
          onClick={() => handleQuickChip('Quiero hacer un análisis de riesgos')}
          className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-950/80 to-amber-950/80 border border-rose-500/50 hover:border-rose-400 text-rose-200 hover:text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5 shadow-sm"
        >
          <span>🛡️ Análisis de Riesgos</span>
        </button>

        <button
          onClick={() => handleQuickChip('🎯 Practiquemos: Hazme de cliente diciendo "está muy caro" y yo te responderé.')}
          className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-slate-200 hover:text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
        >
          <span>🎯 Simular "Está Caro"</span>
        </button>

        <button
          onClick={() => handleQuickChip('📱 ¿Cómo responder por WhatsApp cuando solo me escriben "¿Precio?" sin dejarme en visto?')}
          className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-200 hover:text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
        >
          <span>📱 Responder "¿Precio?"</span>
        </button>

        <button
          onClick={() => handleQuickChip('📊 Enséñame a usar Ganancia = Ventas - Gastos con un ejemplo fácil.')}
          className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 text-slate-200 hover:text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
        >
          <span>📊 Fórmula Ganancias</span>
        </button>

        <button
          onClick={() => handleQuickChip('🚀 Dame un consejo rápido para vender más mañana y pregúntame qué vendí.')}
          className="flex-shrink-0 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-slate-200 hover:text-white text-xs font-bold transition-all active:scale-95 flex items-center gap-1.5"
        >
          <span>🚀 Consejo para Mañana</span>
        </button>
      </div>

      {/* Input Form */}
      <div className="p-3 sm:p-4 bg-slate-900/95 border-t border-slate-800 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escribe tu pregunta o practica tu respuesta aquí..."
            disabled={isLoading}
            className="flex-1 px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-slate-950 font-black shadow-lg shadow-orange-500/25 hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center justify-center flex-shrink-0"
            title="Enviar mensaje"
          >
            <Send className="w-5 h-5 text-slate-950 fill-slate-950" />
          </button>
        </form>
      </div>
    </div>
  );
};
