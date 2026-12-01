import React, { useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Send, Sparkles, User, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  queuedQuestion: string | null;
  onClearQueuedQuestion: () => void;
}

const STARTER_PROMPTS = [
  'How does Chronicle verify snapshot integrity with SHA-256?',
  'Explain Ujjwal’s UDBHAV agentic RAG retrieval architecture.',
  'How does the Arduino UNO + ESP32 rover serial telemetry work?',
  'Why is Ujjwal a strong fit for Full-Stack & AI Engineer roles?',
];

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onOpen,
  onClose,
  queuedQuestion,
  onClearQueuedQuestion,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hello! I am Ujjwal Tyagi’s portfolio AI assistant, configured with his resume, B.Tech CSE (AI) coursework, and technical architecture specs for Chronicle, UDBHAV RAG, DEVSCOUT, and his ESP32/Arduino hardware builds. Ask me anything about his engineering experience.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const currentHistory = messages
      .filter((m) => !m.isError && m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: currentHistory,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || data.error) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply || 'No response received.',
        },
      ]);
    } catch (err: unknown) {
      const errMessage = err instanceof Error ? err.message : 'Unable to reach AI service.';
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'model',
          text: errMessage,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && queuedQuestion) {
      const q = queuedQuestion;
      onClearQueuedQuestion();
      sendQuestion(q);
    }
  }, [isOpen, queuedQuestion]);

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: 'Conversation reset. Ask me about Ujjwal’s projects (Chronicle, UDBHAV RAG, DEVSCOUT, ESP32/Arduino rover), technical stack, or availability.',
      },
    ]);
  };

  return (
    <>
      {/* Floating "Ask AI about Ujjwal" Trigger Button */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-40">
          <button
            type="button"
            onClick={onOpen}
            aria-label="Open AI assistant drawer to ask questions about Ujjwal Tyagi"
            className="inline-flex items-center gap-2.5 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 active:bg-blue-700 rounded-xl shadow-xl border border-blue-400/30 transition-transform duration-150 hover:scale-[1.02] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI about Ujjwal</span>
          </button>
        </div>
      )}

      {/* Slide-Over Glassmorphic Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ask AI about Ujjwal Tyagi"
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
          onClick={onClose}
        >
          <div
            className="w-full max-w-lg bg-zinc-950 border-l border-zinc-800 h-full flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-4 bg-zinc-950/90">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <h2 className="font-display text-base font-bold text-white">
                    Ask AI about Ujjwal Tyagi
                  </h2>
                </div>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">
                  Powered by Gemini API · Grounded on Resume &amp; Architecture Specs
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI assistant drawer"
                  className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Transcript */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      msg.role === 'user'
                        ? 'bg-blue-600/20 border-blue-500/40 text-blue-300'
                        : msg.isError
                          ? 'bg-red-950/60 border-red-800 text-red-300'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : msg.isError
                          ? 'bg-red-950/50 border border-red-800/80 text-red-200'
                          : 'bg-zinc-900/90 border border-zinc-800/90 text-zinc-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-400 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-xs font-mono text-zinc-400">
                    Synthesizing answer from Ujjwal’s project specifications...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Recruiter Quick-Prompts & Input Form */}
            <div className="p-4 sm:p-5 border-t border-zinc-800 bg-zinc-950 space-y-3">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono text-zinc-400">
                  Suggested technical prompts:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isLoading}
                      onClick={() => sendQuestion(prompt)}
                      className="text-left text-xs text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg px-2.5 py-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendQuestion(input);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Chronicle, UDBHAV RAG, ESP32 rover, or skills..."
                  disabled={isLoading}
                  className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send question"
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white rounded-xl text-sm font-semibold transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
