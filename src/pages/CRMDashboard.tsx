import React, { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Filter,
  CheckSquare,
  Award,
  MoreVertical,
  Activity as ActIcon,
  Phone,
  PhoneCall,
  Mail,
  Zap,
  Clock,
  ThumbsUp,
  MapPin,
  Calendar,
  AlertTriangle,
  Play,
  Clipboard,
  RefreshCw,
  PlusCircle,
  Database,
  ArrowRight,
  TrendingUp,
  CheckCircle,
  XCircle,
  Lock,
  MessageSquare
} from 'lucide-react';
import { Lead, LeadStatus, Counselor, Activity, DemoBooking } from '../types';
import { COURSES } from '../data/courses';
import { motion, AnimatePresence } from 'motion/react';

interface CRMProps {
  leads: Lead[];
  counselors: Counselor[];
  onLeadUpdate: (leadId: string, updates: Partial<Lead> & { author?: string }) => Promise<void>;
  onCounselorUpdate: (counselorId: string, updates: Partial<Counselor>) => Promise<void>;
  onLeadCapture: (leadData: any) => Promise<void>;
  onAddActivity: (leadId: string, activity: { type: string; title: string; content: string; author: string }) => Promise<void>;
  onBookDemo: (bookingData: { leadId: string; date: string; slot: string; course: string }) => Promise<void>;
  onProcessPayment: (paymentData: { leadId: string; amount: number; method: string; planType: string }) => Promise<void>;
  onResetDb: () => Promise<void>;
  systemLogs: any[];
}

const statusOptions: LeadStatus[] = [
  'New Lead',
  'Contacted',
  'Interested',
  'Demo Scheduled',
  'Demo Attended',
  'Admission Pending',
  'Enrolled',
  'Lost'
];

export default function CRMDashboard({
  leads,
  counselors,
  onLeadUpdate,
  onCounselorUpdate,
  onLeadCapture,
  onAddActivity,
  onBookDemo,
  onProcessPayment,
  onResetDb,
  systemLogs
}: CRMProps) {
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(leads[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [scoreFilter, setScoreFilter] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');

  // New Client Intake Form states
  const [showDirectIntake, setShowDirectIntake] = useState(false);
  const [intakeName, setIntakeName] = useState('');
  const [intakeEmail, setIntakeEmail] = useState('');
  const [intakePhone, setIntakePhone] = useState('');
  const [intakeCity, setIntakeCity] = useState('Kamla Nagar, Delhi');
  const [intakeQualification, setIntakeQualification] = useState('Graduate');
  const [intakeCourse, setIntakeCourse] = useState('Data Scientist with AI');
  const [intakeSource, setIntakeSource] = useState('Direct Walk-in');
  const [intakeResponseTime, setIntakeResponseTime] = useState('10');
  const [intakeFeedback, setIntakeFeedback] = useState('5');

  // Counselor Quick Override state
  const [editingCounselorId, setEditingCounselorId] = useState<string | null>(null);
  const [cselRespTime, setCselRespTime] = useState(15);
  const [cselRating, setCselRating] = useState(4.8);
  const [cselStatus, setCselStatus] = useState<'Active' | 'Inactive'>('Active');

  // Postgres-FastAPI Pipeline states
  const [simTab, setSimTab] = useState<'audit' | 'pipeline' | 'meta'>('audit');
  const [isSyncingPostgres, setIsSyncingPostgres] = useState(false);
  const [selectedSchemaTable, setSelectedSchemaTable] = useState<'leads' | 'counselors' | 'api_endpoints' | 'call_logs'>('leads');

  // Intelligent Automatic Lead Assignment and Distribution states
  const [routingStrategy, setRoutingStrategy] = useState<'smart' | 'round-robin'>('smart');
  const [suitabilityScores, setSuitabilityScores] = useState<any[]>([]);
  const [isUpdatingStrategy, setIsUpdatingStrategy] = useState(false);
  const [isAutoAssigning, setIsAutoAssigning] = useState(false);
  const [autoAssignResult, setAutoAssignResult] = useState<string | null>(null);

  // Meta Integration API Webhook Simulator states
  const [metaPlatform, setMetaPlatform] = useState<'whatsapp' | 'instagram' | 'facebook'>('whatsapp');
  const [metaStudentName, setMetaStudentName] = useState('Rahul Verma');
  const [metaPhone, setMetaPhone] = useState('7838535363');
  const [metaMessage, setMetaMessage] = useState('I want to join Python Data Course in Kamla Nagar Delhi and book demo class.');
  const [metaCourse, setMetaCourse] = useState('Data Science with AI');
  const [isSendingMeta, setIsSendingMeta] = useState(false);

  // WhatsApp Poller Background Worker States
  const [whatsappApiBuffer, setWhatsappApiBuffer] = useState<any[]>([]);
  const [isFetchingBuffer, setIsFetchingBuffer] = useState<boolean>(false);
  const [isPushingBuffer, setIsPushingBuffer] = useState<boolean>(false);
  const [isTriggeringPoll, setIsTriggeringPoll] = useState<boolean>(false);
  const [bufferStudentName, setBufferStudentName] = useState<string>('Rohan Grover');
  const [bufferPhone, setBufferPhone] = useState<string>('+91 98112 00139');
  const [bufferCourse, setBufferCourse] = useState<string>('Data Science with AI');
  const [bufferMessage, setBufferMessage] = useState<string>('Hello, I want to join the cohort starting soon in Kamla Nagar Delhi. Please call me.');

  // AI assist state
  const [assistDraft, setAssistDraft] = useState<string>('');
  const [isGeneratingAssist, setIsGeneratingAssist] = useState(false);

  // Scheduling forms
  const [demoDate, setDemoDate] = useState('2026-06-10');
  const [demoSlot, setDemoSlot] = useState('11:00 AM - 12:30 PM');

  // Pay forms
  const [payAmount, setPayAmount] = useState('15000');
  const [payMethod, setPayMethod] = useState('Razorpay');
  const [payPlan, setPayPlan] = useState('Full');

  // Manual logs
  const [manualNote, setManualNote] = useState('');

  // Outbound Call Logs States
  const [callDuration, setCallDuration] = useState<number>(120); // default 120 seconds (2m)
  const [callOutcome, setCallOutcome] = useState<string>('Interested');
  const [callNotes, setCallNotes] = useState<string>('');
  const [callStatusUpdate, setCallStatusUpdate] = useState<string>('Interested');
  const [isLoggingCall, setIsLoggingCall] = useState<boolean>(false);

  const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

  const [editLeadName, setEditLeadName] = useState('');
  const [editLeadPhone, setEditLeadPhone] = useState('');
  const [editLeadEmail, setEditLeadEmail] = useState('');
  const [editLeadCourse, setEditLeadCourse] = useState('');
  const [editLeadCity, setEditLeadCity] = useState('');
  const [editLeadQualification, setEditLeadQualification] = useState('');
  const [editLeadRespTime, setEditLeadRespTime] = useState('15');
  const [editLeadFeedback, setEditLeadFeedback] = useState('5');
  const [isSavingLeadDetails, setIsSavingLeadDetails] = useState(false);

  const fetchSuitabilityData = async () => {
    try {
      const res = await fetch('/api/counselors/suitability');
      if (res.ok) {
        const data = await res.json();
        setSuitabilityScores(data.scores || []);
      }
      
      const settingsRes = await fetch('/api/settings');
      if (settingsRes.ok) {
        const data = await settingsRes.json();
        setRoutingStrategy(data.settings?.routingStrategy || 'smart');
      }
    } catch (err) {
      console.error("Error loading auto-allocation suitability scores", err);
    }
  };

  useEffect(() => {
    fetchSuitabilityData();
  }, [leads, counselors]);

  const handleToggleRoutingStrategy = async (strategy: 'smart' | 'round-robin') => {
    setIsUpdatingStrategy(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ routingStrategy: strategy })
      });
      if (res.ok) {
        const data = await res.json();
        setRoutingStrategy(data.settings?.routingStrategy || 'smart');
        alert(`Distribution Strategy toggled to: ${strategy === 'smart' ? '🌳 Workload & Performance Smart Balance' : '🔄 Round Robin Recurrence'}`);
        await fetchSuitabilityData();
      }
    } catch (err) {
      console.error(err);
      alert("Error setting routing configuration");
    } finally {
      setIsUpdatingStrategy(false);
    }
  };

  const handleBulkAutoAssign = async () => {
    setIsAutoAssigning(true);
    setAutoAssignResult(null);
    try {
      const res = await fetch('/api/leads/auto-assign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forceReassign: false })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.count > 0) {
          setAutoAssignResult(`Successfully distributed ${data.count} unallocated student inquiries across active coordinators.`);
          alert(`Smart Auto-Allocation Complete!\n\nDistributed ${data.count} unassigned leads based on capacity ceilings and active representative performance metrics.`);
          
          // Force propagate update triggers by refreshing first item
          if (leads.length > 0) {
            await onLeadUpdate(leads[0].id, { updatedAt: new Date().toISOString() });
          }
        } else {
          setAutoAssignResult("All active student inquiries are already assigned to coordinators.");
          alert("All current leads are already assigned!");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error executing bulk lead auto-assignment.");
    } finally {
      setIsAutoAssigning(false);
    }
  };

  useEffect(() => {
    // If selected ID isn't in current leads anymore (or initial selection is empty)
    if (leads.length > 0 && (!selectedLeadId || !leads.some(l => l.id === selectedLeadId))) {
      setSelectedLeadId(leads[0].id);
    }
  }, [leads]);

  // Sync edits to currently selected student details
  useEffect(() => {
    if (selectedLead) {
      setEditLeadName(selectedLead.name || '');
      setEditLeadPhone(selectedLead.phone || '');
      setEditLeadEmail(selectedLead.email || '');
      setEditLeadCourse(selectedLead.interestedCourse || '');
      setEditLeadCity(selectedLead.city || '');
      setEditLeadQualification(selectedLead.qualification || '');
      setEditLeadRespTime(String(selectedLead.responseTimeMinutes ?? 12));
      setEditLeadFeedback(String(selectedLead.feedbackScore ?? 5));
      setCallStatusUpdate(selectedLead.status || 'Interested');
    }
    setAssistDraft('');
  }, [selectedLeadId]);

  const handleLeadSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    setIsSavingLeadDetails(true);
    try {
      await onLeadUpdate(selectedLead.id, {
        name: editLeadName,
        phone: editLeadPhone,
        email: editLeadEmail,
        interestedCourse: editLeadCourse,
        city: editLeadCity,
        qualification: editLeadQualification,
        responseTimeMinutes: Number(editLeadRespTime),
        feedbackScore: Number(editLeadFeedback),
        author: "Priya Sharma (counselor)"
      });
      alert("Student capture and performance logs updated successfully in CRM database!");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingLeadDetails(false);
    }
  };

  const handleGenerateAIAssignmentMsg = async () => {
    if (!selectedLead) return;
    setIsGeneratingAssist(true);
    setAssistDraft('');
    try {
      const response = await fetch('/api/counselor/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId: selectedLead.id })
      });
      const data = await response.json();
      setAssistDraft(data.assistance);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAssist(false);
    }
  };

  const handleStatusChange = async (leadId: string, nextStatus: LeadStatus) => {
    await onLeadUpdate(leadId, { status: nextStatus, author: "Priya Sharma (counselor)" });
  };

  const handleLevelFieldUpdate = async (field: keyof Lead, value: any) => {
    if (!selectedLead) return;
    await onLeadUpdate(selectedLead.id, { [field]: value });
  };

  const handleDirectIntakeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intakeName.trim() || !intakePhone.trim()) {
      alert("Please enter Name and Phone.");
      return;
    }
    try {
      await onLeadCapture({
        name: intakeName,
        email: intakeEmail,
        phone: intakePhone,
        city: intakeCity,
        qualification: intakeQualification,
        interestedCourse: intakeCourse,
        source: intakeSource,
        feedbackScore: Number(intakeFeedback),
        responseTimeMinutes: Number(intakeResponseTime)
      });
      setShowDirectIntake(false);
      // Reset state
      setIntakeName('');
      setIntakeEmail('');
      setIntakePhone('');
      alert(`Client "${intakeName}" saved. Lead allocated to Counselor.`);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCounselorSave = async (counselorId: string) => {
    try {
      await onCounselorUpdate(counselorId, {
        averageResponseTime: Number(cselRespTime),
        rating: Number(cselRating),
        status: cselStatus
      });
      setEditingCounselorId(null);
      alert("Counselor performance metrics scaled successfully.");
    } catch (err) {
      console.error(err);
    }
  };

  const handleTriggerPostgresSync = () => {
    setIsSyncingPostgres(true);
    setTimeout(() => {
      setIsSyncingPostgres(false);
      alert(`PostgreSQL Sync Successful! Synced ${leads.length} leads and ${counselors.length} counselors to target PG relational schema tables.`);
    }, 1500);
  };

  const fetchWhatsAppApiBuffer = async () => {
    setIsFetchingBuffer(true);
    try {
      const res = await fetch('/api/meta/whatsapp-api-buffer');
      if (res.ok) {
        const data = await res.json();
        setWhatsappApiBuffer(data.buffer || []);
      }
    } catch (err) {
      console.error("Error fetching WhatsApp buffer", err);
    } finally {
      setIsFetchingBuffer(false);
    }
  };

  const handlePushMessageToBuffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bufferStudentName.trim() || !bufferPhone.trim() || !bufferMessage.trim()) {
      alert("Please fill in Student Name, Phone, and Inquiry Message.");
      return;
    }
    setIsPushingBuffer(true);
    try {
      const res = await fetch('/api/meta/whatsapp-api-buffer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: bufferStudentName,
          phoneNumber: bufferPhone,
          chatMessage: bufferMessage,
          courseOfInterest: bufferCourse
        })
      });
      if (res.ok) {
        const data = await res.json();
        alert(`Success! Message enqueued onto Meta's pending API Cloud buffer.\n\nStudent: ${bufferStudentName}\nEnqueued message: "${bufferMessage}"\n\n🟢 The Polling Worker is active on the server and will poll this message in its next loop, or click "Force Poll & Run Worker Now" to trigger it immediately!`);
        setBufferMessage('');
        await fetchWhatsAppApiBuffer();
      } else {
        const errData = await res.json();
        alert(errData.error || "Failed to push message into Meta's pending API Cloud buffer.");
      }
    } catch (err) {
      console.error(err);
      alert("Error enqueuing message into Meta API buffer.");
    } finally {
      setIsPushingBuffer(false);
    }
  };

  const handleRunPollerWorkerNow = async () => {
    setIsTriggeringPoll(true);
    try {
      const res = await fetch('/api/meta/whatsapp-api-buffer/trigger-poll', {
        method: 'POST'
      });
      if (res.ok) {
        const data = await res.json();
        if (data.processed) {
          alert(`🎯 Background Polling Worker executed successfully!\n\n• Pulled Lead: ${data.lead.name}\n• Contact: ${data.lead.phone}\n• Routed To: ${data.counselorName}\n\n🤖 Automated welcome template has been dispatched via the Bot!`);
          
          if (leads.length > 0) {
            await onLeadUpdate(leads[0].id, {});
          }
          await fetchWhatsAppApiBuffer();
        } else {
          alert(`Background poller finished successfully, but details report:\n\n"${data.reason}"\n\nEnqueued some simulated messages above first, then click Trigger!`);
        }
      } else {
        alert("Failed to activate background poller pass.");
      }
    } catch (err) {
      console.error(err);
      alert("Error triggering poller worker run.");
    } finally {
      setIsTriggeringPoll(false);
    }
  };

  useEffect(() => {
    fetchWhatsAppApiBuffer();
  }, [simTab]);

  const handleTriggerMetaWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!metaStudentName.trim() || !metaPhone.trim()) {
      alert("Please fill in Student Name and Phone Number.");
      return;
    }
    setIsSendingMeta(true);
    try {
      const res = await fetch('/api/meta/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: metaPlatform,
          studentName: metaStudentName,
          phoneNumber: metaPhone,
          chatMessage: metaMessage,
          courseOfInterest: metaCourse
        })
      });
      if (res.ok) {
        const data = await res.json();
        alert(`Meta Integration Active!\n\nPlatform: ${metaPlatform.toUpperCase()}\nInquiry Stream: "${metaMessage}"\nAllocated Counselor: ${data.counselorName || 'Adviser Center'}\n\n🤖 The F-Tech bot automatically responded on this channel! Check the leading CRM entries.`);
        
        // Propagate state instantly by triggering callback
        if (leads.length > 0) {
          await onLeadUpdate(leads[0].id, { updatedAt: new Date().toISOString() });
        }
      } else {
        alert("Failed to reach Meta webhook receiver.");
      }
    } catch (err) {
      console.error(err);
      alert("Error triggering webhook connection.");
    } finally {
      setIsSendingMeta(false);
    }
  };

  const submitManualNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !manualNote.trim()) return;
    await onAddActivity(selectedLead.id, {
      type: 'note',
      title: 'Counselor Call Note Logged',
      content: manualNote,
      author: 'Priya Sharma (counselor)'
    });
    setManualNote('');
  };

  const handleLogCallSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    setIsLoggingCall(true);
    try {
      const res = await fetch(`/api/leads/${selectedLead.id}/calls`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          duration: callDuration,
          outcome: callOutcome,
          notes: callNotes,
          statusUpdate: callStatusUpdate
        })
      });

      if (res.ok) {
        setCallNotes('');
        // Trigger a refresh of the database state representation
        await onLeadUpdate(selectedLead.id, {});
      } else {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to save call log session.');
      }
    } catch (error) {
      console.error('Error saving call log', error);
      alert('Internal error recording call log session.');
    } finally {
      setIsLoggingCall(false);
    }
  };

  const handleScheduleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    try {
      await onBookDemo({
        leadId: selectedLead.id,
        date: demoDate,
        slot: demoSlot,
        course: selectedLead.interestedCourse
      });
      alert(`Demo booking completed! Simulated Google Calendar invite sent to ${selectedLead.email}. Meet Link created.`);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;
    try {
      await onProcessPayment({
        leadId: selectedLead.id,
        amount: Number(payAmount),
        method: payMethod,
        planType: payPlan
      });
      alert(`Admission processed! Generated Student ID successfully for ${selectedLead.name}. Student was placed in the portal workspace.`);
    } catch (err) {
      console.error(err);
    }
  };

  // Filters logic
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          l.phone.includes(searchQuery) ||
                          l.interestedCourse.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || l.status === statusFilter;
    const matchesScore = scoreFilter === 'All' || l.scoreCategory === scoreFilter;

    return matchesSearch && matchesStatus && matchesScore;
  });

  return (
    <div id="crm-dashboard-root" className="space-y-6">
      {/* Top micro summary stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-lg text-white hover:bg-white/10 transition-all duration-300">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-350">Total Leads</p>
            <p className="text-2xl font-black text-white">{leads.length}</p>
          </div>
          <div className="p-2.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-lg text-white hover:bg-white/10 transition-all duration-300">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-350">Hot Scorers</p>
            <p className="text-2xl font-black text-rose-455">{leads.filter(l => l.scoreCategory === 'Hot').length}</p>
          </div>
          <div className="p-2.5 bg-rose-500/10 text-rose-450 border border-rose-500/20 rounded-xl">
            <Zap className="w-5 h-5 inline" />
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-lg text-white hover:bg-white/10 transition-all duration-300">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-350">Enrolled Students</p>
            <p className="text-2xl font-black text-emerald-455">{leads.filter(l => l.status === 'Enrolled').length}</p>
          </div>
          <div className="p-2.5 bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 rounded-xl">
            <CheckCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-lg text-white hover:bg-white/10 transition-all duration-300">
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-350">Average Rate</p>
            <p className="text-2xl font-black text-white">
              {leads.length > 0 ? Math.round((leads.filter(l => l.status === 'Enrolled').length / leads.length) * 100) : 0}%
            </p>
          </div>
          <div className="p-2.5 bg-white/5 text-slate-300 border border-white/10 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Counselor Roster Performance & Quick Editing Dashboard */}
      <div className="bg-gradient-to-br from-slate-900/90 to-indigo-950/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-3">
          <div>
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-indigo-400 flex items-center gap-1.5">
              <Award className="w-4 h-4" /> CRM Representative Roster & Flow Balancing
            </h4>
            <p className="text-[11px] text-slate-400">Click any advisor below to update their active status, client feedback, or response time metrics.</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => setShowDirectIntake(!showDirectIntake)}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-[1.01] active:scale-100 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              <PlusCircle className="w-4 h-4" /> 🆕 Direct Client Intake
            </button>
            <button
              onClick={onResetDb}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl text-xs font-medium font-mono transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-pulse" /> Re-Seed DB
            </button>
          </div>
        </div>

        {/* Counselor List Roster Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {counselors.map((c) => {
            const isEditing = editingCounselorId === c.id;
            return (
              <div
                key={c.id}
                className={`p-3 rounded-xl border transition-all ${
                  isEditing 
                    ? 'bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-550' 
                    : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                }`}
              >
                {!isEditing ? (
                  <div className="flex items-start justify-between cursor-pointer" onClick={() => {
                    setEditingCounselorId(c.id);
                    setCselRespTime(c.averageResponseTime || 12);
                    setCselRating(c.rating || 4.7);
                    setCselStatus(c.status);
                  }}>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs text-white pb-0.5">{c.name}</span>
                        <span className={`w-2 h-2 rounded-full ${c.status === 'Active' ? 'bg-emerald-450' : 'bg-red-450'}`} title={c.status} />
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">ID: {c.id} • {c.email}</p>
                      <div className="flex items-center gap-3 text-[10px] text-slate-300 pt-1.5">
                        <span className="flex items-center gap-0.5"><Clock className="w-3 h-3 text-indigo-400" /> <b>{c.averageResponseTime || 12}m</b> resp</span>
                        <span className="text-amber-400">★ <b>{c.rating}</b></span>
                      </div>
                    </div>
                    <div className="text-right text-[10px] font-mono shrink-0">
                      <p className="text-white font-extrabold">{c.leadsCount}</p>
                      <p className="text-slate-500">Leads</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-indigo-300">Editing {c.name}</p>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      <div>
                        <label className="text-slate-450 font-bold block mb-0.5">RESP MIN</label>
                        <input
                          type="number"
                          value={cselRespTime}
                          onChange={(e) => setCselRespTime(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-white/10 text-white rounded p-1 font-semibold focus:outline-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-slate-450 font-bold block mb-0.5">RATING</label>
                        <input
                          type="number"
                          step="0.1"
                          max="5"
                          value={cselRating}
                          onChange={(e) => setCselRating(Number(e.target.value))}
                          className="w-full bg-slate-950 border border-white/10 text-white rounded p-1 font-semibold focus:outline-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-slate-450 font-bold block mb-0.5">QUEUE</label>
                        <select
                          value={cselStatus}
                          onChange={(e) => setCselStatus(e.target.value as 'Active' | 'Inactive')}
                          className="w-full bg-slate-950 border border-white/10 text-slate-200 rounded p-1 font-semibold focus:outline-indigo-500"
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-1.5 justify-end">
                      <button
                        onClick={() => setEditingCounselorId(null)}
                        className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 rounded font-semibold transition"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleCounselorSave(c.id)}
                        className="px-2.5 py-0.5 bg-indigo-600 hover:bg-indigo-500 text-[10px] text-white rounded font-bold transition"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Expandable Manual Client Intake Form */}
        <AnimatePresence>
          {showDirectIntake && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4 overflow-hidden"
            >
              <form onSubmit={handleDirectIntakeSubmit} className="space-y-3">
                <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-1">
                  <h5 className="text-xs font-bold text-white">📋 Inbound Intake: Record New Student Details</h5>
                  <button
                    type="button"
                    onClick={() => setShowDirectIntake(false)}
                    className="text-slate-400 hover:text-white text-xs cursor-pointer"
                  >
                    Close [x]
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sen"
                      value={intakeName}
                      onChange={(e) => setIntakeName(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Phone Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="+91-98765-43210"
                      value={intakePhone}
                      onChange={(e) => setIntakePhone(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="rahul.sen@gmail.com"
                      value={intakeEmail}
                      onChange={(e) => setIntakeEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Delhi Sub-City</label>
                    <input
                      type="text"
                      placeholder="Kamla Nagar, Delhi"
                      value={intakeCity}
                      onChange={(e) => setIntakeCity(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Qualification</label>
                    <select
                      value={intakeQualification}
                      onChange={(e) => setIntakeQualification(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold cursor-pointer"
                    >
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Graduate">Graduate</option>
                      <option value="Post-Graduate">Post-Graduate</option>
                      <option value="Working Professional">Working Professional</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Interested Course</label>
                    <select
                      value={intakeCourse}
                      onChange={(e) => setIntakeCourse(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold cursor-pointer"
                    >
                      <option value="Data Analyst">Data Analyst</option>
                      <option value="Data Science with AI">Data Science with AI</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Web Designing">Web Designing</option>
                      <option value="Graphic Designing">Graphic Designing</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Advising Response Time (mins)</label>
                    <input
                      type="number"
                      value={intakeResponseTime}
                      onChange={(e) => setIntakeResponseTime(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Initial Channel Source</label>
                    <select
                      value={intakeSource}
                      onChange={(e) => setIntakeSource(e.target.value)}
                      className="w-full bg-slate-950 border border-white/15 text-white rounded-lg p-2 focus:outline-indigo-500 font-semibold cursor-pointer"
                    >
                      <option value="Direct Walk-in">Direct Walk-in</option>
                      <option value="WhatsApp Campaign">WhatsApp Enquiry</option>
                      <option value="Google Search / SEO">Google Search / SEO</option>
                      <option value="Instagram Lead Ads">Instagram Lead Ads</option>
                      <option value="Newspaper Flyer">Newspaper Flyer</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-1.5">
                  <button
                    type="button"
                    onClick={() => setShowDirectIntake(false)}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition"
                  >
                    Admit Customer & Trigger Routing
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Automated Workload & Performance Lead Allocation Engine Control Center */}
      <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
        {/* Glow vector backdrops */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-white/5 pb-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 px-1.5 bg-sky-500/10 border border-sky-500/20 rounded text-sky-400 text-[10px] font-black uppercase tracking-widest font-mono">
                Admissions AI
              </span>
              <h3 className="text-sm font-extrabold text-white tracking-tight flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-sky-400" /> Automated Smart Lead Assignment Core
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
              Dynamically routes student enquiries based on active representative pipeline densities and historical conversion performance metrics.
            </p>
          </div>

          {/* Allocation Toggle Control Buttons */}
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/15 shrink-0 self-stretch sm:self-auto">
            <button
              onClick={() => handleToggleRoutingStrategy('smart')}
              disabled={isUpdatingStrategy}
              type="button"
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                routingStrategy === 'smart'
                  ? 'bg-gradient-to-r from-sky-600 to-sky-550 border border-sky-400/20 text-white shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 animate-pulse" /> Smart Balancer
            </button>
            <button
              onClick={() => handleToggleRoutingStrategy('round-robin')}
              disabled={isUpdatingStrategy}
              type="button"
              className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                routingStrategy === 'round-robin'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-550 border border-amber-400/20 text-white shadow-md font-black'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" /> Round Robin
            </button>
          </div>
        </div>

        {/* Dynamic Suitability Score Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 relative z-10">
          {counselors.filter(c => c.status === 'Active').map((c) => {
            const suite = suitabilityScores.find(s => s.id === c.id);
            const isHighest = suitabilityScores.length > 0 && 
              suitabilityScores.every(s => !suite || suite.compositeScore >= s.compositeScore);

            // Active unassigned count specifically for representative
            const cActiveWorkload = leads.filter(l => l.counselorId === c.id && l.status !== 'Enrolled' && l.status !== 'Lost').length;
            const cTotalAssigned = leads.filter(l => l.counselorId === c.id).length;
            const cEnrolledCount = leads.filter(l => l.counselorId === c.id && l.status === 'Enrolled').length;
            const cConvRate = cTotalAssigned > 0 ? Math.round((cEnrolledCount / cTotalAssigned) * 100) : 0;

            return (
              <div
                key={c.id}
                className={`p-4 rounded-xl border relative transition-all duration-300 ${
                  isHighest && routingStrategy === 'smart'
                    ? 'bg-sky-500/5 border-sky-400/40 ring-1 ring-sky-400/20 shadow-[0_0_15px_rgba(56,189,248,0.08)]'
                    : 'bg-white/5 border-white/5'
                }`}
              >
                {/* Next In-Line priority identifier badge */}
                {isHighest && routingStrategy === 'smart' && (
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[8px] font-black uppercase tracking-wider rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-405 rounded-full animate-ping" /> NEXT TARGET
                  </span>
                )}

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg ${isHighest && routingStrategy === 'smart' ? 'bg-sky-600/30 text-sky-405' : 'bg-white/5 text-slate-400'}`}>
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white leading-none">{c.name}</h4>
                      <p className="text-[9px] text-slate-400 mt-0.5 font-mono">{c.email}</p>
                    </div>
                  </div>

                  {/* Multi-criteria parameters stack */}
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-white/5 pt-2.5 text-[10px]">
                    <div>
                      <span className="text-slate-400 block mb-0.5">Active Workload</span>
                      <span className="font-extrabold text-white flex items-center gap-1 font-mono">
                        {cActiveWorkload} leads
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          cActiveWorkload <= 2 ? 'bg-emerald-400' :
                          cActiveWorkload <= 5 ? 'bg-amber-400' : 'bg-rose-450'
                        }`} />
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-0.5">Enroll Ratio</span>
                      <span className="font-extrabold text-white font-mono">{cConvRate}% Rate</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-0.5">Avg Response</span>
                      <span className="font-extrabold text-white font-mono">{c.averageResponseTime || 12}m</span>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-0.5">Advisor Rating</span>
                      <span className="font-extrabold text-amber-400 font-mono">★ {c.rating}</span>
                    </div>
                  </div>

                  {/* Suitability Score bar */}
                  {routingStrategy === 'smart' && (
                    <div className="border-t border-white/5 pt-2 space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="text-slate-400">Dynamic Score Rank</span>
                        <span className="text-sky-300 font-bold">{suite?.compositeScore || Math.round((c.rating * 12 + cConvRate * 0.6 + Math.max(0, 60 - (c.averageResponseTime || 12)) * 0.35 - cActiveWorkload * 3.5) * 10) / 10} pts</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                            isHighest ? 'from-sky-500 to-emerald-400' : 'from-slate-700 to-slate-500'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(10, (((suite?.compositeScore || 40)) / 110) * 100))}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Distributor Active Bar */}
        <div className="bg-slate-950/65 rounded-xl p-4 border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <p className="text-xs text-white font-extrabold flex items-center gap-1.5">
              💡 Live Auto-Distribution Pipeline Action
            </p>
            <p className="text-[10px] text-slate-450 max-w-xl">
              There are currently <span className="text-sky-300 font-extrabold">{leads.filter(l => !l.counselorId).length} unallocated student inquiries</span> in the CRM admissions pipeline queue. Directly trigger the automated dispatcher.
            </p>
          </div>

          <div className="shrink-0 self-stretch md:self-auto">
            <button
              onClick={handleBulkAutoAssign}
              disabled={isAutoAssigning || leads.filter(l => !l.counselorId).length === 0}
              type="button"
              className="w-full md:w-auto px-5 py-2.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-550 hover:to-blue-500 text-white rounded-xl text-xs font-black transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-30"
            >
              {isAutoAssigning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Distributing...
                </>
              ) : (
                <>
                  ⚡ Bulk Auto-Assign Unallocated ({leads.filter(l => !l.counselorId).length})
                </>
              )}
            </button>
          </div>
        </div>

        {autoAssignResult && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-300 text-[11px] font-mono flex items-center gap-2 animate-pulse">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{autoAssignResult}</span>
          </div>
        )}
      </div>

      {/* Main split work dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left lists and searches - takes 2 cols */}
        <div className="xl:col-span-2 space-y-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl space-y-4">
            {/* Search Header row */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Query student name, phone or class..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs border border-white/10 bg-white/5 text-white placeholder-slate-400 rounded-xl pl-9 pr-4 py-2.5 focus:outline-sky-500 focus:bg-white/10 font-medium transition-all"
                />
              </div>

              <div className="flex gap-2.5">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-xs border border-white/10 rounded-xl px-3 py-2 bg-slate-900 text-slate-205 focus:outline-sky-550 focus:border-sky-550 transition-colors cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  {statusOptions.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>

                <select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  className="text-xs border border-white/10 rounded-xl px-3 py-2 bg-slate-900 text-slate-205 focus:outline-sky-550 focus:border-sky-550 transition-colors cursor-pointer"
                >
                  <option value="All">All Leads Tiers</option>
                  <option value="Hot">🔥 Hot leads</option>
                  <option value="Warm">⚡ Warm leads</option>
                  <option value="Cold">❄️ Cold leads</option>
                </select>

                <div className="flex bg-white/5 p-0.5 rounded-xl border border-white/10 shrink-0">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg cursor-pointer transition ${viewMode === 'list' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    List
                  </button>
                  <button
                    onClick={() => setViewMode('kanban')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg cursor-pointer transition ${viewMode === 'kanban' ? 'bg-sky-600/80 border border-sky-500/25 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
                  >
                    Pipeline
                  </button>
                </div>
              </div>
            </div>

            {/* List View Container */}
            {viewMode === 'list' ? (
              <div className="overflow-x-auto border border-white/10 rounded-xl bg-white/0">
                <table className="w-full text-xs text-left">
                  <thead className="bg-white/5 text-slate-300 font-bold uppercase tracking-wider border-b border-white/10">
                    <tr>
                      <th className="px-4 py-3">Lead Details</th>
                      <th className="px-4 py-3">Score & Category</th>
                      <th className="px-4 py-3">Assigned CRM Status</th>
                      <th className="px-4 py-3">Course & Source</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-medium text-slate-300">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-10 text-slate-550">
                          No leads matching specified filtration parameters. Register a new student testing the Bot widget.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((l) => (
                        <tr
                          key={l.id}
                          onClick={() => setSelectedLeadId(l.id)}
                          className={`hover:bg-white/5 cursor-pointer transition-colors ${selectedLeadId === l.id ? 'bg-indigo-600/20 border-l-2 border-indigo-500 text-white' : ''}`}
                        >
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-slate-100">{l.name}</p>
                            <p className="text-[10px] text-slate-400">{l.phone} • {l.city}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              l.scoreCategory === 'Hot' ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20' :
                              l.scoreCategory === 'Warm' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/20' :
                              'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20'
                            }`}>
                              {l.scoreCategory === 'Hot' ? '🔥' : l.scoreCategory === 'Warm' ? '⚡' : '❄️'} {l.score} Pts - {l.scoreCategory}
                            </span>
                            <p className="text-[9px] text-slate-450 font-mono mt-0.5">{l.qualification}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              value={l.status}
                              onClick={(e) => e.stopPropagation()} // block row selection click
                              onChange={(e) => handleStatusChange(l.id, e.target.value as LeadStatus)}
                              className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-white/10 bg-slate-900 text-slate-200 cursor-pointer ${
                                l.status === 'Enrolled' ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300' :
                                l.status === 'Demo Scheduled' ? 'bg-indigo-950/80 border border-indigo-500/30 text-indigo-300' :
                                l.status === 'Lost' ? 'bg-rose-950/80 border border-rose-500/30 text-rose-300' :
                                'bg-slate-900 border-white/10 hover:border-white/20'
                              }`}
                            >
                              {statusOptions.map(st => (
                                <option key={st} value={st}>{st}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="text-slate-200 leading-none">{l.interestedCourse}</p>
                            <p className="text-[10px] text-slate-450 mt-1 uppercase font-mono">{l.source}</p>
                          </td>
                          <td className="px-4 py-3.5 text-right font-semibold" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => setSelectedLeadId(l.id)}
                              className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline px-2 py-1 rounded cursor-pointer"
                            >
                              Select Details
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Kanban board view */
              <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x h-[420px]">
                {statusOptions.slice(0, 5).concat(['Admission Pending', 'Enrolled', 'Lost']).map((status) => {
                  const columnLeads = filteredLeads.filter(l => l.status === status);
                  return (
                    <div
                      key={status}
                      className="w-64 bg-white/5 border border-white/10 rounded-2xl p-3 shrink-0 flex flex-col snap-start backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                        <span className="text-xs font-bold text-slate-100">{status}</span>
                        <span className="text-[10px] bg-white/10 text-slate-300 px-2 py-0.5 rounded-full font-bold">
                          {columnLeads.length}
                        </span>
                      </div>

                      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                        {columnLeads.map(l => (
                          <div
                            key={l.id}
                            onClick={() => setSelectedLeadId(l.id)}
                            className={`p-3 bg-white/5 backdrop-blur-md border border-white/15 rounded-xl hover:border-indigo-400 cursor-pointer transition-all duration-300 ${selectedLeadId === l.id ? 'bg-indigo-600/30 ring-1 ring-indigo-550 border-indigo-400 shadow-md' : ''}`}
                          >
                            <p className="font-bold text-white text-xs leading-none">{l.name}</p>
                            <p className="text-[10px] text-slate-400 mt-1.5">{l.interestedCourse}</p>
                            <div className="mt-2.5 flex items-center justify-between">
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                l.scoreCategory === 'Hot' ? 'bg-rose-500/20 text-rose-350' : 'bg-slate-800 text-slate-350'
                              }`}>
                                {l.scoreCategory} ({l.score})
                              </span>
                              <span className="text-[9px] font-mono text-slate-400 uppercase">{l.source}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Triple Simulation Suite: Webhooks, PostgreSQL Database, and Meta API Gateway (WhatsApp, FB, IG) */}
          <div className="bg-white/5 backdrop-blur-xl text-slate-200 rounded-2xl border border-white/10 shadow-lg overflow-hidden">
            {/* Tab Switches header */}
            <div className="flex bg-white/5 border-b border-white/10 p-1">
              <button
                onClick={() => setSimTab('audit')}
                className={`flex-1 py-2 text-[10.5px] font-bold rounded-xl transition cursor-pointer ${simTab === 'audit' ? 'bg-sky-600/30 text-white border border-sky-500/20' : 'text-slate-400 hover:text-white'}`}
              >
                📬 Live Webhooks (n8n)
              </button>
              <button
                onClick={() => setSimTab('pipeline')}
                className={`flex-1 py-2 text-[10.5px] font-bold rounded-xl transition cursor-pointer ${simTab === 'pipeline' ? 'bg-sky-600/30 text-white border border-sky-500/20' : 'text-slate-400 hover:text-white'}`}
              >
                🐘 Pg & FastAPI
              </button>
              <button
                onClick={() => setSimTab('meta')}
                className={`flex-1 py-2 text-[10.5px] font-bold rounded-xl transition cursor-pointer ${simTab === 'meta' ? 'bg-sky-600/30 text-white border border-sky-500/20' : 'text-slate-400 hover:text-white'}`}
              >
                ⚡ Meta APIs (WA/FB/IG)
              </button>
            </div>

            <div className="p-4 space-y-4">
              {simTab === 'audit' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs tracking-wider uppercase text-sky-400 font-bold flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-sky-400" /> Live Webhook & Campaign Audit Logs (N8N Simulated Queue)
                    </h4>
                    <span className="w-2 h-2 rounded-full bg-emerald-450 animate-ping" />
                  </div>
                  <div className="space-y-2.5 font-mono text-xs">
                    {systemLogs.slice(0, 4).map((log, index) => (
                      <div key={log.id || index} className="p-2 bg-slate-950/60 rounded border border-white/5 flex justify-between items-start text-[11px]">
                        <div>
                          <span className="text-sky-300 font-bold">✉️ [{log.title}]</span>
                          <p className="text-slate-400 mt-0.5">{log.detail}</p>
                        </div>
                        <span className="text-slate-600 shrink-0 font-medium">{new Date(log.timestamp).toLocaleTimeString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {simTab === 'pipeline' && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                    <div>
                      <h4 className="text-xs tracking-wider uppercase text-sky-400 font-bold flex items-center gap-1.5">
                        🐘 PostgreSQL Pg-Pool & FastAPI Router Engine
                      </h4>
                      <p className="text-[10px] text-slate-400 font-sans">Translates local state queries to relational analytic partitions.</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-500/10 text-emerald-350 border border-emerald-500/20 px-1.5 py-0.5 rounded-full font-extrabold">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> PG: Connected
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] bg-sky-500/10 text-sky-350 border border-sky-500/20 px-1.5 py-0.5 rounded-full font-extrabold">
                        <span className="w-1.5 h-1.5 bg-sky-450 rounded-full animate-pulse" /> FastAPI: Active
                      </span>
                    </div>
                  </div>

                  {/* Schema tables choices selector */}
                  <div className="flex gap-1 bg-slate-950/60 p-0.5 border border-white/5 rounded-lg text-[10px]">
                    <button
                      onClick={() => setSelectedSchemaTable('leads')}
                      className={`flex-1 py-1 font-bold rounded ${selectedSchemaTable === 'leads' ? 'bg-white/10 text-white' : 'text-slate-400'}`}
                    >
                      Leads Table DDL
                    </button>
                    <button
                      onClick={() => setSelectedSchemaTable('counselors')}
                      className={`flex-1 py-1 font-bold rounded ${selectedSchemaTable === 'counselors' ? 'bg-white/10 text-white' : 'text-slate-400'}`}
                    >
                      Counselor DDL
                    </button>
                    <button
                      onClick={() => setSelectedSchemaTable('call_logs')}
                      className={`flex-1 py-1 font-bold rounded ${selectedSchemaTable === 'call_logs' ? 'bg-white/10 text-white' : 'text-slate-400'}`}
                    >
                      Call Logs DDL
                    </button>
                    <button
                      onClick={() => setSelectedSchemaTable('api_endpoints')}
                      className={`flex-1 py-1 font-bold rounded ${selectedSchemaTable === 'api_endpoints' ? 'bg-white/10 text-white' : 'text-slate-400'}`}
                    >
                      FastAPI Python Router
                    </button>
                  </div>

                  {/* Schema preview container */}
                  <div className="bg-slate-950 p-3 rounded-lg border border-white/5 text-[11px] font-mono whitespace-pre text-sky-300 max-h-40 overflow-y-auto leading-relaxed">
                    {selectedSchemaTable === 'leads' && (
`-- PostgreSQL schema partition representing F-Tech Admissions leads
CREATE TABLE public.leads (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20) NOT NULL,
    city VARCHAR(100) DEFAULT 'Delhi NCR',
    qualification VARCHAR(50) DEFAULT 'Graduate',
    interested_course VARCHAR(120) NOT NULL,
    source VARCHAR(50) DEFAULT 'Direct Intake',
    status VARCHAR(30) DEFAULT 'New Lead',
    score INT DEFAULT 15,
    counselor_id VARCHAR(50) REFERENCES public.counselors(id),
    feedback_score INT CHECK(feedback_score BETWEEN 1 AND 5),
    response_time_minutes INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
                    )}

                    {selectedSchemaTable === 'counselors' && (
`-- SQL schema defining counselor load metrics triggers
CREATE TABLE public.counselors (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    status VARCHAR(20) DEFAULT 'Active',
    leads_count INT DEFAULT 0,
    rating NUMERIC(3, 2) DEFAULT 4.75,
    average_response_time INT DEFAULT 12,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
                    )}

                    {selectedSchemaTable === 'call_logs' && (
`-- SQL schema matching representative outbound calling metrics
CREATE TABLE public.call_logs (
    id VARCHAR(50) PRIMARY KEY,
    lead_id VARCHAR(50) REFERENCES public.leads(id) ON DELETE CASCADE,
    counselor_id VARCHAR(50) REFERENCES public.counselors(id) ON DELETE SET NULL,
    duration_seconds INT NOT NULL,
    outcome VARCHAR(80) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
                    )}

                    {selectedSchemaTable === 'api_endpoints' && (
`# FastAPI uvicorn worker parsing dynamic counseling parameters
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models, schemas

app = FastAPI(title="F-Tech performance Analytics")

@app.get("/api/v1/analytics/counselor/{counselor_id}")
async def fetch_advisor_metrics(counselor_id: str, db: Session = Depends(get_db)):
    advisor = db.query(models.Counselor).filter_by(id=counselor_id).first()
    if not advisor:
        raise HTTPException(status_code=404, detail="Advisor not found")
    
    # Aggregate student feedback and live response time matrices
    leads_stats = db.query(models.Lead).filter_by(counselor_id=counselor_id).all()
    satisfaction = sum(l.feedback_score for l in leads_stats if l.feedback_score) / len(leads_stats)
    
    return {
        "id": advisor.id,
        "name": advisor.name,
        "feedback_avg": round(satisfaction, 2),
        "total_assigned": len(leads_stats),
        "avg_response_time": advisor.average_response_time
    }`
                    )}
                  </div>

                  <button
                    onClick={handleTriggerPostgresSync}
                    disabled={isSyncingPostgres}
                    className="w-full py-2 bg-sky-650/40 hover:bg-sky-600 cursor-pointer border border-sky-500/20 hover:border-sky-500 rounded-xl text-xs font-bold text-white transition flex items-center justify-center gap-1.5 disabled:opacity-55"
                  >
                    ⚡ {isSyncingPostgres ? "Streaming Relational Packets..." : "Synchronize PostgreSQL Shards & FastAPI"}
                  </button>
                </div>
              )}

              {simTab === 'meta' && (
                <div className="space-y-4">
                  {/* Master Header with Status Indicator */}
                  <div className="border-b border-white/5 pb-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className="text-xs tracking-wider uppercase text-sky-400 font-extrabold flex items-center gap-1.5">
                        <MessageSquare className="text-emerald-400 w-4 h-4" /> Meta Webhook & Polling Worker Center
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] rounded-full font-bold border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Worker Polling (Active, 15s)
                        </span>
                        <span className="px-2 py-0.5 bg-sky-500/10 text-sky-400 text-[9px] rounded font-mono border border-sky-500/20">
                          Gateway: 7838535363
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                      This module simulates Meta’s API Cloud infrastructure. It registers instant webhooks, hosts a pending WhatsApp API incoming message queue, has an active background polling worker, and fires automated bot actions!
                    </p>
                  </div>

                  {/* Two Column Layout for Sandbox Modes */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Left side: Inbound Webhooks Sandbox */}
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-3.5">
                      <div>
                        <span className="text-[10px] uppercase font-extrabold text-amber-400 tracking-wider font-mono">Mode A: Webhook Push API</span>
                        <h5 className="text-xs font-bold text-white mt-0.5">Instant Push Simulation</h5>
                        <p className="text-[9px] text-slate-400 leading-snug">Simulates immediate server-to-server webhook callbacks. Directly assigns high-fidelity priority score and fires auto-welcome templates.</p>
                      </div>

                      <form onSubmit={handleTriggerMetaWebhook} className="space-y-2.5 text-[11px]">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-slate-400 block mb-0.5 font-bold">Student Name</label>
                            <input
                              type="text"
                              value={metaStudentName}
                              onChange={(e) => setMetaStudentName(e.target.value)}
                              className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-sky-500 text-slate-200 text-xs font-medium"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-0.5 font-bold">Phone (WhatsApp ID)</label>
                            <input
                              type="text"
                              value={metaPhone}
                              onChange={(e) => setMetaPhone(e.target.value)}
                              className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-sky-500 text-slate-200 text-xs font-mono"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-slate-400 block mb-0.5 font-bold">Platform Gateway</label>
                            <select
                              value={metaPlatform}
                              onChange={(e: any) => setMetaPlatform(e.target.value)}
                              className="w-full bg-slate-900 border border-white/10 rounded px-1.5 py-1 focus:outline-none focus:border-sky-500 text-slate-200 text-[10px] font-semibold"
                            >
                              <option value="whatsapp">WhatsApp Meta (7838535363)</option>
                              <option value="instagram">Instagram Direct API</option>
                              <option value="facebook">Facebook Instapage Leads</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-slate-400 block mb-0.5 font-bold">Target Cohort</label>
                            <select
                              value={metaCourse}
                              onChange={(e: any) => setMetaCourse(e.target.value)}
                              className="w-full bg-slate-900 border border-white/10 rounded px-1.5 py-1 focus:outline-none focus:border-sky-500 text-slate-300 text-[10px] font-medium"
                            >
                              <option value="Data Science with AI">Data Science with AI</option>
                              <option value="Data Analyst">Data Analyst</option>
                              <option value="Digital Marketing">Digital Marketing</option>
                              <option value="Full Stack Developer">Full Stack Developer</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="text-slate-400 block mb-0.5 font-bold">Customer Chat Message</label>
                          <textarea
                            value={metaMessage}
                            onChange={(e) => setMetaMessage(e.target.value)}
                            rows={2}
                            className="w-full bg-slate-950 border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-sky-500 text-slate-200 text-xs leading-normal"
                            placeholder="Type raw inquiry message..."
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSendingMeta}
                          className="w-full py-1.5 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 border border-sky-400/30 text-white rounded-lg text-xs font-black transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {isSendingMeta ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Fetching Inquiries & Spawning Bot Auto-Reply...
                            </>
                          ) : (
                            <>
                              🚀 Dispatch Live Webhook API Packet
                            </>
                          )}
                        </button>
                      </form>
                    </div>

                    {/* Right side: Background Worker & Cloud Server Buffer Queue */}
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-3.5">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-extrabold text-teal-400 tracking-wider font-mono">Mode B: Polling Background Worker</span>
                          <span className="text-[9px] text-teal-400 font-mono font-bold animate-pulse">Running</span>
                        </div>
                        <h5 className="text-xs font-bold text-white mt-0.5">WhatsApp Meta API Poll Queue</h5>
                        <p className="text-[9px] text-slate-400 leading-snug">Simulates background client polling of Meta Cloud API servers. Inquiries wait in the queue until the worker pulls them FIFO style.</p>
                      </div>

                      {/* Pending Inquiries Status Frame */}
                      <div className="bg-slate-950 p-2.5 rounded-lg border border-white/5 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">WhatsApp Cloud API Buffer ({whatsappApiBuffer.length})</span>
                          <button
                            type="button"
                            onClick={fetchWhatsAppApiBuffer}
                            disabled={isFetchingBuffer}
                            className="text-[9px] text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-0.5 cursor-pointer"
                          >
                            <RefreshCw className={`w-2.5 h-2.5 ${isFetchingBuffer ? 'animate-spin' : ''}`} /> Refresh API
                          </button>
                        </div>

                        {whatsappApiBuffer.length === 0 ? (
                          <div className="text-center py-4 bg-slate-900/40 rounded border border-dashed border-white/5">
                            <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                            <p className="text-[10px] text-emerald-400 font-bold">Cloud Buffer is Pure Clean!</p>
                            <p className="text-[8px] text-slate-500 mt-0.5">All WhatsApp client inputs were polled, matched dynamically into CRM, and greeted by the welcome bot.</p>
                          </div>
                        ) : (
                          <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                            {whatsappApiBuffer.map((msg: any) => (
                              <div key={msg.id} className="text-[9px] bg-sky-950/25 border border-sky-900/40 p-1.5 rounded flex flex-col gap-0.5 leading-snug">
                                <div className="flex justify-between items-center font-bold">
                                  <span className="text-sky-300 font-mono">{msg.studentName} ({msg.phoneNumber})</span>
                                  <span className="text-slate-400 text-[8px]">{msg.courseOfInterest}</span>
                                </div>
                                <p className="text-slate-200 italic font-medium">"{msg.chatMessage}"</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Interactive Queue Pusher form inside sandboxes */}
                      <form onSubmit={handlePushMessageToBuffer} className="space-y-2 text-[11px] border-t border-white/10 pt-3">
                        <p className="text-[9px] text-slate-300 font-bold">📬 Append Simulated Inquiry to Meta API Queue:</p>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={bufferStudentName}
                            onChange={(e) => setBufferStudentName(e.target.value)}
                            placeholder="Student Name"
                            className="bg-slate-950 border border-white/5 rounded px-2 py-1 text-slate-200 text-xs font-medium"
                            required
                          />
                          <input
                            type="text"
                            value={bufferPhone}
                            onChange={(e) => setBufferPhone(e.target.value)}
                            placeholder="Phone (WhatsApp ID)"
                            className="bg-slate-950 border border-white/5 rounded px-2 py-1 text-slate-200 text-xs font-mono"
                            required
                          />
                        </div>
                        <div className="flex gap-2">
                          <select
                            value={bufferCourse}
                            onChange={(e: any) => setBufferCourse(e.target.value)}
                            className="flex-1 bg-slate-900 border border-white/5 rounded px-1.5 py-1 text-slate-300 text-[10px] font-medium"
                          >
                            <option value="Data Science with AI">Data Science with AI</option>
                            <option value="Data Analyst">Data Analyst</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                          </select>
                          <input
                            type="text"
                            value={bufferMessage}
                            onChange={(e) => setBufferMessage(e.target.value)}
                            placeholder="Type customer question here..."
                            className="flex-[2] bg-slate-950 border border-white/5 rounded px-2 py-1 text-slate-200 text-xs font-medium"
                            required
                          />
                          <button
                            type="submit"
                            disabled={isPushingBuffer}
                            className="px-3 bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-[9px] rounded-lg border border-emerald-500/20 active:opacity-85 cursor-pointer"
                          >
                            {isPushingBuffer ? 'Enqueuing...' : 'Enqueue'}
                          </button>
                        </div>
                      </form>

                      {/* Force Trigger Button wrapper */}
                      <button
                        type="button"
                        onClick={handleRunPollerWorkerNow}
                        disabled={isTriggeringPoll}
                        className="w-full h-8 py-1 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 border border-teal-400/30 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        {isTriggeringPoll ? (
                          <>
                            <RefreshCw className="w-3 h-3 animate-spin" /> Triggering Background Polling Worker Pass...
                          </>
                        ) : (
                          <>
                            ⚡ Force Poll & Run Background Worker Now
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Details Panel Drawer - takes 1 col */}
        <div id="crm-details-drawer" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden h-fit text-slate-200">
          {selectedLead ? (
            <div>
              {/* Drawer Title strip */}
              <div className="bg-white/5 px-5 py-4 border-b border-white/10 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white text-sm leading-tight">{selectedLead.name}</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Lead ID: {selectedLead.id}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold leading-none ${
                  selectedLead.scoreCategory === 'Hot' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                  selectedLead.scoreCategory === 'Warm' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                }`}>
                  Score: {selectedLead.score} ({selectedLead.scoreCategory})
                </span>
              </div>

              {/* Lead detail sections */}
              <div className="p-4 space-y-5">
                {/* Contact grid info (Interactive Form) */}
                <form onSubmit={handleLeadSaveDetails} className="space-y-3 bg-white/5 p-3.5 rounded-xl border border-white/10 text-slate-200">
                  <div className="flex items-center justify-between border-b border-white/5 pb-11 mb-1">
                    <p className="text-[10px] uppercase font-bold text-indigo-400">📝 Live Student Sheet Editor</p>
                    <span className="text-[9px] text-slate-400 font-mono">Source: {selectedLead.source}</span>
                  </div>
                  
                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="text-[9px] text-slate-400 font-extrabold block mb-0.5">FULL NAME</label>
                      <input
                        type="text"
                        value={editLeadName}
                        onChange={(e) => setEditLeadName(e.target.value)}
                        className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[9px] text-slate-400 font-extrabold block mb-0.5">PHONE NUMBER</label>
                        <input
                          type="text"
                          value={editLeadPhone}
                          onChange={(e) => setEditLeadPhone(e.target.value)}
                          className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-mono text-slate-200 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 font-extrabold block mb-0.5">EMAIL ADDR</label>
                        <input
                          type="email"
                          value={editLeadEmail}
                          onChange={(e) => setEditLeadEmail(e.target.value)}
                          className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] text-slate-400 font-extrabold block mb-0.5">INTERESTED PROGRAM (CHECK COURSE DETAILS)</label>
                      <select
                        value={editLeadCourse}
                        onChange={(e) => setEditLeadCourse(e.target.value)}
                        className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold cursor-pointer text-slate-100"
                      >
                        <option value="Data Analyst">Data Analyst</option>
                        <option value="Data Science with AI">Data Science with AI</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Web Designing">Web Designing</option>
                        <option value="Graphic Designing">Graphic Designing</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5 font-extrabold">DELHI LOCATION</label>
                        <input
                          type="text"
                          value={editLeadCity}
                          onChange={(e) => setEditLeadCity(e.target.value)}
                          className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5 font-extrabold">QUALIFICATION</label>
                        <select
                          value={editLeadQualification}
                          onChange={(e) => setEditLeadQualification(e.target.value)}
                          className="w-full bg-slate-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold cursor-pointer text-slate-100"
                        >
                          <option value="Undergraduate">Undergraduate</option>
                          <option value="Graduate">Graduate</option>
                          <option value="Post-Graduate">Post-Graduate</option>
                          <option value="Working Professional">Working Professional</option>
                        </select>
                      </div>
                    </div>

                    {/* Counselor logs metrics overrides */}
                    <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-3.5 mt-2">
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5 font-extrabold">RESPONSE TIME (MINS)</label>
                        <input
                          type="number"
                          value={editLeadRespTime}
                          onChange={(e) => setEditLeadRespTime(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-slate-400 block mb-0.5 font-extrabold">CLIENT FEEDBACK SCORE</label>
                        <select
                          value={editLeadFeedback}
                          onChange={(e) => setEditLeadFeedback(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 focus:outline-indigo-500 font-semibold text-amber-300 cursor-pointer"
                        >
                          <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                          <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                          <option value="3">⭐⭐⭐ 3 Stars</option>
                          <option value="2">⭐⭐ 2 Stars</option>
                          <option value="1">⭐ 1 Star</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSavingLeadDetails}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs tracking-wider flex items-center justify-center gap-1.5 disabled:opacity-50 transition cursor-pointer mt-2"
                  >
                    💾 Save Pupil Updates
                  </button>
                </form>

                {/* Automation triggers section */}
                <div className="space-y-2.5">
                  <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-indigo-400">⚙️ AI-Assisted Operations</h5>

                  {/* Assist output draft box */}
                  <AnimatePresence>
                    {assistDraft && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3 bg-slate-950/80 border border-white/10 text-slate-100 rounded-xl text-[10px] space-y-2 font-mono"
                      >
                        <div className="flex justify-between items-center text-indigo-300 font-bold border-b border-white/5 pb-11">
                          <p>🤖 Personalized Copilot Templates</p>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(assistDraft);
                              alert("Draft message copied to clipboard successfully!");
                            }}
                            className="bg-white/10 px-1.5 py-0.5 rounded text-[9px] hover:bg-white/20 transition-colors cursor-pointer"
                          >
                            Copy Draft
                          </button>
                        </div>
                        <div className="whitespace-pre-wrap max-h-48 overflow-y-auto pr-1">
                          {assistDraft}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={handleGenerateAIAssignmentMsg}
                    disabled={isGeneratingAssist}
                    className="w-full py-2 bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 disabled:opacity-50 transition cursor-pointer shadow-md border border-indigo-550/20"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    {isGeneratingAssist ? "Analyzing background..." : "Generate AI Outreach template"}
                  </button>
                </div>

                {/* Demo schedule booking widget */}
                {selectedLead.status !== 'Enrolled' && (
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-300 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Convert: Day Booking
                    </h5>
                    <form onSubmit={handleScheduleDemoSubmit} className="space-y-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 font-bold block">DATE</label>
                          <input
                            type="date"
                            value={demoDate}
                            onChange={(e) => setDemoDate(e.target.value)}
                            className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-200 p-1.5 rounded"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 font-bold block">SLOT</label>
                          <select
                            value={demoSlot}
                            onChange={(e) => setDemoSlot(e.target.value)}
                            className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-202 p-1.5 rounded cursor-pointer"
                          >
                            <option value="11:00 AM - 12:30 PM">11:00 AM</option>
                            <option value="01:00 PM - 02:30 PM">01:00 PM</option>
                            <option value="03:00 PM - 04:30 PM">03:00 PM</option>
                          </select>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-slate-805 hover:bg-slate-800 text-white py-1.5 border border-white/10 rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
                      >
                        Notify Calendar & Meet
                      </button>
                    </form>
                  </div>
                )}

                {/* Record Payments Admission Widget */}
                {selectedLead.status !== 'Enrolled' && (
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-300 flex items-center gap-1">
                      💰 Record Tuition Payment
                    </h5>
                    <form onSubmit={handlePaymentSubmit} className="space-y-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 font-bold block">INR AMNT</label>
                          <input
                            type="number"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-200 p-1.5 rounded"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 font-bold block">METHOD</label>
                          <select
                            value={payMethod}
                            onChange={(e) => setPayMethod(e.target.value)}
                            className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-202 p-1.5 rounded cursor-pointer"
                          >
                            <option value="Razorpay">Razorpay</option>
                            <option value="Stripe">Stripe</option>
                            <option value="EMI">EMI Split</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 font-bold block">PLAN</label>
                          <select
                            value={payPlan}
                            onChange={(e) => setPayPlan(e.target.value)}
                            className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-202 p-1.5 rounded cursor-pointer"
                          >
                            <option value="Full">Full Fee</option>
                            <option value="Installment_1">Instlmnt 1</option>
                            <option value="Installment_2">Instlmnt 2</option>
                          </select>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.01] active:scale-100 text-white py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition"
                      >
                        Enroll Student Profile
                      </button>
                    </form>
                  </div>
                )}

                {/* Outbound Call Session Logging Terminal */}
                <div className="border-t border-white/10 pt-4 space-y-2">
                  <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-300 flex items-center gap-1">
                    <PhoneCall className="w-3.5 h-3.5 text-sky-400" /> Log Call Duration & Outcome
                  </h5>
                  <form onSubmit={handleLogCallSubmit} className="space-y-3 bg-white/5 p-3 rounded-xl border border-white/10">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400 font-bold">CALL DURATION</span>
                        <span className="text-sky-300 font-extrabold font-mono text-[11px]">
                          {Math.floor(callDuration / 60)}m {callDuration % 60}s ({callDuration} seconds)
                        </span>
                      </div>
                      
                      {/* Interactive Time Slider */}
                      <input
                        type="range"
                        min="5"
                        max="600"
                        value={callDuration}
                        onChange={(e) => setCallDuration(Number(e.target.value))}
                        className="w-full accent-sky-500 bg-slate-905 h-1.5 rounded-lg cursor-pointer"
                      />

                      {/* Quick chips selector triggers */}
                      <div className="flex justify-between gap-1 text-[9px]">
                        {[
                          { label: '30s Check', value: 30 },
                          { label: '1m Pitch', value: 60 },
                          { label: '3m Review', value: 180 },
                          { label: '5m Demo', value: 300 },
                          { label: '10m Deep', value: 600 }
                        ].map((chip) => (
                          <button
                            key={chip.value}
                            type="button"
                            onClick={() => setCallDuration(chip.value)}
                            className={`flex-1 py-1 px-1 rounded font-bold border cursor-pointer select-none transition ${
                              callDuration === chip.value
                                ? 'bg-sky-500/15 border-sky-400 text-sky-300'
                                : 'bg-slate-900 text-slate-400 border-white/5 hover:border-white/10'
                            }`}
                          >
                            {chip.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div>
                        <label className="text-[9px] text-slate-400 font-bold block mb-1">CALL OUTCOME</label>
                        <select
                          value={callOutcome}
                          onChange={(e) => setCallOutcome(e.target.value)}
                          className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-200 p-2 rounded cursor-pointer leading-none"
                        >
                          <option value="Interested">Interested - Warm Lead</option>
                          <option value="Demo Scheduled">Scheduled Demo Class</option>
                          <option value="Callback Requested">Requested Call Back</option>
                          <option value="Busy / No Answer">Busy / Switched Off</option>
                          <option value="Wrong Number / Invalid">Wrong Number</option>
                          <option value="Not Interested">Not Interested</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[9px] text-slate-400 font-bold block mb-1">CRM STAGE EVOLUTION</label>
                        <select
                          value={callStatusUpdate}
                          onChange={(e) => setCallStatusUpdate(e.target.value)}
                          className="text-xs font-semibold w-full border border-white/10 bg-slate-900 text-slate-200 p-2 rounded cursor-pointer leading-none"
                        >
                          <option value={selectedLead.status}>{selectedLead.status} (Keep Current)</option>
                          <option value="New Lead">New Lead</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Interested">Interested</option>
                          <option value="Demo Scheduled">Demo Scheduled</option>
                          <option value="Admission Pending">Admission Pending</option>
                          <option value="Enrolled">Enrolled</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold block">SUMMARY NOTES</label>
                      <textarea
                        value={callNotes}
                        onChange={(e) => setCallNotes(e.target.value)}
                        placeholder="Discussed curriculum timeline, fees structure, digital marketing scopes, etc..."
                        className="text-xs border border-white/10 bg-slate-905 rounded-lg px-2.5 py-1.5 w-full h-14 focus:outline-sky-500 font-medium text-white placeholder-slate-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoggingCall}
                      className="w-full bg-sky-600 hover:bg-sky-500 text-white text-[10px] py-2 h-8 font-extrabold rounded-lg flex items-center justify-center gap-1 cursor-pointer transition disabled:opacity-50"
                    >
                      <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                      {isLoggingCall ? 'Logging Call To PostgreSQL...' : 'Record Outbound Call Session'}
                    </button>
                  </form>
                </div>

                {/* Sub activity chronicles notes logs */}
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">✍️ Add Custom Note</h5>
                  <form onSubmit={submitManualNote} className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="e.g. Talked on call: Demo scheduled next Wednesday."
                      value={manualNote}
                      onChange={(e) => setManualNote(e.target.value)}
                      className="text-xs border border-white/10 bg-white/5 rounded-lg px-2 py-2 flex-1 focus:outline-indigo-500 font-medium text-white placeholder-slate-400"
                    />
                    <button
                      type="submit"
                      className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3 rounded-lg border border-white/10 cursor-pointer transition-colors"
                    >
                      Log
                    </button>
                  </form>

                  <h5 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">📋 Action Timeline History ({selectedLead.activities.length})</h5>
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {selectedLead.activities.map((act) => (
                      <div key={act.id} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 text-[10px] space-y-1.5 transition-colors">
                        <div className="flex justify-between items-center text-slate-400">
                          <span className="font-extrabold uppercase font-mono text-[8px] text-indigo-400">{act.type.replace('_', ' ')}</span>
                          <span>{new Date(act.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="font-bold text-white">{act.title}</p>
                        <p className="text-slate-300 text-[10px] leading-relaxed whitespace-pre-line">{act.content}</p>
                        <p className="text-[9px] text-indigo-400 font-semibold text-right">By: {act.author}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-450 my-10">
              <AlertTriangle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-xs">Select a student from the database lists left to evaluate lead tracking profiles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
