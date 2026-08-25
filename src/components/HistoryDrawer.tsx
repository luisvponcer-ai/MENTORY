import React, { useState } from 'react';
import { X, History, Plus, MessageSquare, Trash2, Download, Copy, Check, Search, Sparkles, ShieldAlert, Target, Calculator, Calendar, FileText } from 'lucide-react';
import { ChatSession } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  activeSessionId: string;
  onSelectSession: (sessionId: string) => void;
  onNewSession: () => void;
  onDeleteSession: (sessionId: string) => void;
  onClearAllSessions: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onClearAllSessions,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredSessions = sessions.filter((s) => {
    const term = searchTerm.toLowerCase();
    const titleMatch = s.title.toLowerCase().includes(term);
    const topicMatch = s.topic?.toLowerCase().includes(term);
    const contentMatch = s.messages.some((m) => m.content.toLowerCase().includes(term));
    return titleMatch || topicMatch || contentMatch;
  });

  const handleExportTxt = (session: ChatSession) => {
    const formattedDate = new Date(session.createdAt).toLocaleString('es-ES');
    let text = `========================================\n`;
    text += `VENTURE UP - REPORTE DE EVIDENCIA DE APRENDIZAJE\n`;
    text += `========================================\n`;
    text += `Título: ${session.title}\n`;
    text += `Fecha: ${formattedDate}\n`;
    text += `Tema: ${session.topic || 'General'}\n`;
    text += `Total de interacciones: ${session.messages.length}\n`;
    text += `========================================\n\n`;

    session.messages.forEach((msg, idx) => {
      const speaker = msg.role === 'user' ? '👤 Emprendedor' : '🤖 VENTURE UP (Mentor Digital)';
      const time = new Date(msg.timestamp).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      text += `[${time}] ${speaker}:\n${msg.content}\n\n----------------------------------------\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VentureUp-Evidencia-${session.title.replace(/\s+/g, '_').slice(0, 25)}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyEvidence = (session: ChatSession) => {
    let text = `VENTURE UP - Evidencia: ${session.title}\n\n`;
    session.messages.forEach((msg) => {
      const speaker = msg.role === 'user' ? 'Emprendedor' : 'VENTURE UP';
      text += `${speaker}: ${msg.content}\n\n`;
    });

    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(session.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const getCategoryBadge = (session: ChatSession) => {
    const titleLower = session.title.toLowerCase();
    const topicLower = (session.topic || '').toLowerCase();

    if (titleLower.includes('riesgo') || topicLower.includes('riesgo')) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
          <ShieldAlert className="w-2.5 h-2.5" />
          Riesgos
        </span>
      );
    }
    if (titleLower.includes('simulación') || topicLower.includes('simulación') || session.messages.some(m => m.isRoleplay)) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
          <Target className="w-2.5 h-2.5" />
          Roleplay
        </span>
      );
    }
    if (titleLower.includes('finanza') || topicLower.includes('finanza')) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
          <Calculator className="w-2.5 h-2.5" />
          Finanzas
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
        <MessageSquare className="w-2.5 h-2.5" />
        Consulta
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full flex flex-col shadow-2xl text-slate-100 animate-slideLeft">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white flex items-center gap-2">
                Historial de Evidencias
              </h2>
              <p className="text-xs text-slate-400">
                {sessions.length} {sessions.length === 1 ? 'sesión guardada' : 'sesiones guardadas'} en memoria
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

        {/* Action Bar */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/60 space-y-3">
          <button
            onClick={() => {
              onNewSession();
              onClose();
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/10 active:scale-95"
          >
            <Plus className="w-4 h-4 text-slate-950 stroke-[3]" />
            <span>Iniciar Nueva Conversación / Evidencia</span>
          </button>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar en preguntas, análisis o simulaciones..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredSessions.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-300">
                {searchTerm ? 'No se encontraron evidencias coincidentes' : 'Aún no tienes evidencias guardadas'}
              </p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Todas tus preguntas, simulaciones de venta y análisis de riesgos se guardarán aquí automáticamente para que no se borren nunca.
              </p>
            </div>
          ) : (
            filteredSessions.map((session) => {
              const isActive = session.id === activeSessionId;
              const dateStr = new Date(session.createdAt).toLocaleDateString('es-ES', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={session.id}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-amber-500/10 border-amber-500/40 shadow-sm'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-950'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        onSelectSession(session.id);
                        onClose();
                      }}
                    >
                      <h4 className="text-xs font-bold text-slate-200 line-clamp-1 hover:text-amber-400 transition-colors">
                        {session.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-500" />
                          {dateStr}
                        </span>
                        <span>•</span>
                        <span>{session.messages.length} msgs</span>
                      </div>
                    </div>

                    <div>{getCategoryBadge(session)}</div>
                  </div>

                  {/* Snippet */}
                  {session.messages.length > 0 && (
                    <p
                      className="text-[11px] text-slate-400 line-clamp-2 mt-1.5 cursor-pointer hover:text-slate-300"
                      onClick={() => {
                        onSelectSession(session.id);
                        onClose();
                      }}
                    >
                      {session.messages[session.messages.length - 1].content.slice(0, 120)}...
                    </p>
                  )}

                  {/* Actions Row */}
                  <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                    <button
                      onClick={() => {
                        onSelectSession(session.id);
                        onClose();
                      }}
                      className="text-[11px] font-bold text-amber-400 hover:text-amber-300"
                    >
                      {isActive ? '• Sesión Activa' : 'Abrir Conversación →'}
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleCopyEvidence(session)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-slate-800 transition-colors"
                        title="Copiar evidencia al portapapeles"
                      >
                        {copiedId === session.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() => handleExportTxt(session)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-300 hover:bg-slate-800 transition-colors"
                        title="Descargar reporte en .txt"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>

                      {sessions.length > 1 && (
                        <button
                          onClick={() => onDeleteSession(session.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                          title="Eliminar esta sesión"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {sessions.length > 1 && (
          <div className="p-3 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              Guardado persistente activo (localStorage)
            </span>
            <button
              onClick={onClearAllSessions}
              className="text-[11px] font-bold text-rose-400 hover:text-rose-300 hover:underline"
            >
              Borrar todo el historial
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
