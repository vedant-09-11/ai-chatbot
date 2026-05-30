import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, Sparkles, Send, Trash2, ChevronLeft, ChevronRight, 
  Compass, HelpCircle, History, Orbit, LogOut, Check, Copy, RefreshCw, AlertCircle
} from "lucide-react";
import { Message } from "./types";

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
}

const DEFAULT_STARTERS = [
  { text: "Who was Aryabhata?", category: "Biography" },
  { text: "How did he calculate Pi?", category: "Mathematics" },
  { text: "Explain his Earth rotation theory.", category: "Astronomy" },
  { text: "What did he write in Aryabhatiya?", category: "Literature" }
];

export default function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>("");
  const [inputMsg, setInputMsg] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [apiOffline, setApiOffline] = useState<boolean>(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load chat sessions from local storage
  useEffect(() => {
    const saved = localStorage.getItem("arya_ai_sessions_v1");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ChatSession[];
        if (parsed.length > 0) {
          setSessions(parsed);
          setCurrentSessionId(parsed[0].id);
        } else {
          createNewSession();
        }
      } catch (e) {
        console.error("Failed to parse sessions:", e);
        createNewSession();
      }
    } else {
      createNewSession();
    }
  }, []);

  // Save sessions to localStorage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem("arya_ai_sessions_v1", JSON.stringify(sessions));
    }
  }, [sessions]);

  // Adjust sidebar toggle based on window size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto scroll to chat bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sessions, currentSessionId, isTyping]);

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const currentMessages = currentSession ? currentSession.messages : [];

  const createNewSession = (initialMsg?: Message) => {
    const newId = `session-${Date.now()}`;
    const newSession: ChatSession = {
      id: newId,
      title: initialMsg ? (initialMsg.text.length > 25 ? initialMsg.text.substring(0, 25) + "..." : initialMsg.text) : "New Chat about Aryabhata",
      messages: [
        {
          id: `welcome-${Date.now()}`,
          sender: "bot",
          text: "Namaste! I am Aryabhata, a mathematician and astronomer from ancient India. Throughout my life, I devoted myself to understanding numbers, celestial motions, eclipses, and the workings of the universe. I would be delighted to share my knowledge and discoveries with you. What would you like to explore today?",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        },
        ...(initialMsg ? [initialMsg] : [])
      ],
      createdAt: new Date().toLocaleString()
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newId);
    return newSession;
  };

  const startNewChat = () => {
    // If the latest session is empty (only has welcome message), reuse it
    const active = sessions.find(s => s.id === currentSessionId);
    if (active && active.messages.length <= 1) {
      return;
    }
    createNewSession();
  };

  const deleteSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = sessions.filter(s => s.id !== sessionId);
    if (filtered.length === 0) {
      // Must keep at least one session
      const freshId = `session-${Date.now()}`;
      const freshSession: ChatSession = {
        id: freshId,
        title: "New Chat about Aryabhata",
        messages: [
          {
            id: `welcome-${Date.now()}`,
            sender: "bot",
            text: "Namaste! I am Aryabhata, a mathematician and astronomer from ancient India. Throughout my life, I devoted myself to understanding numbers, celestial motions, eclipses, and the workings of the universe. I would be delighted to share my knowledge and discoveries with you. What would you like to explore today?",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          }
        ],
        createdAt: new Date().toLocaleString()
      };
      setSessions([freshSession]);
      setCurrentSessionId(freshId);
    } else {
      setSessions(filtered);
      if (currentSessionId === sessionId) {
        setCurrentSessionId(filtered[0].id);
      }
    }
  };

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || inputMsg;
    if (!textToSend.trim()) return;

    // Reset input box if sending from input
    if (!customMessage) {
      setInputMsg("");
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    let activeSession = sessions.find(s => s.id === currentSessionId);
    let updatedSessions = [...sessions];

    if (!activeSession) {
      activeSession = createNewSession(userMessage);
      return;
    }

    // Append user message to the session messages
    const updatedMessages = [...activeSession.messages, userMessage];
    
    // Update session title if it was default
    let sessionTitle = activeSession.title;
    if (activeSession.title === "New Chat about Aryabhata" || activeSession.title.startsWith("New Chat")) {
      sessionTitle = textToSend.length > 28 ? textToSend.substring(0, 28) + "..." : textToSend;
    }

    updatedSessions = sessions.map(s => {
      if (s.id === currentSessionId) {
        return {
          ...s,
          title: sessionTitle,
          messages: updatedMessages
        };
      }
      return s;
    });

    setSessions(updatedSessions);
    setIsTyping(true);

    try {
      // Map React messages history array to what Express expect format
      const formattedHistory = updatedMessages.map(msg => ({
        role: msg.sender === "user" ? "user" : "model",
        text: msg.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: formattedHistory.slice(0, -1) // Current user msg sent as first-level param
        })
      });

      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`);
      }

      const data = await res.json();
      setApiOffline(false);

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.text || "I was unable to retrieve a response from the central intelligence. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setSessions(prevSessions => prevSessions.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, botMessage]
          };
        }
        return s;
      }));
    } catch (err) {
      console.error("Failed to connect to backend api:", err);
      setApiOffline(true);

      const errorMessage: Message = {
        id: `err-${Date.now()}`,
        sender: "bot",
        text: "I am having difficulty connecting with my central language processor. However, I can still share that I computed the approximate value of Pi as 3.1416, authored the 'Aryabhatiya' in 499 CE, and was a profound pioneer of cosmic trigonometry and Earth rotation theories. What specific aspect of my astronomy or mathematics can I explain for you in local offline mode?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setSessions(prevSessions => prevSessions.map(s => {
        if (s.id === currentSessionId) {
          return {
            ...s,
            messages: [...s.messages, errorMessage]
          };
        }
        return s;
      }));
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  const handleStarterSelect = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const parseFormattedText = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");

    return (
      <div className="space-y-3.5 text-sm md:text-[14.5px] leading-relaxed text-[#E5E5E5]">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          
          // List Items
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            const rawContent = trimmed.substring(2);
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1">
                <li className="text-[#E5E5E5]">{renderInlineBold(rawContent)}</li>
              </ul>
            );
          }

          // Subheadings (###)
          if (trimmed.startsWith("### ")) {
            return (
              <h4 key={idx} className="text-[#D4AF37] font-semibold text-base mt-4 mb-2 tracking-wide font-sans">
                {renderInlineBold(trimmed.substring(4))}
              </h4>
            );
          }
          if (trimmed.startsWith("## ")) {
            return (
              <h3 key={idx} className="text-[#FAC031] font-bold text-lg mt-5 mb-2 tracking-wide font-sans">
                {renderInlineBold(trimmed.substring(3))}
              </h3>
            );
          }

          // Empty lines
          if (trimmed === "") {
            return <div key={idx} className="h-2" />;
          }

          // Monospace block or code
          if (trimmed.startsWith("`") && trimmed.endsWith("`")) {
            return (
              <pre key={idx} className="bg-[#181818] border border-white/5 rounded p-3 text-xs text-[#FAC031] font-mono overflow-x-auto my-2 select-all leading-normal">
                {trimmed.replace(/`/g, "")}
              </pre>
            );
          }

          return <p key={idx} className="leading-relaxed">{renderInlineBold(line)}</p>;
        })}
      </div>
    );
  };

  const renderInlineBold = (content: string) => {
    // Supports matching **bold** references
    const parts = content.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-[#FAC031] font-bold font-sans">
            {part.substring(2, part.length - 2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="flex h-screen w-full bg-[#0F0F0F] text-white font-sans overflow-hidden">
      
      {/* 1. COLLAPSIBLE CHAT HISTORY SIDEBAR */}
      <aside 
        className={`flex flex-col bg-[#111111] border-r border-white/5 h-full shrink-0 transition-all duration-300 relative z-30 ${
          sidebarOpen ? "w-[260px]" : "w-0 overflow-hidden border-r-0"
        }`}
      >
        {/* Sidebar Header: New Chat Button */}
        <div className="p-3.5">
          <button 
            onClick={startNewChat}
            className="w-full flex items-center justify-between bg-[#181818] border border-white/5 hover:border-[#FAC031]/50 text-white hover:text-[#FAC031] px-4 py-2.5 rounded-lg text-xs font-medium font-sans tracking-wide transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FAC031]" />
              <span>New Chat</span>
            </div>
            <span className="text-[10px] font-mono text-white/40 border border-white/10 px-1.5 py-0.5 rounded uppercase font-light">Ctrl+N</span>
          </button>
        </div>

        {/* Previous Sessions Header */}
        <div className="px-4 py-2 flex items-center justify-between text-[11px] font-mono text-[#B0B0B0] uppercase tracking-wider shrink-0">
          <div className="flex items-center space-x-1">
            <History className="w-3 h-3 text-[#D4AF37]" />
            <span>Chat History</span>
          </div>
          <span className="text-[#B0B0B0]/60 font-mono text-[10px]">{sessions.length} chats</span>
        </div>

        {/* Sessions Scrolling List */}
        <div className="flex-1 overflow-y-auto px-2 pb-4 space-y-1">
          {sessions.map((sess) => {
            const isActive = sess.id === currentSessionId;
            return (
              <div
                key={sess.id}
                onClick={() => {
                  setCurrentSessionId(sess.id);
                  if (window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer group text-left transition-all relative ${
                  isActive 
                    ? "bg-[#181818] text-[#FAC031] border border-[#FAC031]/10" 
                    : "text-[#B0B0B0] hover:bg-[#181818]/60 hover:text-white"
                }`}
              >
                <div className="flex items-center space-x-2.5 overflow-hidden pr-2">
                  <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-[#FAC031]" : "text-[#B0B0B0]/60"}`} />
                  <span className="text-xs truncate font-medium font-sans">{sess.title}</span>
                </div>
                
                {/* Delete button, shown on hover/active */}
                <button
                  onClick={(e) => deleteSession(sess.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 rounded transition-opacity"
                  title="Remove conversation"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Sidebar Footer with Branding */}
        <div className="p-4 border-t border-white/5 bg-[#0F0F0F] text-xs space-y-2 shrink-0">
          <div className="flex items-center space-x-2 text-[#D4AF37]">
            <Orbit className="w-4 h-4 text-[#D4AF37] animate-spin" style={{ animationDuration: "12s" }} />
            <span className="font-sans font-semibold tracking-wider text-[#FAC031]">ARYABHATA DIRECTORY</span>
          </div>
          <p className="text-[10px] text-[#B0B0B0] leading-normal font-mono">
            Vedic Mathematics & Astronomical Coordinates System Loaded (CE 499)
          </p>
        </div>
      </aside>

      {/* 2. MAIN CHAT CONVERSATION CLIENT PANEL */}
      <div className="flex-1 flex flex-col h-full bg-[#0F0F0F] relative overflow-hidden">
        
        {/* Top Header Navbar */}
        <header className="h-14 border-b border-white/5 bg-[#111111] px-4 flex items-center justify-between shrink-0 relative z-20">
          
          {/* Left: Sidebar Toggle + Brand */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-[#181818] rounded-md transition-colors text-[#B0B0B0] hover:text-white cursor-pointer"
              title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
            >
              {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
            <div className="flex items-center space-x-2">
              <span className="text-base font-sans font-bold tracking-tight text-[#FAC031]">Aryabhata</span>
              <span className="text-[9px] text-white/30 border border-white/10 px-1.5 py-0.5 rounded font-mono uppercase font-light">v2.1</span>
            </div>
          </div>

          {/* Center: Title */}
          <div className="hidden md:block text-xs font-mono font-medium tracking-widest text-[#B0B0B0] uppercase">
            Aryabhata Educational chatbot
          </div>

          {/* Right: New Chat button */}
          <div>
            <button
              onClick={startNewChat}
              className="flex items-center space-x-1.5 bg-[#181818] hover:bg-[#252525] border border-white/5 hover:border-[#FAC031]/30 hover:text-[#FAC031] text-xs px-3 py-1.5 rounded-md font-sans tracking-wide transition-colors cursor-pointer"
              title="Start a fresh chat"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FAC031]" />
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </div>
        </header>

        {/* Chat Feed */}
        <div id="arya-chat-feed" className="flex-1 overflow-y-auto px-4 md:px-0">
          <div className="max-w-3xl mx-auto py-8 space-y-6">
            
            {/* If zero messages beyond greetings, print full Majestic Landing Area */}
            {currentMessages.length <= 1 ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                
                {/* Majestic Golden Sun/Astronomical Rings Emblem */}
                <div className="relative w-20 h-20 bg-[#111111] rounded-full border border-[#D4AF37]/25 flex items-center justify-center shadow-lg shadow-black/80">
                  <Orbit className="w-10 h-10 text-[#FAC031] animate-spin" style={{ animationDuration: "15s" }} />
                  <div className="absolute inset-0 border border-dashed border-[#D4AF37]/10 rounded-full animate-spin" style={{ animationDuration: "30s" }} />
                  <span className="absolute text-[11px] font-sans font-bold text-[#D4AF37] bottom-[-6px] bg-[#0F0F0F] px-1.5 py-0.5 rounded border border-white/5 uppercase tracking-widest">आ</span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-bold font-sans tracking-tight text-[#FAC031]">Aryabhata</h2>
                  <p className="max-w-md mx-auto text-xs md:text-sm text-[#B0B0B0] leading-relaxed">
                    I am Aryabhata, a classical Indian mathematician and astronomer. Feel free to explore my discoveries on Pi, trigonometry, axial Earth rotation, and solar/lunar eclipses.
                  </p>
                </div>

                {/* Grid Starter Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-2xl px-2 pt-6">
                  {DEFAULT_STARTERS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleStarterSelect(s.text)}
                      className="text-left bg-[#111111]/80 hover:bg-[#181818] border border-white/5 hover:border-[#FAC031]/30 p-4 rounded-xl transition-all cursor-pointer shadow-md flex justify-between items-center group"
                    >
                      <div className="space-y-1.5 pr-2">
                        <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-mono leading-none font-semibold block">
                          {s.category}
                        </span>
                        <p className="text-xs font-semibold text-white group-hover:text-[#FAC031] leading-snug transition-colors line-clamp-1">
                          {s.text}
                        </p>
                      </div>
                      <span className="text-[#B0B0B0] group-hover:text-[#FAC031] pl-2 text-sm font-bold transition-colors">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Linear Conversation Messages list */
              <div className="space-y-6">
                {currentMessages.map((msg, idx) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex flex-col space-y-1 group relative animate-fade-in ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      {/* Sub-label: Sender Indicator */}
                      <div className="flex items-center space-x-1 px-1 text-[10px] font-mono uppercase tracking-widest text-[#B0B0B0]">
                        <span className={isUser ? "text-white/60" : "text-[#FAC031]"}>
                          {isUser ? "You" : "Aryabhata"}
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="text-white/30">{msg.timestamp}</span>
                      </div>

                      {/* Bubble frame */}
                      <div className={`p-4 rounded-2xl max-w-[85%] border shadow-sm relative transition-all ${
                        isUser 
                          ? "bg-[#181818]/90 text-white border-white/10 rounded-tr-none" 
                          : "bg-[#111111] text-[#E5E5E5] border-white/5 rounded-tl-none leading-relaxed"
                      }`}>
                        
                        {isUser ? (
                          <p className="text-sm font-sans font-medium whitespace-pre-wrap leading-relaxed select-text">{msg.text}</p>
                        ) : (
                          parseFormattedText(msg.text)
                        )}

                        {/* Copy button on response widgets */}
                        {!isUser && (
                          <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => copyToClipboard(msg.id, msg.text)}
                              className="p-1.5 rounded-md bg-[#181818] border border-white/5 text-white/60 hover:text-[#FAC031] hover:bg-[#202020] transition-all cursor-pointer"
                              title="Copy response"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* API Offline Banner indicator inside Chat Feed */}
                {apiOffline && (
                  <div className="p-3.5 bg-red-950/20 border border-red-900/40 rounded-xl text-xs flex items-start space-x-3 text-red-300">
                    <AlertCircle className="w-4.5 h-4.5 text-red-400 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <p className="font-semibold text-red-200">Demonstrative Offline Response Triggered</p>
                      <p className="opacity-80 mt-1">
                        I am currently speaking via local backup databanks because the Gemini API cloud channel is offline in this session. Add a valid <strong>GEMINI_API_KEY</strong> under workspace secrets to restore full learning parameters.
                      </p>
                    </div>
                  </div>
                )}

                {/* Real-time typing skeleton */}
                {isTyping && (
                  <div className="flex flex-col space-y-1 items-start">
                    <div className="flex items-center space-x-1 text-[10px] font-mono uppercase tracking-widest text-[#FAC031] animate-pulse">
                      <span>Analyzing Ancient Databanks...</span>
                    </div>
                    <div className="px-5 py-3.5 bg-[#111111] border border-white/5 rounded-2xl rounded-tl-none flex items-center space-x-1.5 min-w-[75px]">
                      <div className="w-2 h-2 bg-[#FAC031] rounded-full animate-bounce" style={{ animationDelay: "0ms", animationDuration: "1s" }} />
                      <div className="w-2 h-2 bg-[#FAC031] rounded-full animate-bounce" style={{ animationDelay: "150ms", animationDuration: "1s" }} />
                      <div className="w-2 h-2 bg-[#FAC031] rounded-full animate-bounce" style={{ animationDelay: "300ms", animationDuration: "1s" }} />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input area */}
        <footer className="p-4 border-t border-white/5 bg-[#111111] shrink-0">
          <div className="max-w-3xl mx-auto space-y-3">
            
            {/* Input wrap */}
            <div className="relative flex items-center bg-[#181818] border border-white/5 rounded-xl overflow-hidden focus-within:border-[#FAC031]/80 focus-within:ring-1 focus-within:ring-[#FAC031]/30 transition-all shadow-md">
              <textarea
                ref={textareaRef}
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about Aryabhata's Pi formula, eclipses, or life..."
                className="flex-1 bg-transparent px-4 py-3.5 max-h-32 min-h-[48px] resize-none border-none outline-none text-[#E5E5E5] text-sm md:text-[14.5px] leading-relaxed focus:ring-0 placeholder-[#B0B0B0]/40 w-full"
                rows={1}
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMsg.trim() || isTyping}
                className="absolute right-3.5 bottom-3 p-2 rounded-lg bg-[#FAC031] text-[#0F0F0F] hover:bg-[#F4A300] disabled:bg-[#111111] disabled:text-white/20 transition-all cursor-pointer shadow shadow-[#FAC031]/10 flex items-center justify-center"
                title="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Sub-label instructions */}
            <div className="flex justify-between items-center text-[10px] text-[#B0B0B0]/60 font-mono tracking-wide px-1 select-none">
              <span>ENTER to send · SHIFT + ENTER for newline</span>
              <span className="hidden sm:inline">Aryabhata (Classical Indian astronomy directory)</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
