import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, Bot, User, Phone, Check, AlertCircle, Headphones, MapPin, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface AIStudentChatbotProps {
  onNewLeadLogged: () => void;
  selectedCourseId: string;
}

export default function AIStudentChatbot({ onNewLeadLogged, selectedCourseId }: AIStudentChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      text: "👋 Hello! Welcome to **F-Tech Skill Development, Kamla Nagar, Delhi**.\n\nI am your 24/7 AI Admission Counselor. Ask me anything about our **Data Science, Data Analyst, Digital Marketing, or Web/Graphic Designing** courses, including:\n* Duration & Batch Timings\n* Fee Structures & Interest-Free EMIs\n* Delhi-NCR Placement Support\n\nHow can I help you accelerate your technical career trajectory today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showFastCapture, setShowFastCapture] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'Data Science with AI'
  });
  const [isRegistering, setIsRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    // If user changes course, trigger quick introductory suggestion
    if (selectedCourseId) {
      const courseTitles: Record<string, string> = {
        'data-analyst': 'Data Analyst',
        'data-science-ai': 'Data Science with AI',
        'digital-marketing': 'Digital Marketing',
        'web-designing': 'Web Designing',
        'graphic-designing': 'Graphic Designing'
      };
      const title = courseTitles[selectedCourseId];
      if (title) {
        setInputMsg(`Tell me about the syllabus and fee structure of the ${title} course.`);
      }
    }
  }, [selectedCourseId]);

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputMsg;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "us_" + Date.now(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMsg('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map(m => ({ role: m.role, text: m.text }))
        })
      });

      const data = await response.json();
      const aiMsg: ChatMessage = {
        id: "ai_" + Date.now(),
        role: 'assistant',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat API error:", err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (query: string) => {
    handleSendMessage(undefined, query);
  };

  const handleChatLeadEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;

    setIsRegistering(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          phone: leadForm.phone,
          email: leadForm.email || `${leadForm.name.toLowerCase().replace(/\s+/g, '')}@ftech.in`,
          city: "Kamla Nagar, Delhi",
          qualification: "Graduate",
          interestedCourse: leadForm.course,
          source: "Website Forms"
        })
      });

      if (res.ok) {
        setRegistered(true);
        onNewLeadLogged();
        setMessages(prev => [
          ...prev,
          {
            id: "bot_trans_" + Date.now(),
            role: 'assistant',
            text: `🎉 **Lead Captured by Bot Engine!**\n\nThank you, **${leadForm.name}**. Your contact registration was synced immediately with our counselor team.\n\nYour preliminary AI score has been generated. Our executive PRIYA SHARMA is reviewing your files and will dispatch your admission syllabus on WhatsApp shortly.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
        setTimeout(() => {
          setShowFastCapture(false);
          setRegistered(false);
          setLeadForm({ name: '', phone: '', email: '', course: 'Data Science with AI' });
        }, 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div id="ai-chatbot-system" className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4">
      {/* Bot Specifications and Knowledge Base Details */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 text-slate-200 rounded-2xl p-6 space-y-6 shadow-xl animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm tracking-wide uppercase text-indigo-305">Admission Assistant</h4>
            <p className="text-xl font-bold text-white">F-Tech Bot Agent</p>
          </div>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Our autonomous bot runs on **Gemini 3.5 Flash** with standard instructions encompassing pricing matrices, schedules, capstones, and locations. Excellent for pre-qualifying leads.
        </p>

        <div className="border-t border-white/10 pt-4 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Knowledge Parameters</p>

          <div className="space-y-3 shrink-0">
            <div className="flex items-start gap-2.5 text-xs">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <p className="font-semibold text-slate-200">Kamla Nagar Flagship Center</p>
                <p className="text-slate-400">Delhi University North Campus Hub, Delhi 110007</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs">
              <Headphones className="w-4 h-4 text-emerald-405 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-200">Round Robin Routing</p>
                <p className="text-slate-400">Hot leads routed immediately to primary counselors.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">📞 Call or WhatsApp Helpline</p>
          <div className="flex flex-col gap-2">
            <a
              href="https://wa.me/917838535363?text=Hi%20F-Tech!%20I%20have%20an%20admission%20enquiry."
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center gap-2.5 transition cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <div>
                <span className="block font-black leading-none mb-0.5">Official WhatsApp Helpline</span>
                <span className="text-[10px] text-slate-400 font-mono">Chat: 7838535363</span>
              </div>
            </a>
            
            <a
              href="tel:01142481242"
              className="px-3.5 py-3 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/20 rounded-xl text-xs font-bold flex items-center gap-2.5 transition cursor-pointer"
            >
              <Phone className="w-4.5 h-4.5 text-sky-400 shrink-0" />
              <div>
                <span className="block font-black leading-none mb-0.5">Landline Hotline Support</span>
                <span className="text-[10px] text-slate-400 font-mono">Call: 011-42481242</span>
              </div>
            </a>
          </div>
        </div>

        <div className="bg-slate-950/40 rounded-xl p-4 border border-white/5 space-y-2.5">
          <p className="text-xs font-bold text-indigo-305">🤖 Hot Questions To Ask:</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleQuickQuestion('Does Data Science with AI course cover generative LLMs?')}
              className="text-left text-xs bg-slate-900 border border-white/10 hover:border-indigo-400 px-3 py-2 rounded-lg text-slate-300 transition cursor-pointer"
            >
              "What LLM models do you teach?"
            </button>
            <button
              onClick={() => handleQuickQuestion('Is there an installment option for the Digital Marketing course?')}
              className="text-left text-xs bg-slate-900 border border-white/10 hover:border-indigo-400 px-3 py-2 rounded-lg text-slate-300 transition cursor-pointer"
            >
              "Tell me about Digital Marketing EMI plans."
            </button>
            <button
              onClick={() => handleQuickQuestion('Who is the trainer for the Web Designing course?')}
              className="text-left text-xs bg-slate-900 border border-white/10 hover:border-indigo-400 px-3 py-2 rounded-lg text-slate-300 transition cursor-pointer"
            >
              "Who teaches Figma and CSS?"
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowFastCapture(!showFastCapture)}
          className="w-full py-3 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-extrabold rounded-xl transition cursor-pointer flex items-center justify-center gap-2 border border-indigo-550/20"
        >
          {showFastCapture ? "Show Chat Window Only" : "Simulate Lead Signup inside Bot"}
        </button>
      </div>

      {/* Main Bot Chat interface */}
      <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[520px]">
        {/* Chat Header */}
        <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
            <div>
              <p className="text-sm font-bold text-white flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-indigo-455" /> F-Tech AI Agent <span className="text-[10px] bg-indigo-500/10 text-indigo-305 py-0.5 px-1.5 rounded-full border border-indigo-500/20 font-bold font-sans">2.5 SDK</span>
              </p>
              <p className="text-[10px] text-slate-400 font-mono">Status: Connected to gemini-3.5-flash</p>
            </div>
          </div>
          <button
            onClick={() => setMessages(messages.slice(0, 1))}
            className="text-xs text-rose-400 hover:bg-white/10 font-bold px-2.5 py-1 rounded-lg transition"
          >
            Reset Thread
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/20">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role !== 'user' && (
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 flex items-center justify-center text-xs font-extrabold uppercase shrink-0 mt-1 shadow-sm font-sans">
                  AI
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed border ${
                  m.role === 'user'
                    ? 'bg-indigo-650 border-indigo-550/25 text-white'
                    : 'bg-white/5 border-white/10 text-slate-205 shadow-md font-sans'
                }`}
              >
                {/* Parse basic bolding markdown in text */}
                <div className="whitespace-pre-wrap font-sans">
                  {m.text.split('\n').map((line, idx) => {
                    // Quick conversion for basic markdown bolding
                    let formattedLine = line;
                    const boldRegex = /\*\*(.*?)\*\*/g;
                    let match;
                    while ((match = boldRegex.exec(line)) !== null) {
                      formattedLine = formattedLine.replace(match[0], `<strong>${match[1]}</strong>`);
                    }
                    return (
                      <p
                        key={idx}
                        className={line.startsWith('*') ? 'list-disc pl-3 pt-0.5' : 'mb-1'}
                        dangerouslySetInnerHTML={{ __html: line.startsWith('*') ? `• ${formattedLine.substring(1).trim()}` : formattedLine }}
                      />
                    );
                  })}
                </div>
                <p className={`text-[9px] mt-1 text-right ${m.role === 'user' ? 'text-indigo-300 font-bold' : 'text-slate-400 font-semibold'}`}>
                  {m.timestamp}
                </p>
              </div>
              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center text-xs font-bold uppercase shrink-0 mt-1 shadow-sm font-mono">
                  ST
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 justify-start">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 flex items-center justify-center text-xs font-bold shrink-0 shadow-sm animate-pulse">
                AI
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl px-4 py-3 text-xs text-slate-350 italic font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></span>
                Agent is scoring criteria...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area or Lead capture form overlay */}
        {showFastCapture ? (
          <div className="bg-slate-950/60 border-t border-white/10 p-4 relative">
            <div className="absolute right-4 -top-8 bg-slate-900 border border-white/10 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
              Form Integrations Mode
            </div>
            {registered ? (
              <div className="bg-emerald-500/10 text-emerald-305 p-4 rounded-xl border border-emerald-500/20 text-center animate-pulse">
                <p className="text-xs font-bold">Successfully captured contact information. Swapping terminal activity details.</p>
              </div>
            ) : (
              <form onSubmit={handleChatLeadEnroll} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="text-xs bg-slate-900 border border-white/10 text-white rounded-xl px-2.5 py-2.5 focus:outline-indigo-550 focus:ring-1 focus:ring-indigo-550"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Phone Number *"
                    value={leadForm.phone}
                    onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                    className="text-xs bg-slate-900 border border-white/10 text-white rounded-xl px-2.5 py-2.5 focus:outline-indigo-555 focus:ring-1 focus:ring-indigo-555"
                  />
                  <select
                    value={leadForm.course}
                    onChange={(e) => setLeadForm({ ...leadForm, course: e.target.value })}
                    className="text-xs bg-slate-900 border border-white/10 text-slate-300 rounded-xl px-2 py-2.5 focus:outline-indigo-555 focus:ring-1 focus:ring-indigo-555 cursor-pointer font-sans"
                  >
                    <option value="Data Science with AI">Data Science with AI</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Web Designing">Web Designing</option>
                    <option value="Graphic Designing">Graphic Designing</option>
                  </select>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={leadForm.email}
                    onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                    className="text-xs bg-slate-900 border border-white/10 text-white rounded-xl px-2.5 py-2.5 focus:outline-indigo-555 focus:ring-1 focus:ring-indigo-555 flex-1"
                  />
                  <button
                    type="submit"
                    disabled={isRegistering}
                    className="bg-indigo-650 text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-indigo-600 transition disabled:opacity-50 cursor-pointer border border-indigo-555/20"
                  >
                    {isRegistering ? "Recording..." : "Capture Enquire"}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="bg-white/5 border-t border-white/10 p-3 flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Ask about durations, batch timings, placement drives, EMI plans..."
              className="flex-1 text-xs bg-slate-900 border border-white/10 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
            />
            <button
              id="btn-send-message"
              type="submit"
              className="bg-indigo-650 text-white rounded-xl w-10 h-10 hover:bg-indigo-600 flex items-center justify-center shrink-0 cursor-pointer transition shadow-md border border-indigo-550/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
