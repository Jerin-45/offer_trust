import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Bot,
  User,
  X,
  Send,
  Sparkles,
  ShieldCheck,
  Trash2,
  Minimize2,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  ArrowRight,
  Info
} from 'lucide-react';
import {
  INITIAL_GREETING,
  QUICK_SUGGESTIONS,
  getAIResponse
} from '../../services/chatbotKnowledgeBase';

export function OfferTrustAIChatbot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_GREETING]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      // Focus input field when opened
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, messages, isTyping]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    // Append user message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI reasoning and natural typing delay
    setTimeout(() => {
      const response = getAIResponse(query);
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.text,
        actions: response.actions || [],
        followUps: response.followUps || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages(prev => [...prev, aiMsg]);
    }, 650);
  };

  const handleActionClick = (action) => {
    if (action.path) {
      navigate(action.path);
      // Optional: keep window open or minimize on mobile
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
    } else if (action.query) {
      handleSendMessage(action.query);
    }
  };

  const handleClearChat = () => {
    setMessages([INITIAL_GREETING]);
  };

  // Helper to format text with bold, bullet points, and code spans
  const renderFormattedText = (content) => {
    const lines = content.split('\n');

    return lines.map((line, lIdx) => {
      if (!line.trim()) {
        return <div key={lIdx} className="h-2" />;
      }

      // Check if bullet point or numbered item
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('• ');
      const isNumbered = /^\d+\.\s/.test(line.trim());
      const cleanLine = isBullet ? line.trim().replace(/^[-•]\s*/, '') : (isNumbered ? line.trim().replace(/^\d+\.\s*/, '') : line);

      // Simple parser for **bold** and `code`
      const parts = cleanLine.split(/(\*\*.*?\*\*|`.*?`)/g);

      const parsedElements = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={pIdx} className="font-bold text-[#0A1128] dark:text-white">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={pIdx} className="font-mono text-[11px] bg-slate-200 dark:bg-white/10 text-[#2B2BFF] dark:text-[#39FF14] px-1.5 py-0.5 rounded-md font-bold">
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={lIdx} className="flex items-start gap-2 my-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B2BFF] dark:bg-[#39FF14] mt-1.5 flex-shrink-0" />
            <span className="text-xs leading-relaxed flex-1">{parsedElements}</span>
          </div>
        );
      }

      if (isNumbered) {
        const numMatch = line.trim().match(/^(\d+)\.\s/);
        const num = numMatch ? numMatch[1] : '•';
        return (
          <div key={lIdx} className="flex items-start gap-2 my-1">
            <span className="text-[10px] font-mono font-black text-[#2B2BFF] dark:text-[#39FF14] bg-blue-50 dark:bg-white/10 px-1.5 py-0.5 rounded-md flex-shrink-0">
              {num}
            </span>
            <span className="text-xs leading-relaxed flex-1">{parsedElements}</span>
          </div>
        );
      }

      return (
        <p key={lIdx} className="text-xs leading-relaxed my-1">
          {parsedElements}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <div className="relative group">
          {/* Tooltip on hover */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#0A1128] text-white text-xs font-heading font-bold shadow-xl border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none hidden sm:flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#39FF14]" />
            <span>Ask VerifyHire AI</span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open VerifyHire AI Chatbot Assistant"
            className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#2B2BFF] via-[#1A1AFF] to-[#39FF14] text-white p-0.5 shadow-[0_10px_25px_rgba(43,43,255,0.45)] hover:shadow-[0_15px_35px_rgba(57,255,20,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center"
          >
            {/* Inner Surface */}
            <div className="w-full h-full rounded-full bg-[#0A1128] flex items-center justify-center relative overflow-hidden">
              {/* Animated Glowing Ring */}
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-25" />
              
              <div className="relative flex items-center justify-center">
                <Bot className="w-6 h-6 text-[#39FF14] transition-transform group-hover:scale-110" />
                <Sparkles className="w-3.5 h-3.5 text-white absolute -top-1.5 -right-1.5 animate-pulse" />
              </div>
            </div>

            {/* Notification Badge */}
            {hasUnread && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#39FF14] border-2 border-[#0A1128]" />
              </span>
            )}
          </button>
        </div>
      )}

      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="w-[calc(100vw-2rem)] sm:w-[410px] md:w-[430px] h-[580px] max-h-[85vh] rounded-3xl bg-white dark:bg-[#0A1128] border border-slate-200/90 dark:border-white/10 shadow-[0_25px_60px_rgba(10,17,40,0.25)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden backdrop-blur-2xl transition-colors duration-300"
          >
            {/* Header */}
            <header className="px-5 py-3.5 bg-gradient-to-r from-[#1A1AFF] via-[#2B2BFF] to-[#0A1128] text-white flex items-center justify-between border-b border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#39FF14]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-3 relative z-10">
                <div className="relative">
                  <div className="w-9 h-9 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-[#39FF14] shadow-sm">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#39FF14] border-2 border-[#1A1AFF]" />
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-heading font-black tracking-tight text-white">VerifyHire AI</h3>
                    <span className="text-[9px] font-mono font-bold bg-[#39FF14]/20 text-[#39FF14] border border-[#39FF14]/40 px-1.5 py-0.2 rounded-full">
                      ACTIVE
                    </span>
                  </div>
                  <p className="text-[10px] text-blue-100 font-mono">Verification Intelligence Desk</p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-1 relative z-10">
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Clear conversation"
                  aria-label="Clear conversation history"
                  className="p-1.5 rounded-xl hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize chatbot"
                  aria-label="Minimize chatbot window"
                  className="p-1.5 rounded-xl hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chatbot"
                  aria-label="Close chatbot window"
                  className="p-1.5 rounded-xl hover:bg-white/15 text-blue-100 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Quick Suggestions Ribbon */}
            <div className="bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200/80 dark:border-white/10 px-3 py-2 overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 pl-1 shrink-0">
                Suggested:
              </span>
              {QUICK_SUGGESTIONS.map((sugg, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(sugg)}
                  className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-white dark:bg-[#14171E] border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:text-[#2B2BFF] dark:hover:text-[#39FF14] hover:border-[#2B2BFF] dark:hover:border-[#39FF14]/50 transition-all whitespace-nowrap cursor-pointer shadow-2xs hover:scale-102"
                >
                  {sugg}
                </button>
              ))}
            </div>

            {/* Message Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {/* Avatar */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs shadow-xs ${
                        isUser
                          ? 'bg-[#2B2BFF] text-white'
                          : 'bg-gradient-to-tr from-[#1A1AFF] to-[#39FF14] text-[#0A1128]'
                      }`}
                    >
                      {isUser ? <User className="w-3.5 h-3.5 text-white" /> : <Bot className="w-4 h-4 text-[#0A1128] stroke-[2.4]" />}
                    </div>

                    {/* Message Bubble */}
                    <div className={`max-w-[85%] space-y-2 ${isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`rounded-2xl p-3.5 text-xs shadow-xs transition-colors leading-relaxed ${
                          isUser
                            ? 'bg-[#2B2BFF] text-white rounded-tr-none'
                            : 'bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 rounded-tl-none'
                        }`}
                      >
                        {renderFormattedText(msg.text)}

                        {/* Direct Navigation & Action Pills */}
                        {msg.actions && msg.actions.length > 0 && (
                          <div className="pt-3 mt-2 border-t border-slate-200/80 dark:border-white/10 space-y-1.5">
                            <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                              Recommended Actions:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {msg.actions.map((act, actIdx) => (
                                <button
                                  key={actIdx}
                                  type="button"
                                  onClick={() => handleActionClick(act)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-[#14171E] hover:bg-[#2B2BFF] hover:text-white dark:hover:bg-[#39FF14] dark:hover:text-[#0A1128] text-[#2B2BFF] dark:text-[#39FF14] border border-[#2B2BFF]/30 dark:border-[#39FF14]/40 rounded-full text-[11px] font-heading font-bold transition-all shadow-2xs hover:scale-105 active:scale-95 cursor-pointer"
                                >
                                  <span>{act.label}</span>
                                  {act.path ? <ArrowRight className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Timestamp */}
                      <span className={`text-[10px] font-mono text-slate-400 block px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Typing Animation Indicator */}
              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#1A1AFF] to-[#39FF14] text-[#0A1128] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#0A1128]" />
                  </div>
                  <div className="bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 rounded-2xl rounded-tl-none p-3 shadow-xs flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-medium">VerifyHire AI is analyzing</span>
                    <span className="flex items-center gap-1 pl-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2B2BFF] dark:bg-[#39FF14] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2B2BFF] dark:bg-[#39FF14] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2B2BFF] dark:bg-[#39FF14] animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <footer className="p-3 bg-slate-50 dark:bg-white/[0.02] border-t border-slate-200/90 dark:border-white/10">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask anything about offer verification or scams..."
                    className="w-full text-xs pl-3.5 pr-3 py-2.5 rounded-full bg-white dark:bg-[#070B19] border border-slate-200 dark:border-white/15 text-[#0A1128] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2B2BFF] dark:focus:border-[#39FF14] transition-colors shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#2B2BFF] hover:bg-[#1A1AFF] dark:bg-[#39FF14] dark:hover:bg-[#32E612] text-white dark:text-[#0A1128] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer flex-shrink-0"
                >
                  <Send className="w-4 h-4 stroke-[2.2]" />
                </button>
              </form>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1.5 px-2">
                <span>Press Enter to send</span>
                <span className="flex items-center gap-1 text-[#2B2BFF] dark:text-[#39FF14]">
                  <ShieldCheck className="w-3 h-3" />
                  SHA-256 Forensics
                </span>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
