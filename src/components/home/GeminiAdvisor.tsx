import ReactMarkdown from 'react-markdown';
import { useState, useRef, useEffect } from 'react';
import { askGeminiAdvisor } from '@/api/endpoints/home';
import { Button } from '@/components/ui/Button';
import { Loader2, Send, X, RefreshCw, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function GeminiAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lastUserMessage, setLastUserMessage] = useState<string>('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, error]);

  const executeRequest = async (messageContent: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await askGeminiAdvisor(messageContent);

      if (response.success && response.answer) {
        setMessages((prev) => [...prev, { role: 'assistant', content: response.answer! }]);
      } else {
        setError(response.error || 'Não foi possível obter uma resposta no momento.');
      }
    } catch (err) {
      setError('Erro de conexão com o consultor financeiro.');
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userMessage = prompt.trim();
    setPrompt('');
    setLastUserMessage(userMessage);
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);

    await executeRequest(userMessage);
  };

  const handleRetry = async () => {
    if (!lastUserMessage || loading) return;

    setError(null);

    await executeRequest(lastUserMessage);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-sky-500 dark:text-sky-400"
        title="Consultor"
        aria-label="Abrir consultor"
      >
        <Sparkles className="h-[18px] w-[18px]" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 bg-black/40">
          <div
            className="flex h-[80vh] max-h-[600px] w-full max-w-lg flex-col overflow-hidden border border-border bg-card"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Consultor
                </h3>
                <p className="text-xs text-muted-foreground">Perguntas sobre o mês</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 dark:text-gray-400 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar relative">
              {messages.length === 0 && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-sm text-foreground">Pergunte sobre o que ainda cabe neste mês.</p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground">A resposta usa os lançamentos da planilha quando ela está conectada.</p>
                </div>
              )}

              {messages.map((msg, idx) => {
                const isLastMessage = idx === messages.length - 1;
                const isUserMsg = msg.role === 'user';
                const showRetryButton = error && isLastMessage && isUserMsg && !loading;

                return (
                  <div
                    key={idx}
                    className={`flex flex-col ${isUserMsg ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`flex items-center gap-2 max-w-[85%] ${isUserMsg ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div
                        className={`p-3 text-sm leading-relaxed ${isUserMsg
                          ? 'bg-foreground text-background'
                          : 'border border-border bg-background text-foreground'
                          }`}
                      >
                        {isUserMsg ? (
                          <span className="whitespace-pre-line">{msg.content}</span>
                        ) : (
                          <div
                            className="prose prose-sm dark:prose-invert max-w-none 
                            prose-p:leading-relaxed prose-pre:bg-gray-100 dark:prose-pre:bg-gray-950
                            prose-ul:list-disc prose-ol:list-decimal"
                          >
                            <ReactMarkdown>
                              {msg.content}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>

                      {showRetryButton && (
                        <button
                          onClick={handleRetry}
                          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-xl transition-all shadow-sm group animate-fade-in"
                          title="Tentar reenviar mensagem"
                          aria-label="Reenviar mensagem"
                        >
                          <RefreshCw className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 duration-500" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800/60 p-3 rounded-xl rounded-bl-none flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 shadow-sm">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Consultando...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-2.5 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30 rounded-xl text-xs text-red-600 dark:text-red-400 text-center animate-fade-in">
                  {error}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleAsk} className="p-3 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ex.: uma compra de R$ 800 cabe neste mês?"
                disabled={loading}
                className="flex-1 min-w-0 bg-gray-50 dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-60"
              />
              <Button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="px-3.5 shrink-0 rounded-xl"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}