import React, { useState, useEffect, useRef } from "react";
import { X, Send, ChevronRight, Sparkles } from "lucide-react";
import { Book, Author } from "../data/books";

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  book?: Book;
  author?: Author;
}

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export default function ChatDrawer({ isOpen, onClose, book, author }: ChatDrawerProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const entityName = book ? book.authorName : (author ? author.name : "Chai AI");
  const entityTitle = book ? `Discussion: ${book.title}` : `Chat with Author`;

  // Dynamic persona replies
  const getPersonaReply = (userMsg: string): string => {
    const text = userMsg.toLowerCase();
    
    if (book?.id === "death-before-breakfast") {
      if (text.includes("who") && (text.includes("killer") || text.includes("murderer") || text.includes("conspiracy"))) {
        return "Ah, you want to skip straight to the dessert, do you? The conspiracy goes deeper than the corruption in the city hall. Let's just say a code of code and eggs started a war that won't end quietly. Read chapter 12 close... that's where the shadow first casts a shape.";
      }
      if (text.includes("inspiration") || text.includes("why")) {
        return "I wanted to paint a city that felt heavy, cold, and real. The character is a man who just wanted a quiet Sunday breakfast but got pulled clean into a web of blades. Noir is about ordinary people in extraordinary darkness.";
      }
      if (text.includes("hello") || text.includes("hi")) {
        return "Welcome to the wet streets, friend. Keep your collar up, and your wits about you. What case are we looking into today?";
      }
      return "Sometimes, the answers you seek aren't written in plain ink. But keep looking. Every clue, every plate, every clock tick in this city brings us closer to the dawn. What else do you want to ask about this grim case?";
    }

    if (author?.id === "jk-rowling" || book?.id?.startsWith("harry-potter") || book?.id === "casual-vacancy" || book?.id === "cuckoos-calling") {
      if (text.includes("magic") || text.includes("hogwarts") || text.includes("harry")) {
        return "Hogwarts will always be there to welcome you home! Designing the magical world was a journey of letting my imagination run wild while keeping the emotional struggles of Harry, Ron, and Hermione grounded in real human experiences. Love is the strongest magic of all.";
      }
      if (text.includes("strike") || text.includes("cormoran") || text.includes("cuckoo")) {
        return "Writing as Robert Galbraith was a liberating experience! Cormoran Strike's world is grittier, and solving a crime requires methodical, tedious detective work. I love the contrast between the magical castles and the gray streets of London.";
      }
      if (text.includes("hello") || text.includes("hi")) {
        return "Hello! How wonderful to connect with a fellow reader. Are we discussing Hogwarts, London mysteries, or the secrets of Pagford today?";
      }
      return "Writing is my passion, and seeing reader discussions bring these characters to life is the ultimate reward. Let your curiosity lead you! What other questions do you have about the books?";
    }

    if (book?.id === "the-psychology-of-money" || author?.id === "morgan-housel") {
      if (text.includes("rich") || text.includes("wealth") || text.includes("invest")) {
        return "Remember: being rich is having a high current income. Being wealthy is about options, flexibility, and freedom. It's the money that you haven't spent. The best investment you can make is control over your time.";
      }
      if (text.includes("ego") || text.includes("behavior") || text.includes("psychology")) {
        return "Exactly. Doing well with money has a lot more to do with how you behave than how smart you are. Formulating a perfect math spreadsheet is useless if you panic and sell everything during a market dip.";
      }
      if (text.includes("hello") || text.includes("hi")) {
        return "Hello there. Let's talk about the behavior and psychology of wealth. What economic mindset or chapter are you thinking about right now?";
      }
      return "In personal finance, the most important variable is staying power. If you can survive market cycles emotionally and financially, compounding does the heavy lifting. What other financial psychology concept should we discuss?";
    }

    // Default polite response
    if (text.includes("hello") || text.includes("hi")) {
      return `Hello! I'm here as an AI companion representing ${entityName}. Feel free to ask me about the plot, inspirations, writing style, or character details!`;
    }
    return `That's an interesting question regarding the work of ${entityName}. Writing this was a blend of careful planning and spontaneous discovery of the characters' inner motivations. What specific passage or aspect of the theme are you referencing?`;
  };

  // Quick preset questions
  const presetQuestions = book 
    ? [
        "Tell me about the main plot and inspiration.",
        "What are the central themes?",
        "Explain the key character motivations."
      ]
    : [
        "What inspired you to become a writer?",
        "How do you approach world building?",
        "What advice do you have for aspiring authors?"
      ];

  // Initialize welcome message
  useEffect(() => {
    if (isOpen) {
      const welcomeText = book 
        ? `Hello reader! I am your interactive AI assistant for "${book.title}". Ask me anything about the characters, themes, or write-ups. What would you like to explore first?`
        : `Welcome! I am an AI representation of ${entityName}. Let's chat about my books, my writing journey, or anything else you're curious about!`;
      
      setMessages([
        {
          id: "welcome",
          sender: "ai",
          text: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [isOpen, book, author, entityName]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const replyText = getPersonaReply(text);
      const aiMsg: Message = {
        id: `msg-ai-${Date.now()}`,
        sender: "ai",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in transition-all duration-300">
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Chat Container */}
      <div 
        className="w-full max-w-md h-full bg-white flex flex-col shadow-2xl relative animate-slide-left border-l border-stone-200"
        style={{
          animation: "slideLeft 0.3s ease-out forwards"
        }}
      >
        {/* Header */}
        <div className="p-4 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center font-bold text-lg text-white shadow-md">
              {entityName.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-sm tracking-tight leading-tight">{entityName}</h3>
              <p className="text-[10px] text-amber-400 flex items-center gap-1 font-medium mt-0.5">
                <Sparkles size={8} className="animate-pulse" /> AI Companion {isTyping ? "typing..." : "online"}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Info panel */}
        <div className="bg-stone-50 border-b border-stone-200 px-4 py-2 text-stone-600 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 truncate">{entityTitle}</span>
          <span className="text-[10px] bg-stone-200 text-stone-700 px-2 py-0.5 rounded-full font-medium">BETA</span>
        </div>

        {/* Message body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F5]/40">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                  msg.sender === "user" 
                    ? "bg-stone-900 text-white rounded-tr-none" 
                    : "bg-white text-stone-800 border border-stone-200/80 rounded-tl-none"
                }`}
              >
                <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
              </div>
              <span className="text-[9px] text-stone-400 mt-1 px-1">{msg.timestamp}</span>
            </div>
          ))}

          {/* Typing state */}
          {isTyping && (
            <div className="flex flex-col items-start">
              <div className="bg-white border border-stone-200 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-[9px] text-stone-400 mt-1 italic px-1">{entityName} is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Preset suggestions */}
        {messages.length === 1 && !isTyping && (
          <div className="px-4 py-2 bg-stone-50 border-t border-stone-200 space-y-1.5">
            <p className="text-[10px] text-stone-400 font-semibold uppercase tracking-wider">Suggested Questions:</p>
            <div className="flex flex-col gap-1">
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="w-full text-left text-xs bg-white hover:bg-amber-50 active:bg-amber-100 border border-stone-200 hover:border-amber-200 text-stone-700 py-1.5 px-3 rounded-lg shadow-2xs flex items-center justify-between group transition-all"
                >
                  <span className="truncate">{q}</span>
                  <ChevronRight size={12} className="text-stone-400 group-hover:text-amber-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Footer */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputValue);
          }}
          className="p-3 border-t border-stone-200 bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Message ${entityName}...`}
            className="flex-1 rounded-full border border-stone-300 hover:border-stone-400 focus:border-stone-600 outline-none text-sm px-4 py-2.5 transition-colors"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="p-2.5 bg-stone-900 active:bg-black hover:bg-stone-800 text-white rounded-full transition-transform hover:scale-105 active:scale-95 disabled:bg-stone-200 disabled:text-stone-400 disabled:scale-100 shadow-md flex items-center justify-center"
          >
            <Send size={16} />
          </button>
        </form>
      </div>

    </div>
  );
}
