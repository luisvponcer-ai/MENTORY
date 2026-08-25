import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { OptionCards } from './components/OptionCards';
import { ChatInterface } from './components/ChatInterface';
import { FinanceCalculatorModal } from './components/FinanceCalculatorModal';
import { RoleplayModal } from './components/RoleplayModal';
import { QuizModal } from './components/QuizModal';
import { SalesPlaybookModal } from './components/SalesPlaybookModal';
import { RiskAnalysisModal } from './components/RiskAnalysisModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ChatMessage, TopicOption, RoleplayScenario, ChatSession, RiskAnalysisData } from './types';
import { Sparkles, MessageSquare, ArrowLeft, RotateCcw, Plus, History } from 'lucide-react';

export default function App() {
  // Load sessions from localStorage
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const savedSessions = localStorage.getItem('venture_up_sessions_v2');
      if (savedSessions) {
        const parsed = JSON.parse(savedSessions);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }

      // Fallback to legacy chat if exists
      const legacyChat = localStorage.getItem('venture_up_chat');
      if (legacyChat) {
        const parsedLegacy = JSON.parse(legacyChat);
        if (Array.isArray(parsedLegacy) && parsedLegacy.length > 0) {
          const firstSession: ChatSession = {
            id: `session-${Date.now()}`,
            title: 'Conversación Inicial',
            createdAt: parsedLegacy[0]?.timestamp || Date.now(),
            updatedAt: Date.now(),
            messages: parsedLegacy,
            category: 'general',
          };
          return [firstSession];
        }
      }
    } catch (e) {
      console.error('Error loading saved sessions:', e);
    }

    const defaultInitialSession: ChatSession = {
      id: `session-${Date.now()}`,
      title: 'Nueva Consulta',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
      category: 'general',
    };
    return [defaultInitialSession];
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    try {
      const savedActiveId = localStorage.getItem('venture_up_active_session_id');
      if (savedActiveId) return savedActiveId;
    } catch (e) {
      console.error(e);
    }
    return '';
  });

  // Keep active session valid
  const currentSession =
    sessions.find((s) => s.id === activeSessionId) || sessions[0] || {
      id: `session-${Date.now()}`,
      title: 'Nueva Consulta',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
      category: 'general' as const,
    };

  const messages = currentSession.messages;

  const [currentView, setCurrentView] = useState<'home' | 'chat'>('home');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string | null>(currentSession.topic || null);
  const [currentMode, setCurrentMode] = useState<'normal' | 'roleplay' | 'finance' | 'risk_analysis'>('normal');
  const [audioEnabled, setAudioEnabled] = useState(false);

  // Modals state
  const [isFinanceOpen, setIsFinanceOpen] = useState(false);
  const [isRoleplayOpen, setIsRoleplayOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isPlaybookOpen, setIsPlaybookOpen] = useState(false);
  const [isRiskAnalysisOpen, setIsRiskAnalysisOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Save all sessions and active ID to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem('venture_up_sessions_v2', JSON.stringify(sessions));
      if (currentSession.id) {
        localStorage.setItem('venture_up_active_session_id', currentSession.id);
        localStorage.setItem('venture_up_chat', JSON.stringify(currentSession.messages));
      }
    } catch (e) {
      console.error('Error saving sessions to localStorage:', e);
    }
  }, [sessions, currentSession]);

  // Set default activeSessionId if missing
  useEffect(() => {
    if (!activeSessionId && sessions.length > 0) {
      setActiveSessionId(sessions[0].id);
    }
  }, [sessions, activeSessionId]);

  // Switch to chat view if current session has messages
  useEffect(() => {
    if (currentSession.messages.length > 0) {
      setCurrentView('chat');
    }
  }, [currentSession.id]);

  // Update messages inside active session
  const updateActiveSessionMessages = (newMessages: ChatMessage[], newTopic?: string | null) => {
    setSessions((prevSessions) =>
      prevSessions.map((s) => {
        if (s.id === currentSession.id) {
          // Auto generate session title from first user query if still generic
          let title = s.title;
          if (s.title === 'Nueva Consulta' || s.title === 'Conversación Inicial') {
            const firstUserMsg = newMessages.find((m) => m.role === 'user');
            if (firstUserMsg) {
              title = firstUserMsg.content.slice(0, 35).replace(/\n/g, ' ') + (firstUserMsg.content.length > 35 ? '...' : '');
            }
          }
          return {
            ...s,
            title,
            messages: newMessages,
            topic: newTopic !== undefined ? (newTopic || undefined) : s.topic,
            updatedAt: Date.now(),
          };
        }
        return s;
      })
    );
  };

  // Start a fresh new session
  const handleNewSession = () => {
    const newSession: ChatSession = {
      id: `session-${Date.now()}`,
      title: 'Nueva Consulta',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
      category: 'general',
    };

    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setActiveTopic(null);
    setCurrentMode('normal');
    setCurrentView('home');
  };

  // Select a past session
  const handleSelectSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
    const target = sessions.find((s) => s.id === sessionId);
    if (target) {
      setActiveTopic(target.topic || null);
      if (target.messages.length > 0) {
        setCurrentView('chat');
      } else {
        setCurrentView('home');
      }
    }
  };

  // Delete a specific session
  const handleDeleteSession = (sessionId: string) => {
    const remaining = sessions.filter((s) => s.id !== sessionId);
    if (remaining.length === 0) {
      const fresh: ChatSession = {
        id: `session-${Date.now()}`,
        title: 'Nueva Consulta',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: [],
        category: 'general',
      };
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
      setCurrentView('home');
    } else {
      setSessions(remaining);
      if (activeSessionId === sessionId) {
        setActiveSessionId(remaining[0].id);
      }
    }
  };

  // Clear all history
  const handleClearAllSessions = () => {
    if (window.confirm('¿Seguro que deseas reiniciar y borrar todas las evidencias guardadas?')) {
      const fresh: ChatSession = {
        id: `session-${Date.now()}`,
        title: 'Nueva Consulta',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        messages: [],
        category: 'general',
      };
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
      setActiveTopic(null);
      setCurrentMode('normal');
      setCurrentView('home');
      localStorage.removeItem('venture_up_sessions_v2');
      localStorage.removeItem('venture_up_chat');
    }
  };

  // Handle sending a message to server Gemini endpoint
  const handleSendMessage = async (
    text: string,
    modeOverride?: 'normal' | 'roleplay' | 'finance' | 'risk_analysis'
  ) => {
    // Detect risk analysis intent from message text
    let effectiveMode = modeOverride || currentMode;
    const lowerText = text.toLowerCase();
    if (
      lowerText.includes('análisis de riesgos') ||
      lowerText.includes('analisis de riesgos') ||
      lowerText.includes('quiero hacer un análisis de riesgos')
    ) {
      effectiveMode = 'risk_analysis';
      if (!activeTopic) setActiveTopic('Análisis de Riesgos');
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
      topic: activeTopic || undefined,
      isRoleplay: effectiveMode === 'roleplay',
      isRiskAnalysis: effectiveMode === 'risk_analysis',
    };

    const updatedMessages = [...messages, userMsg];
    updateActiveSessionMessages(updatedMessages, activeTopic);
    setCurrentView('chat');
    setIsLoading(true);

    try {
      let response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          topic: activeTopic,
          mode: effectiveMode,
        }),
      });

      // If initial fetch failed, wait 1.2 seconds and retry once
      if (!response.ok) {
        console.warn('First fetch attempt returned non-OK status, retrying...');
        await new Promise((r) => setTimeout(r, 1200));
        response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            topic: activeTopic,
            mode: effectiveMode,
          }),
        });
      }

      if (!response.ok) {
        throw new Error('Error al consultar a VENTURE UP');
      }

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `mentor-${Date.now()}`,
        role: 'assistant',
        content: data.text || '¡Hola! Aquí estoy para guiarte paso a paso en tus ventas, finanzas y análisis de riesgos.',
        timestamp: Date.now(),
        topic: activeTopic || undefined,
        isRoleplay: effectiveMode === 'roleplay',
        isRiskAnalysis: effectiveMode === 'risk_analysis',
      };

      const finalMessages = [...updatedMessages, assistantMsg];
      updateActiveSessionMessages(finalMessages, activeTopic);
    } catch (err: any) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: `mentor-err-${Date.now()}`,
        role: 'assistant',
        content:
          '¡Hola! Tuve un pequeño inconveniente temporal de conexión. Recuerda nuestra regla de oro: **Ganancia = Ventas - Gastos** y evalúa siempre los riesgos (🔴), factores clave (🟡) y fortalezas (🟢) de tu negocio. ¿Intentamos enviarlo nuevamente?',
        timestamp: Date.now(),
      };
      const finalMessages = [...updatedMessages, fallbackMsg];
      updateActiveSessionMessages(finalMessages, activeTopic);
    } finally {
      setIsLoading(false);
    }
  };

  // Option select handler for the 8 main options
  const handleSelectOption = (opt: TopicOption) => {
    setActiveTopic(opt.title);

    if (opt.id === 'risk_analysis') {
      setIsRiskAnalysisOpen(true);
      return;
    }

    if (opt.id === 'roleplay') {
      setIsRoleplayOpen(true);
      return;
    }

    if (opt.id === 'finance') {
      setIsFinanceOpen(true);
      return;
    }

    if (opt.id === 'quiz') {
      setIsQuizOpen(true);
      return;
    }

    // Otherwise send starter prompt into chat
    setCurrentMode('normal');
    handleSendMessage(opt.starterPrompt);
  };

  // Roleplay Scenario start
  const handleSelectScenario = (scenario: RoleplayScenario) => {
    setActiveTopic(`Simulación: ${scenario.title}`);
    setCurrentMode('roleplay');

    const starterRoleplayPrompt = `¡Hola VENTURE UP! Quiero practicar este escenario de venta:
- Título del reto: ${scenario.title}
- Contexto del producto: ${scenario.productContext}
- Tu personaje (Cliente): ${scenario.customerPersona}
- Habilidad a entrenar: ${scenario.targetSkill}

Inicia tú la simulación diciendo la frase del cliente: "${scenario.initialCustomerPhrase}". Yo seré el vendedor y te responderé.`;

    handleSendMessage(starterRoleplayPrompt, 'roleplay');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Header */}
      <Header
        onOpenRoleplay={() => setIsRoleplayOpen(true)}
        onOpenFinance={() => setIsFinanceOpen(true)}
        onOpenRiskAnalysis={() => setIsRiskAnalysisOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenPlaybook={() => setIsPlaybookOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onResetChat={handleNewSession}
        audioEnabled={audioEnabled}
        onToggleAudio={() => setAudioEnabled((prev) => !prev)}
        hasActiveMessages={messages.length > 0}
        onBackToHome={() => setCurrentView('home')}
        savedEvidenceCount={sessions.length}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 flex flex-col justify-start">
        {currentView === 'home' && messages.length === 0 ? (
          <OptionCards
            onSelectOption={handleSelectOption}
            onDirectRoleplay={() => setIsRoleplayOpen(true)}
            onDirectFinance={() => setIsFinanceOpen(true)}
            onDirectRiskAnalysis={() => setIsRiskAnalysisOpen(true)}
          />
        ) : (
          <div className="flex-1 flex flex-col">
            {/* Back to options toggle if on chat */}
            <div className="max-w-3xl mx-auto w-full px-4 pt-2 flex items-center justify-between">
              <button
                onClick={() => setCurrentView(currentView === 'home' ? 'chat' : 'home')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-amber-300 transition-colors py-1"
              >
                {currentView === 'chat' ? (
                  <>
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Ver Opciones Principales</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                    <span>Volver a la Conversación ({messages.length})</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsHistoryOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-amber-300 transition-colors"
                >
                  <History className="w-3.5 h-3.5 text-amber-400" />
                  <span>Evidencias Guardadas ({sessions.length})</span>
                </button>

                {currentView === 'home' && (
                  <button
                    onClick={() => setCurrentView('chat')}
                    className="text-xs font-bold text-amber-400 hover:underline"
                  >
                    Abrir Chat →
                  </button>
                )}
              </div>
            </div>

            {currentView === 'home' ? (
              <OptionCards
                onSelectOption={handleSelectOption}
                onDirectRoleplay={() => setIsRoleplayOpen(true)}
                onDirectFinance={() => setIsFinanceOpen(true)}
                onDirectRiskAnalysis={() => setIsRiskAnalysisOpen(true)}
              />
            ) : (
              <ChatInterface
                messages={messages}
                isLoading={isLoading}
                onSendMessage={handleSendMessage}
                activeTopic={activeTopic}
                onOpenRoleplay={() => setIsRoleplayOpen(true)}
                onOpenFinance={() => setIsFinanceOpen(true)}
                onOpenRiskAnalysis={() => setIsRiskAnalysisOpen(true)}
                onOpenHistory={() => setIsHistoryOpen(true)}
                audioEnabled={audioEnabled}
              />
            )}
          </div>
        )}
      </main>

      {/* Interactive Modals */}
      <RiskAnalysisModal
        isOpen={isRiskAnalysisOpen}
        onClose={() => setIsRiskAnalysisOpen(false)}
        onSendToMentor={(prompt, riskData) => {
          setActiveTopic('Análisis de Riesgos de Emprendimiento');
          setCurrentMode('risk_analysis');
          handleSendMessage(prompt, 'risk_analysis');
        }}
      />

      <FinanceCalculatorModal
        isOpen={isFinanceOpen}
        onClose={() => setIsFinanceOpen(false)}
        onSendToMentor={(prompt, financialData) => {
          setActiveTopic('Finanzas: Ganancia = Ventas - Gastos');
          setCurrentMode('finance');
          handleSendMessage(prompt, 'finance');
        }}
      />

      <RoleplayModal
        isOpen={isRoleplayOpen}
        onClose={() => setIsRoleplayOpen(false)}
        onSelectScenario={handleSelectScenario}
      />

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAskMentorAboutTopic={(prompt) => {
          setActiveTopic('Validación de Conocimientos');
          handleSendMessage(prompt);
        }}
      />

      <SalesPlaybookModal
        isOpen={isPlaybookOpen}
        onClose={() => setIsPlaybookOpen(false)}
        onSendScriptToChat={(scriptPrompt) => {
          setActiveTopic('Guion y Objeción de Venta');
          handleSendMessage(scriptPrompt);
        }}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        sessions={sessions}
        activeSessionId={currentSession.id}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onDeleteSession={handleDeleteSession}
        onClearAllSessions={handleClearAllSessions}
      />
    </div>
  );
}
