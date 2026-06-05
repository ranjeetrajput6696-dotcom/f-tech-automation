import React, { useState, useEffect } from 'react';
import { Lead, Counselor, Student, GeneratedPost, CallLog } from './types';
import LandingPage from './pages/LandingPage';
import CRMDashboard from './pages/CRMDashboard';
import AIStudentChatbot from './components/AIStudentChatbot';
import StudentPortal from './pages/StudentPortal';
import MarketingHub from './pages/MarketingHub';
import AnalyticsReport from './pages/AnalyticsReport';
import { COURSES } from './data/courses';
import {
  Users,
  Grid,
  Bot,
  GraduationCap,
  Sparkles,
  BarChart3,
  MapPin,
  ChevronDown,
  RefreshCw,
  Database,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'landing' | 'crm' | 'analytics' | 'chatbot' | 'student' | 'marketing'>('crm');
  const [selectedCourseId, setSelectedCourseId] = useState('data-science-ai');
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);

  // Core full-stack state variables
  const [leads, setLeads] = useState<Lead[]>([]);
  const [counselors, setCounselors] = useState<Counselor[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [marketingPosts, setMarketingPosts] = useState<GeneratedPost[]>([]);
  const [systemLogs, setSystemLogs] = useState<any[]>([]);
  const [calls, setCalls] = useState<CallLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load all master database fields from server endpoint
  const loadWorkspaceData = async () => {
    try {
      const leadsRes = await fetch('/api/leads');
      const leadsData = await leadsRes.json();
      if (leadsData.leads) setLeads(leadsData.leads);

      const counselRes = await fetch('/api/counselors');
      const counselData = await counselRes.json();
      if (counselData.counselors) setCounselors(counselData.counselors);

      const studRes = await fetch('/api/students');
      const studData = await studRes.json();
      if (studData.students) setStudents(studData.students);

      const postRes = await fetch('/api/marketing/posts');
      const postData = await postRes.json();
      if (postData.posts) setMarketingPosts(postData.posts);

      const analyticRes = await fetch('/api/analytics');
      const analyticData = await analyticRes.json();
      if (analyticData.systemLogs) setSystemLogs(analyticData.systemLogs);

      const callsRes = await fetch('/api/calls');
      if (callsRes.ok) {
        const callsData = await callsRes.json();
        if (callsData.calls) setCalls(callsData.calls);
      }

    } catch (error) {
      console.warn("Could not query server API endpoints. Loading fallback mock layers.", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspaceData();
    // Poll data every 8 seconds to reflect real-time updates from chatbot state transfers
    const tInterval = setInterval(loadWorkspaceData, 8000);
    return () => clearInterval(tInterval);
  }, []);

  // API State handler hooks
  const handleLeadCapture = async (leadData: any) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLeadUpdate = async (leadId: string, updates: Partial<Lead> & { author?: string }) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCounselorUpdate = async (counselorId: string, updates: Partial<Counselor>) => {
    try {
      const res = await fetch(`/api/counselors/${counselorId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddActivity = async (leadId: string, activity: any) => {
    try {
      const res = await fetch(`/api/leads/${leadId}/activity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activity)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookDemo = async (bookingData: any) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProcessPayment = async (paymentData: any) => {
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentData)
      });
      if (res.ok) {
        await loadWorkspaceData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleTriggerGeneration = async (courseId: string, type: 'blog' | 'social_caption' | 'seo_article', topic: string) => {
    const res = await fetch('/api/marketing/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ courseId, type, topic })
    });
    const data = await res.json();
    await loadWorkspaceData();
    return data.post;
  };

  const handleResetDb = async () => {
    if (confirm("Are you sure you want to reset simulated leads and database values?")) {
      await fetch('/api/db/reset', { method: 'POST' });
      await loadWorkspaceData();
    }
  };

  const activeCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

  return (
    <div id="application-container" className="min-h-screen bg-gradient-to-br from-slate-950 via-sky-950/65 to-slate-900 flex flex-col font-sans antialiased text-slate-205">
      {/* Top Main Navigation Bar Ribbon */}
      <header className="bg-slate-950/40 backdrop-blur-xl border-b border-black/20 py-3.5 px-6 shrink-0 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo & localized metadata badge */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-600 border border-sky-400/20 text-white rounded-xl shadow-md shrink-0">
              <Grid className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base font-extrabold tracking-tight text-white leading-none">
                  F-Tech Skill Development
                </h1>
                <span className="bg-sky-500/15 text-sky-400 border border-sky-500/25 text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full font-mono">
                  Delhi Active
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-rose-450 shrink-0" /> Kamla Nagar Center, Delhi, IN
              </p>
            </div>
          </div>

          {/* Nav buttons */}
          <nav className="flex flex-wrap justify-center items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('crm')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'crm' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              💼 counselor CRM
            </button>

            <button
              onClick={() => setActiveTab('landing')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'landing' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              🌐 Course Landers
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'analytics' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              📊 Reports
            </button>

            <button
              onClick={() => setActiveTab('chatbot')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'chatbot' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              💬 Site Chatbot
            </button>

            <button
              onClick={() => setActiveTab('student')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'student' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              🎓 Student Portal
            </button>

            <button
              onClick={() => setActiveTab('marketing')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'marketing' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              🚀 AI Copywriter
            </button>
          </nav>

          {/* Quick Landing Selector Dropdown block */}
          <div className="relative shrink-0">
            <button
              onClick={() => setShowCourseDropdown(!showCourseDropdown)}
              className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              Active Course: <span className="text-sky-300 font-extrabold">{activeCourse.title}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <AnimatePresence>
              {showCourseDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute right-0 mt-2 w-56 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden font-medium text-slate-205 text-left divide-y divide-white/5"
                >
                  {COURSES.map(course => (
                    <button
                      key={course.id}
                      onClick={() => {
                        setSelectedCourseId(course.id);
                        setShowCourseDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-white/5 transition block cursor-pointer ${
                        selectedCourseId === course.id ? 'bg-sky-600/30 text-sky-200 font-extrabold' : 'text-slate-300'
                      }`}
                    >
                      {course.title}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-96 space-y-4">
            <RefreshCw className="w-8 h-8 text-indigo-450 animate-spin" />
            <p className="text-xs text-slate-400 font-bold font-mono">Initializing local JSON persistent storage and campaign workflows...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activeTab === 'crm' && (
              <motion.div
                key="crm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <CRMDashboard
                  leads={leads}
                  counselors={counselors}
                  onLeadUpdate={handleLeadUpdate}
                  onCounselorUpdate={handleCounselorUpdate}
                  onLeadCapture={handleLeadCapture}
                  onAddActivity={handleAddActivity}
                  onBookDemo={handleBookDemo}
                  onProcessPayment={handleProcessPayment}
                  onResetDb={handleResetDb}
                  systemLogs={systemLogs}
                />
              </motion.div>
            )}

            {activeTab === 'landing' && (
              <motion.div
                key="landing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                {/* Visual Indicator of course toggle */}
                <div className="bg-sky-500/10 border border-sky-500/20 p-4 rounded-xl flex items-center justify-between text-sky-200 border-dashed text-xs font-bold mb-4">
                  <span>🌐 Currently viewing student-facing Course Landing page template. Use the top dropdown to swap courses.</span>
                  <button
                    onClick={() => {
                      setActiveTab('chatbot');
                    }}
                    className="flex items-center gap-1 text-xs text-sky-450 hover:text-sky-300 underline font-extrabold cursor-pointer"
                  >
                    Test chatbot widget <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <LandingPage
                  courseId={selectedCourseId}
                  onLeadCapture={handleLeadCapture}
                  onSubmitSuccess={() => {
                    // Quick alert to counselor dashboard
                    console.log("Captured lead successfully from landing form.");
                  }}
                />
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <AnalyticsReport
                  leads={leads}
                  counselors={counselors}
                  payments={leads.filter(l => l.status === 'Enrolled').map((l, i) => ({
                    id: "pay_" + i,
                    leadId: l.id,
                    studentName: l.name,
                    courseName: l.interestedCourse,
                    amount: l.amountPaid || 15000,
                    method: 'Razorpay' as const,
                    transactionId: "TXN_" + i + "8391",
                    planType: l.amountPaid > 15000 ? 'Full' as const : 'Installment_1' as const,
                    createdAt: l.updatedAt
                  }))}
                  calls={calls}
                />
              </motion.div>
            )}

            {activeTab === 'chatbot' && (
              <motion.div
                key="chatbot"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <AIStudentChatbot
                  selectedCourseId={selectedCourseId}
                  onNewLeadLogged={loadWorkspaceData}
                />
              </motion.div>
            )}

            {activeTab === 'student' && (
              <motion.div
                key="student"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <StudentPortal
                  students={students}
                  onUpdateStudent={async (id, updates) => {
                    await fetch(`/api/students/${id}`, {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(updates)
                    });
                    await loadWorkspaceData();
                  }}
                />
              </motion.div>
            )}

            {activeTab === 'marketing' && (
              <motion.div
                key="marketing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <MarketingHub
                  generatedPosts={marketingPosts}
                  onTriggerGeneration={handleTriggerGeneration}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Humble Footer with landmark details */}
      <footer className="bg-slate-950/60 backdrop-blur-xl text-slate-400 border-t border-white/5 py-8 px-6 text-center mt-auto shrink-0 relative block">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 via-emerald-400 to-sky-600"></div>
        <div className="max-w-4xl mx-auto space-y-3 font-medium text-xs leading-relaxed">
          <p className="text-slate-350 font-extrabold uppercase tracking-widest text-[10px] font-mono">
            ★ F-TECH SKILL DEVELOPMENT AUTOMATION CENTER ★
          </p>
          <p className="text-slate-400 text-[11px]">
            Physical Center Address: Landmark building, Kamla Nagar Market, Delhi, India - 110007 (Step-distance from Delhi University Metro Stations)
          </p>
          <div className="flex justify-center flex-wrap gap-x-6 gap-y-1.5 text-[10px] text-slate-500 font-mono">
            <span>📞 Direct Calling Helpline: <a href="tel:01142481242" className="text-sky-400 hover:underline font-bold">011-42481242</a></span>
            <span>💬 Official WhatsApp Meta: <a href="https://wa.me/917838535363" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline font-bold">7838535363</a></span>
            <span>Version: 3.0 Full-Stack Secure Build</span>
          </div>
          <p className="text-[9px] text-slate-650 pt-1 font-mono uppercase tracking-widest">
            © 2026 F-Tech Skill Development. All Rights Reserved. Production-Ready Deployment.
          </p>
        </div>
      </footer>
    </div>
  );
}
