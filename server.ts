import express from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), 'db.json');

// Initialize Gemini SDK with User-Agent header for AI Studio
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'MOCK_KEY',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.use(express.json());

// Initialize Local JSON Database
const defaultDb = {
  leads: [
    {
      id: "l1",
      name: "Amit Sharma",
      email: "amit.sharma@gmail.com",
      phone: "+91 98765 43210",
      city: "Kamla Nagar, Delhi",
      qualification: "Working Professional",
      interestedCourse: "Data Science with AI",
      source: "Google Ads",
      status: "Enrolled",
      score: 80,
      scoreCategory: "Hot",
      counselorId: "c1",
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      amountPaid: 45000,
      demoBookedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      demoSlot: "11:00 AM - 12:30 PM",
      activities: [
        {
          id: "act1_1",
          type: "status_change",
          title: "Lead Created",
          content: "Lead successfully captured from Google Ad Campaign.",
          author: "System Engine",
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act1_2",
          type: "whatsapp_sent",
          title: "Welcome WhatsApp Dispatched",
          content: "Dynamic template: 'Hello Amit! Thank you for choosing F-Tech Kamla Nagar for Data Science with AI...'",
          author: "AI Workflow Agent",
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act1_3",
          type: "demo_booking",
          title: "Demo Registered",
          content: "Scheduled demo session. Google Meet Link generated: https://meet.google.com/abc-defg-hij",
          author: "System Engine",
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act1_4",
          type: "payment_received",
          title: "Full Payment Logged",
          content: "Payment of ₹45,000 received via Razorpay. Reference TXN_901923.",
          author: "Priya Sharma",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    },
    {
      id: "l2",
      name: "Rohan Gupta",
      email: "rohan.g@yahoo.com",
      phone: "+91 88223 90123",
      city: "Shakti Nagar, Delhi",
      qualification: "Graduate",
      interestedCourse: "Data Analyst",
      source: "Facebook Ads",
      status: "Demo Scheduled",
      score: 70,
      scoreCategory: "Hot",
      counselorId: "c2",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      amountPaid: 0,
      demoBookedAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      demoSlot: "03:00 PM - 04:30 PM",
      activities: [
        {
          id: "act2_1",
          type: "status_change",
          title: "Lead Created",
          content: "Captured via Facebook Lead Form on Data Analytics.",
          author: "System Engine",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act2_2",
          type: "email_sent",
          title: "Syllabus Email Sent",
          content: "Welcome email containing Data Analyst dynamic syllabus booklet sent successfully.",
          author: "System Engine",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act2_3",
          type: "whatsapp_sent",
          title: "Day 1 Dynamic Followup",
          content: "Sent dynamic template follow-up detailing Delhi placement assistance.",
          author: "AI Workflow Agent",
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    },
    {
      id: "l3",
      name: "Prerna Singh",
      email: "prerna.singh@gmail.com",
      phone: "+91 95402 12112",
      city: "Model Town, Delhi",
      qualification: "Undergraduate",
      interestedCourse: "Digital Marketing",
      source: "Organic Traffic",
      status: "Interested",
      score: 30,
      scoreCategory: "Cold",
      counselorId: "c3",
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      amountPaid: 0,
      demoBookedAt: null,
      demoSlot: null,
      activities: [
        {
          id: "act3_1",
          type: "status_change",
          title: "Created organically on website",
          content: "Signed up on dynamic /digital-marketing landing page.",
          author: "System Engine",
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act3_2",
          type: "whatsapp_sent",
          title: "Day 1 Follow-up Dispatched",
          content: "Dispatched digital agency placement report PDF on WhatsApp automation.",
          author: "AI Workflow Agent",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    },
    {
      id: "l4",
      name: "Harshit Verma",
      email: "harshit.v18@outlook.com",
      phone: "+91 76239 12345",
      city: "Karol Bagh, Delhi",
      qualification: "Working Professional",
      interestedCourse: "Web Designing",
      source: "WhatsApp",
      status: "Admission Pending",
      score: 60,
      scoreCategory: "Warm",
      counselorId: "c1",
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      amountPaid: 3000,
      demoBookedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      demoSlot: "11:00 AM - 12:30 PM",
      activities: [
        {
          id: "act4_1",
          type: "status_change",
          title: "Lead Captured",
          content: "Inbound interest captured via direct WhatsApp Click-to-Chat trigger.",
          author: "System Engine",
          createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act4_2",
          type: "call_log",
          title: "Counselor Intake Call Completed",
          content: "Prerna showed strong interest in UI Figma prototypes and WordPress CMS modules.",
          author: "Priya Sharma",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "act4_3",
          type: "payment_received",
          title: "Booking Token Logged",
          content: "Logged initial seat allotment payment of ₹3,000 via Stripe.",
          author: "Priya Sharma",
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]
    }
  ],
  counselors: [
    { id: "c1", name: "Priya Sharma", email: "priya@ftech.in", status: "Active", leadsCount: 12, rating: 4.8, averageResponseTime: 14 },
    { id: "c2", name: "Rahul Verma", email: "rahul@ftech.in", status: "Active", leadsCount: 11, rating: 4.65, averageResponseTime: 25 },
    { id: "c3", name: "Sneha Gupta", email: "sneha@ftech.in", status: "Active", leadsCount: 9, rating: 4.75, averageResponseTime: 8 }
  ],
  bookings: [
    {
      id: "b1",
      leadId: "l1",
      leadName: "Amit Sharma",
      course: "Data Science with AI",
      date: "2026-06-01",
      slot: "11:00 AM - 12:30 PM",
      googleMeetLink: "https://meet.google.com/abc-defg-hij",
      status: "attended",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "b2",
      leadId: "l2",
      leadName: "Rohan Gupta",
      course: "Data Analyst",
      date: "2026-06-07",
      slot: "03:00 PM - 04:30 PM",
      googleMeetLink: "https://meet.google.com/xyz-pqrs-uvw",
      status: "scheduled",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  payments: [
    {
      id: "p1",
      leadId: "l1",
      studentName: "Amit Sharma",
      courseName: "Data Science with AI",
      amount: 45000,
      method: "Razorpay",
      transactionId: "TXN_901923",
      planType: "Full",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "p2",
      leadId: "l4",
      studentName: "Harshit Verma",
      courseName: "Web Designing",
      amount: 3000,
      method: "Stripe",
      transactionId: "TXN_203941",
      planType: "Installment_1",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  students: [
    {
      studentId: "FT-2026-0001",
      leadId: "l1",
      name: "Amit Sharma",
      email: "amit.sharma@gmail.com",
      phone: "+91 98765 43210",
      course: "Data Science with AI",
      enrolledAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
      attendance: 92,
      grade: "A+",
      assignments: [
        { title: "Python Fundamentals", score: 95, dueDate: "2026-06-01", submitted: true },
        { title: "Advanced Exploratory Data Analysis", score: 88, dueDate: "2026-06-12", submitted: true },
        { title: "Machine Learning Implementations", score: null, dueDate: "2026-06-25", submitted: false }
      ]
    }
  ],
  systemLogs: [
    { id: "log1", title: "CRM Sync Active", detail: "Lead automation queues initialized.", level: "info", timestamp: new Date().toISOString() }
  ],
  marketingPosts: [
    {
      id: "m1",
      topic: "Future of AI & Analytics Careers",
      courseId: "data-science-ai",
      type: "blog",
      title: "Why Kamla Nagar Delhi is becoming the Next Tech Education Hub",
      content: "Indian tech landscapes are shifting rapidly at Delhi Delhi-NCR with a heavy emphasis on data-driven marketing and artificial intelligence integrations. Students starting out today have access to world-class toolkits within the reach of local Delhi metros...",
      tags: ["Artificial Intelligence", "Data Analyst", "Delhi Jobs", "F-Tech"],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  calls: [
    {
      id: "call_init_1",
      leadId: "l1",
      leadName: "Amit Sharma",
      counselorId: "c1",
      counselorName: "Priya Sharma",
      duration: 185,
      outcome: "Interested",
      notes: "Talked about Data Science modules and EMI option.",
      createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "call_init_2",
      leadId: "l2",
      leadName: "Rohan Gupta",
      counselorId: "c2",
      counselorName: "Rahul Verma",
      duration: 92,
      outcome: "Busy / Callback Later",
      notes: "Likes course syllabus. Requested callback tomorrow.",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "call_init_3",
      leadId: "l3",
      leadName: "Karan Johar",
      counselorId: "c3",
      counselorName: "Sneha Gupta",
      duration: 340,
      outcome: "Interested - Scheduled Demo",
      notes: "Enquired about Digital Marketing packages. Seems very interested.",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: "call_init_4",
      leadId: "l4",
      leadName: "Harshit Verma",
      counselorId: "c1",
      counselorName: "Priya Sharma",
      duration: 210,
      outcome: "Interested - Scheduled Demo",
      notes: "Discussed Graphic & Web Design combo.",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  whatsappIncomingBuffer: [
    {
      id: "wa_msg_1",
      studentName: "Aditya Roy",
      phoneNumber: "+91 91520 83944",
      chatMessage: "Hey F-Tech! I am an engineering graduate from North Campus. Is there any active batch for your Data Science with AI program starting next week?",
      courseOfInterest: "Data Science with AI",
      timestamp: "2026-06-05T12:00:00.000Z"
    },
    {
      id: "wa_msg_2",
      studentName: "Divya Aggarwal",
      phoneNumber: "+91 88204 11255",
      chatMessage: "Hi, I want to learn Graphic Designing and UI/UX design. What are the EMI payment modes available for Kamla Nagar Delhi students?",
      courseOfInterest: "Web Designing",
      timestamp: "2026-06-05T12:15:00.000Z"
    }
  ],
  pointer: 0 // For counselor round-robin rotation
};

// Loader and Saver for Db
function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(data);
      parsed.calls = parsed.calls || [];
      parsed.whatsappIncomingBuffer = parsed.whatsappIncomingBuffer || [];
      return parsed;
    }
  } catch (error) {
    console.error("Error reading database file", error);
  }
  // Store default if not exists
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf8');
  return defaultDb;
}

function saveDb(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error("Error writing database file", error);
  }
}

// Multi-Criteria Smart Assignment logic based on active workload and counselor performance
function selectOptimalCounselor(db: any) {
  const activeCounselors = db.counselors.filter((c: any) => c.status === 'Active');
  if (!activeCounselors || activeCounselors.length === 0) {
    return null;
  }

  let bestCounselor = null;
  let bestScore = -Infinity;
  const counselorScores: any[] = [];

  for (const c of activeCounselors) {
    // 1. Current Active Workload: Leads currently assigned to this counselor that are not converted (Enrolled) or abandoned (Lost)
    const activeWorkload = db.leads.filter((l: any) => l.counselorId === c.id && l.status !== "Enrolled" && l.status !== "Lost").length;

    // 2. Conversion/Enrollment Efficiency Metric: Ratio of Enrolled leads to total assigned leads
    const totalAssignedLeads = db.leads.filter((l: any) => l.counselorId === c.id).length;
    const enrolledLeads = db.leads.filter((l: any) => l.counselorId === c.id && l.status === "Enrolled").length;
    const conversionRate = totalAssignedLeads > 0 ? (enrolledLeads / totalAssignedLeads) : 0;

    // 3. Customer Satisfaction aggregate rating (default to 4.5 out of 5 if unscored)
    const rating = c.rating || 4.5;

    // 4. Response Speed Metric (lower average response speed is higher performance; default to 15 mins)
    const responseTime = c.averageResponseTime || 15;

    // 5. Suitability Composite Score Core Formula:
    // - Rating: high positive impact (+12 points per star rating)
    // - Conversion Rate: extreme positive impact reward (+60 points max)
    // - Response Time speed bonus: higher speed gives up to +22.5 points based on how much faster they respond than 60 mins limit
    // - Active Workload penalty: heavy active load penalty (-3.5 points per active pipeline student) to prevent overloading a single coordinator
    const ratingWeight = rating * 12;
    const conversionWeight = conversionRate * 60;
    const speedWeight = Math.max(0, 60 - responseTime) * 0.35;
    const workloadPenalty = activeWorkload * 3.5;

    const compositeScore = ratingWeight + conversionWeight + speedWeight - workloadPenalty;
    const roundedScore = Math.round(compositeScore * 10) / 10;

    counselorScores.push({
      id: c.id,
      name: c.name,
      compositeScore: roundedScore,
      activeWorkload,
      conversionRate: Math.round(conversionRate * 100),
      rating,
      responseTime
    });

    if (compositeScore > bestScore) {
      bestScore = compositeScore;
      bestCounselor = c;
    }
  }

  return { counselor: bestCounselor, scores: counselorScores };
}

// REST Endpoints
app.get('/api/leads', (req, res) => {
  const db = loadDb();
  res.json({ leads: db.leads });
});

// Settings Getter and Setter for CRM Allocation Strategies
app.get('/api/settings', (req, res) => {
  const db = loadDb();
  res.json({ settings: db.settings || { routingStrategy: 'smart' } });
});

app.post('/api/settings', (req, res) => {
  const db = loadDb();
  db.settings = {
    ...db.settings,
    ...req.body
  };
  saveDb(db);
  res.json({ status: "success", settings: db.settings });
});

// Bulk Automated Active Workload Assignment Dispatcher
app.post('/api/leads/auto-assign', (req, res) => {
  const db = loadDb();
  const { leadIds, forceReassign } = req.body;

  let targetLeads = db.leads;
  if (leadIds && Array.isArray(leadIds)) {
    targetLeads = db.leads.filter((l: any) => leadIds.includes(l.id));
  } else if (!forceReassign) {
    // Default to unassigned leads only
    targetLeads = db.leads.filter((l: any) => !l.counselorId);
  }

  if (targetLeads.length === 0) {
    return res.json({ status: "success", message: "No unassigned leads found.", count: 0, assignments: [] });
  }

  const activeCounselors = db.counselors.filter((c: any) => c.status === 'Active');
  if (activeCounselors.length === 0) {
    return res.status(400).json({ error: "No active counselors available to receive assignments." });
  }

  let assignedCount = 0;
  const assignmentsList: any[] = [];
  const timestamp = new Date().toISOString();

  // Run multivariate allocation iteratively, keeping database active workload metrics updated in real-time
  for (const lead of targetLeads) {
    const result = selectOptimalCounselor(db);
    if (result && result.counselor) {
      const optimalCounselor = db.counselors.find((c: any) => c.id === result.counselor.id);
      
      lead.counselorId = optimalCounselor.id;
      lead.updatedAt = timestamp;
      optimalCounselor.leadsCount = (optimalCounselor.leadsCount || 0) + 1;

      lead.activities.unshift({
        id: "act_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
        type: "status_change",
        title: "Smart AI Auto-Assignment Routed",
        content: `Lead automatically routed to class coordinator ${optimalCounselor.name} based on workload capacities (Active Queue: ${result.scores.find(s => s.id === optimalCounselor.id)?.activeWorkload || 0}) and rating metrics.`,
        author: "Smart Routing Core",
        createdAt: timestamp
      });

      assignmentsList.push({
        leadId: lead.id,
        leadName: lead.name,
        assignedTo: optimalCounselor.name,
        counselorId: optimalCounselor.id
      });
      assignedCount++;
    }
  }

  if (assignedCount > 0) {
    db.systemLogs.unshift({
      id: "syslog_auto_" + Date.now(),
      title: "Workload Auto-Balance Triggered",
      detail: `Assigned ${assignedCount} leads dynamically to optimal coordinators based on active performance scoring profiles.`,
      level: "info",
      timestamp
    });
    saveDb(db);
  }

  res.json({
    status: "success",
    message: `Distributed ${assignedCount} leads successfully balancing active counselor workloads.`,
    count: assignedCount,
    assignments: assignmentsList
  });
});

// Endpoint to fetch active counselor suitability scores (for the dashboard Auto-Allocation panel)
app.get('/api/counselors/suitability', (req, res) => {
  const db = loadDb();
  const distribution = selectOptimalCounselor(db);
  if (!distribution) {
    return res.status(400).json({ error: "No active counselors loaded in database" });
  }
  res.json(distribution);
});

// Create Lead and Execute Automations
app.post('/api/leads', (req, res) => {
  const db = loadDb();
  const { name, email, phone, city, qualification, interestedCourse, source } = req.body;

  if (!name || !phone || !interestedCourse) {
    return res.status(400).json({ error: "Missing required fields (Name, Phone, interestedCourse)" });
  }

  // AI Scoring Engine Rules
  let score = 15; // default base starting score
  if (qualification === 'Graduate' || qualification === 'Post-Graduate') score += 20;
  if (qualification === 'Working Professional') score += 30;
  if (source === 'WhatsApp') score += 20;
  if (source === 'Google Ads' || source === 'Facebook Ads') score += 10;

  // Classify score category
  let scoreCategory: 'Cold' | 'Warm' | 'Hot' = 'Cold';
  if (score >= 65) scoreCategory = 'Hot';
  else if (score >= 35) scoreCategory = 'Warm';

  // Smart or Round Robin Assignment Logic
  const activeCounselors = db.counselors.filter((c: any) => c.status === 'Active');
  let assignedCounselorId = null;
  let counselorName = "System Queue";

  const routingStrategy = db.settings?.routingStrategy || 'smart';

  if (activeCounselors.length > 0) {
    if (routingStrategy === 'smart') {
      const result = selectOptimalCounselor(db);
      if (result && result.counselor) {
        const counselor = db.counselors.find((c: any) => c.id === result.counselor.id);
        assignedCounselorId = counselor.id;
        counselorName = counselor.name;
        counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      }
    } else {
      const nextPointer = db.pointer % activeCounselors.length;
      const counselor = activeCounselors[nextPointer];
      assignedCounselorId = counselor.id;
      counselorName = counselor.name;
      counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      db.pointer = (db.pointer || 0) + 1; // Advance allocation pointer
    }
  }

  const newLeadId = 'l_' + Date.now();
  const timestamp = new Date().toISOString();

  // Create Automated Email & WhatsApp activities
  const welcomeWhatsAppTemplate = `Hello ${name}! 🌟 Warm greetings from F-Tech Skill Development, Kamla Nagar, Delhi.\n\nWe have received your enquiry for our ${interestedCourse} Program.\n\nOur class coordinator *${counselorName}* will guide you. Click here to confirm your seat slot or schedule a direct one-to-one counseling meeting via Google Meet!`;
  const welcomeEmailTemplate = `<h3>Welcome to F-Tech Skill Development!</h3><p>Dear ${name},</p><p>Thank you for expressing interest in our executive <b>${interestedCourse}</b> program located in Kamla Nagar, Delhi.</p><p>We specialize in practical design, marketing, and data analytics cohorts. Your assigned growth program advisor is <b>${counselorName}</b>.</p><p>Best regards,<br>The Admission Desk, F-Tech</p>`;

  const activities = [
    {
      id: "act_" + Date.now() + "_1",
      type: "status_change",
      title: "Lead Captured Successfully",
      content: `Lead created through ${source}. Dynamic AI Lead Score: ${score} (${scoreCategory}) assigned strictly to counselor ${counselorName}.`,
      author: "System Engine",
      createdAt: timestamp
    },
    {
      id: "act_" + Date.now() + "_2",
      type: "whatsapp_sent",
      title: "Welcome WhatsApp Automatic Follow-up Dispatch",
      content: welcomeWhatsAppTemplate,
      author: "AI Workflow Agent",
      createdAt: timestamp
    },
    {
      id: "act_" + Date.now() + "_3",
      type: "email_sent",
      title: "Welcome Email Completed Sequence #1",
      content: welcomeEmailTemplate,
      author: "Workflow Delivery",
      createdAt: timestamp
    }
  ];

  const newLead = {
    id: newLeadId,
    name,
    email: email || `${name.toLowerCase().replace(/\s+/g, '')}@ftech-user.in`,
    phone,
    city: city || 'Delhi NCR',
    qualification: qualification || 'Undergraduate',
    interestedCourse,
    source: source || 'Website Forms',
    status: 'New Lead' as const,
    score,
    scoreCategory,
    counselorId: assignedCounselorId,
    createdAt: timestamp,
    updatedAt: timestamp,
    amountPaid: 0,
    demoBookedAt: null,
    demoSlot: null,
    feedbackScore: req.body.feedbackScore !== undefined ? (req.body.feedbackScore != null ? Number(req.body.feedbackScore) : null) : null,
    responseTimeMinutes: req.body.responseTimeMinutes !== undefined ? (req.body.responseTimeMinutes != null ? Number(req.body.responseTimeMinutes) : null) : null,
    activities
  };

  db.leads.unshift(newLead);

  // System logs audit
  db.systemLogs.unshift({
    id: "syslog_" + Date.now(),
    title: "Inbound Lead Actioned",
    detail: `Lead ${name} scored ${score} points and routed to counselor ${counselorName}.`,
    level: "info",
    timestamp
  });

  saveDb(db);
  res.status(201).json({ lead: newLead, counselorName });
});

// Meta Platform Integration API Hook: Instagram, Facebook post, and WhatsApp Meta API Streamer
app.post('/api/meta/webhook', (req, res) => {
  const { platform, studentName, phoneNumber, chatMessage, courseOfInterest } = req.body;
  
  if (!studentName || !phoneNumber) {
    return res.status(400).json({ error: "Missing required fields studentName or phoneNumber" });
  }

  const db = loadDb();
  const timestamp = new Date().toISOString();
  
  // High Priority placement score analysis from inquiry text
  const score = chatMessage && chatMessage.length > 15 ? 75 : 45;
  const scoreCategory = score >= 65 ? "Hot" : "Warm";
  const matchedCourse = courseOfInterest || "Data Science with AI";

  // Smart or Round Robin Assignment Logic
  const activeCounselors = db.counselors.filter((c: any) => c.status === 'Active');
  let assignedCounselorId = null;
  let counselorName = "General Queue";

  const routingStrategy = db.settings?.routingStrategy || 'smart';

  if (activeCounselors && activeCounselors.length > 0) {
    if (routingStrategy === 'smart') {
      const result = selectOptimalCounselor(db);
      if (result && result.counselor) {
        const counselor = db.counselors.find((c: any) => c.id === result.counselor.id);
        assignedCounselorId = counselor.id;
        counselorName = counselor.name;
        counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      }
    } else {
      const nextPointer = db.pointer % activeCounselors.length;
      const counselor = activeCounselors[nextPointer];
      assignedCounselorId = counselor.id;
      counselorName = counselor.name;
      counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      db.pointer = (db.pointer || 0) + 1;
    }
  }

  // Auto-responder message dispatched by the F-Tech AI Bot
  const botMessageText = `Hello ${studentName}! 🌟 Thank you for reaching our F-Tech Skill Development Delhi team via ${platform.toUpperCase()}.\n\nWe received your enquiry: "${chatMessage}".\n\nClass Coordinator *${counselorName}* has reserved your demo session slot. Call us directly on 011-42481242 or ping our central WhatsApp group!`;

  const newLeadId = 'meta_' + Date.now();
  const activities = [
    {
      id: "act_" + Date.now() + "_1",
      type: "status_change",
      title: `Meta Incoming Webhook: ${platform.toUpperCase()}`,
      content: `Pushed Inquiry Text: "${chatMessage}". Registered platform source ID: ${platform}. Score evaluated: ${score} points.`,
      author: "Meta API Gateway",
      createdAt: timestamp
    },
    {
      id: "act_" + Date.now() + "_2",
      type: "whatsapp_sent",
      title: "🤖 F-Tech Bot Auto-Agent Message Dispatched",
      content: botMessageText,
      author: platform === 'whatsapp' ? "WhatsApp API Gateway (7838535363)" : `${platform.toUpperCase()} Assistant Bot`,
      createdAt: timestamp
    }
  ];

  const newLead = {
    id: newLeadId,
    name: studentName,
    email: `${studentName.toLowerCase().replace(/\s+/g, '')}@meta-api.in`,
    phone: phoneNumber,
    city: 'Delhi NCR',
    qualification: 'Graduate',
    interestedCourse: matchedCourse,
    source: `Meta ${platform.charAt(0).toUpperCase() + platform.slice(1)}`,
    status: 'New Lead' as const,
    score,
    scoreCategory,
    counselorId: assignedCounselorId,
    createdAt: timestamp,
    updatedAt: timestamp,
    amountPaid: 0,
    demoBookedAt: null,
    demoSlot: null,
    feedbackScore: 5,
    responseTimeMinutes: 1,
    activities
  };

  db.leads.unshift(newLead);

  // Stream activity directly into system audit
  db.systemLogs.unshift({
    id: "syslog_meta_" + Date.now(),
    title: `Meta API Hook Streamed`,
    detail: `Platform ${platform.toUpperCase()} successfully pushed lead ${studentName} (${phoneNumber}). Allocated dynamically to ${counselorName}.`,
    level: "info",
    timestamp
  });

  saveDb(db);
  res.status(200).json({ status: "success", lead: newLead, counselorName });
});

// Function representing the background worker module that polls simulated upstream WhatsApp Meta API buffer
function runWhatsAppPollingWorker() {
  const db = loadDb();
  if (!db.whatsappIncomingBuffer || db.whatsappIncomingBuffer.length === 0) {
    return null;
  }

  // Poll the oldest message in the queue (FIFO)
  const message = db.whatsappIncomingBuffer.shift(); 
  const timestamp = new Date().toISOString();

  const studentName = message.studentName || "Anonymous Inquiry";
  const phoneNumber = message.phoneNumber || "+91 99999 99999";
  const chatMessage = message.chatMessage || "";
  const matchedCourse = message.courseOfInterest || "Data Science with AI";

  // Multi-criteria scoring
  let score = 40;
  if (chatMessage.length > 25) score += 20;
  if (chatMessage.toLowerCase().includes("placement") || chatMessage.toLowerCase().includes("job")) score += 15;
  if (chatMessage.toLowerCase().includes("fee") || chatMessage.toLowerCase().includes("emi")) score += 10;
  
  let scoreCategory: 'Cold' | 'Warm' | 'Hot' = 'Cold';
  if (score >= 65) scoreCategory = 'Hot';
  else if (score >= 40) scoreCategory = 'Warm';

  // Smart or Round Robin Assignment Logic
  const activeCounselors = db.counselors.filter((c: any) => c.status === 'Active');
  let assignedCounselorId = null;
  let counselorName = "General Queue";

  const routingStrategy = db.settings?.routingStrategy || 'smart';

  if (activeCounselors && activeCounselors.length > 0) {
    if (routingStrategy === 'smart') {
      const result = selectOptimalCounselor(db);
      if (result && result.counselor) {
        const counselor = db.counselors.find((c: any) => c.id === result.counselor.id);
        assignedCounselorId = counselor.id;
        counselorName = counselor.name;
        counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      }
    } else {
      const nextPointer = db.pointer % activeCounselors.length;
      const counselor = activeCounselors[nextPointer];
      assignedCounselorId = counselor.id;
      counselorName = counselor.name;
      counselor.leadsCount = (counselor.leadsCount || 0) + 1;
      db.pointer = (db.pointer || 0) + 1;
    }
  }

  // Auto-responder message dispatched by the F-Tech Bot
  const botMessageText = `Hello ${studentName}! 🌟 Thank you for contacting F-Tech Skill Development, Delhi. We polled your inquiry off the Meta API Stream: "${chatMessage}".\n\nClass Coordinator *${counselorName}* is working on your schedule profile and has reserved a demo seat. Reach Delhi Admins at 011-42481242!`;

  const newLeadId = 'wa_poll_' + Date.now();
  const activities = [
    {
      id: "act_" + Date.now() + "_1",
      type: "status_change",
      title: "WhatsApp Meta API Polled (Background Worker)",
      content: `Inquiry successfully pulled from cloud server polling buffer: "${chatMessage}". Lead dynamically scored: ${score} points.`,
      author: "Meta API Background Poller",
      createdAt: timestamp
    },
    {
      id: "act_" + Date.now() + "_2",
      type: "whatsapp_sent",
      title: "🤖 Automated Welcome Bot Reply Dispatched",
      content: botMessageText,
      author: "WhatsApp Bot (7838535363)",
      createdAt: timestamp
    }
  ];

  const newLead = {
    id: newLeadId,
    name: studentName,
    email: `${studentName.toLowerCase().replace(/\s+/g, '')}@meta-api.in`,
    phone: phoneNumber,
    city: 'Kamla Nagar, Delhi',
    qualification: 'Graduate',
    interestedCourse: matchedCourse,
    source: "WhatsApp Polling Worker",
    status: 'New Lead' as const,
    score,
    scoreCategory,
    counselorId: assignedCounselorId,
    createdAt: timestamp,
    updatedAt: timestamp,
    amountPaid: 0,
    demoBookedAt: null,
    demoSlot: null,
    feedbackScore: 5,
    responseTimeMinutes: 1,
    activities
  };

  db.leads.unshift(newLead);

  // Live syslog streaming
  db.systemLogs.unshift({
    id: "syslog_wa_poll_" + Date.now(),
    title: "WhatsApp Polling Worker Run",
    detail: `Polled and created lead ${studentName} (${phoneNumber}). Smart Routing: assigned to ${counselorName}. Welcome message dispatched!`,
    level: "success",
    timestamp
  });

  saveDb(db);
  return { lead: newLead, counselorName };
}

// Register background task: run every 15 seconds
setInterval(() => {
  try {
    const result = runWhatsAppPollingWorker();
    if (result) {
      console.log(`[WhatsApp Worker] Polled and registered new lead: ${result.lead.name}`);
    }
  } catch (err) {
    console.error("[WhatsApp Poller Worker Error]", err);
  }
}, 15000);

// Get WhatsApp Queue buffer status (Simulates Meta API Cloud Servers)
app.get('/api/meta/whatsapp-api-buffer', (req, res) => {
  const db = loadDb();
  res.json({ buffer: db.whatsappIncomingBuffer || [] });
});

// Push a simulated message to the WhatsApp Meta API Cloud Servers (so our polling worker can pick it up)
app.post('/api/meta/whatsapp-api-buffer', (req, res) => {
  const { studentName, phoneNumber, chatMessage, courseOfInterest } = req.body;
  
  if (!studentName || !phoneNumber || !chatMessage) {
    return res.status(400).json({ error: "Missing required fields (studentName, phoneNumber, chatMessage)" });
  }

  const db = loadDb();
  const timestamp = new Date().toISOString();

  const mockIncoming = {
    id: "wa_msg_" + Date.now(),
    studentName,
    phoneNumber,
    chatMessage,
    courseOfInterest: courseOfInterest || "Data Science with AI",
    timestamp
  };

  db.whatsappIncomingBuffer = db.whatsappIncomingBuffer || [];
  db.whatsappIncomingBuffer.push(mockIncoming);

  // System logs audit about arriving message at upstream Meta servers
  db.systemLogs.unshift({
    id: "syslog_meta_cloud_" + Date.now(),
    title: "WhatsApp Cloud Buffer Inbound",
    detail: `Simulated customer ${studentName} sent an inquiry to F-Tech's Meta API endpoint. Message resides in cloud buffer queue pending next poller worker pass.`,
    level: "info",
    timestamp
  });

  saveDb(db);
  res.json({ status: "success", message: "Inquiry successfully enqueued into Meta's pending API Cloud buffer. Polling worker will pull it soon!", messageDetails: mockIncoming });
});

// Immediately trigger the poller worker (so users don't have to wait 15 seconds)
app.post('/api/meta/whatsapp-api-buffer/trigger-poll', (req, res) => {
  try {
    const result = runWhatsAppPollingWorker();
    if (result) {
      res.json({ status: "success", processed: true, lead: result.lead, counselorName: result.counselorName });
    } else {
      res.json({ status: "success", processed: false, reason: "Simulated Meta WhatsApp cloud buffer queue is currently empty. No messages to poll!" });
    }
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ error: "Error occurred while executing background polling worker execution pass." });
  }
});

// Update Lead details
app.patch('/api/leads/:id', (req, res) => {
  const db = loadDb();
  const leadIndex = db.leads.findIndex((l: any) => l.id === req.params.id);

  if (leadIndex === -1) {
    return res.status(404).json({ error: "Lead not found" });
  }

  const existingLead = db.leads[leadIndex];
  const updates = req.body;
  const timestamp = new Date().toISOString();

  // If status is updated, log an activity
  if (updates.status && updates.status !== existingLead.status) {
    const statusActivity = {
      id: "act_state_" + Date.now(),
      type: "status_change" as const,
      title: "Lead Status Modified",
      content: `Status evolved from "${existingLead.status}" to "${updates.status}".`,
      author: updates.author || "Counselor Workspace",
      createdAt: timestamp
    };
    existingLead.activities.unshift(statusActivity);

    // If status is "Demo Scheduled", bump score +50 points
    if (updates.status === 'Demo Scheduled' && existingLead.status !== 'Demo Scheduled') {
      existingLead.score += 50;
    }
  }

  // Update lead
  db.leads[leadIndex] = {
    ...existingLead,
    ...updates,
    updatedAt: timestamp
  };

  // Reevaluate hot scoring bands
  const finalScore = db.leads[leadIndex].score;
  let finalCategory: 'Cold' | 'Warm' | 'Hot' = 'Cold';
  if (finalScore >= 65) finalCategory = 'Hot';
  else if (finalScore >= 35) finalCategory = 'Warm';
  db.leads[leadIndex].scoreCategory = finalCategory;

  saveDb(db);
  res.json({ lead: db.leads[leadIndex] });
});

// Create Lead History Activity Custom Note
app.post('/api/leads/:id/activity', (req, res) => {
  const db = loadDb();
  const leadIndex = db.leads.findIndex((l: any) => l.id === req.params.id);

  if (leadIndex === -1) {
    return res.status(404).json({ error: "Lead not found" });
  }

  const { type, title, content, author } = req.body;
  const timestamp = new Date().toISOString();

  const newActivity = {
    id: "act_c_note_" + Date.now(),
    type: type || 'note',
    title: title || 'Counselor Entry Notice',
    content: content || '',
    author: author || 'Counselor Hub',
    createdAt: timestamp
  };

  db.leads[leadIndex].activities.unshift(newActivity);
  db.leads[leadIndex].updatedAt = timestamp;

  saveDb(db);
  res.status(201).json({ activity: newActivity, lead: db.leads[leadIndex] });
});

// Get all call logs
app.get('/api/calls', (req, res) => {
  const db = loadDb();
  res.json({ calls: db.calls || [] });
});

// Post a call logged for a specific lead
app.post('/api/leads/:leadId/calls', (req, res) => {
  const db = loadDb();
  const leadIndex = db.leads.findIndex((l: any) => l.id === req.params.leadId);

  if (leadIndex === -1) {
    return res.status(404).json({ error: "Lead not found" });
  }

  const { duration, outcome, notes, statusUpdate } = req.body;
  if (duration === undefined || !outcome) {
    return res.status(400).json({ error: "Missing call log requirements (duration, outcome)." });
  }

  const lead = db.leads[leadIndex];
  const counselorId = lead.counselorId || 'c1';
  const counselor = db.counselors.find((c: any) => c.id === counselorId);
  const counselorName = counselor ? counselor.name : "Priya Sharma";

  const timestamp = new Date().toISOString();

  // Create call entry
  const newCall = {
    id: "call_" + Date.now(),
    leadId: lead.id,
    leadName: lead.name,
    counselorId,
    counselorName,
    duration: Number(duration),
    outcome,
    notes: notes || "",
    createdAt: timestamp
  };

  db.calls = db.calls || [];
  db.calls.push(newCall);

  // Add a call_log activity in list index
  const newActivity = {
    id: "act_call_" + Date.now(),
    type: "call_log" as const,
    title: `Outbound Call Logged - ${outcome}`,
    content: `Duration: ${Math.floor(duration / 60)}m ${duration % 60}s. Outcome: ${outcome}.\nNotes: ${notes || 'No notes provided.'}`,
    author: `${counselorName} (counselor)`,
    createdAt: timestamp
  };

  lead.activities.unshift(newActivity);
  lead.updatedAt = timestamp;

  // If status update is requested, handle status change
  if (statusUpdate && statusUpdate !== lead.status) {
    const statusActivity = {
      id: "act_state_" + Date.now(),
      type: "status_change" as const,
      title: "Lead Status Evolved via Call",
      content: `Status updated to "${statusUpdate}" following logged outcome "${outcome}".`,
      author: `${counselorName} (counselor)`,
      createdAt: timestamp
    };
    lead.activities.unshift(statusActivity);
    
    // Bump score for certain warm activities
    if (statusUpdate === 'Demo Scheduled' && lead.status !== 'Demo Scheduled') {
      lead.score += 50;
    } else if (statusUpdate === 'Interested' && lead.status === 'New Lead') {
      lead.score += 20;
    }
    
    lead.status = statusUpdate;
  }

  // Add system logs
  db.systemLogs.unshift({
    id: "syslog_" + Date.now(),
    title: "Call Logged (CRM Database)",
    detail: `Logged call with ${lead.name} (${Math.floor(duration / 60)}m ${duration % 60}s, Outcome: ${outcome}) by counselor ${counselorName}.`,
    level: "info",
    timestamp
  });

  saveDb(db);
  res.status(201).json({ call: newCall, activity: newActivity, lead });
});

app.get('/api/counselors', (req, res) => {
  const db = loadDb();
  res.json({ counselors: db.counselors });
});

// Update Counselor
app.patch('/api/counselors/:id', (req, res) => {
  const db = loadDb();
  const counselorIndex = db.counselors.findIndex((c: any) => c.id === req.params.id);

  if (counselorIndex === -1) {
    return res.status(404).json({ error: "Counselor not found" });
  }

  db.counselors[counselorIndex] = {
    ...db.counselors[counselorIndex],
    ...req.body
  };

  saveDb(db);
  res.json({ counselor: db.counselors[counselorIndex] });
});

// Add Demo Booking
app.post('/api/bookings', (req, res) => {
  const db = loadDb();
  const { leadId, date, slot, course } = req.body;

  if (!leadId || !date || !slot) {
    return res.status(400).json({ error: "Missing scheduling requirements." });
  }

  const lead = db.leads.find((l: any) => l.id === leadId);
  if (!lead) {
    return res.status(404).json({ error: "Lead not found" });
  }

  const bookingId = "b_" + Date.now();
  const meetLink = `https://meet.google.com/f-tech-demo-${leadId.substring(2)}`;
  const timestamp = new Date().toISOString();

  const newBooking = {
    id: bookingId,
    leadId,
    leadName: lead.name,
    course: course || lead.interestedCourse,
    date,
    slot,
    googleMeetLink: meetLink,
    status: 'scheduled' as const,
    createdAt: timestamp
  };

  db.bookings.unshift(newBooking);

  // Update original lead
  lead.status = "Demo Scheduled";
  lead.demoBookedAt = date;
  lead.demoSlot = slot;
  lead.score += 50; // Bump Score
  if (lead.score >= 65) lead.scoreCategory = 'Hot';

  // Log demo scheduled activity
  lead.activities.unshift({
    id: "act_book_" + Date.now(),
    type: "demo_booking",
    title: "Demo Lesson Booked Successfully",
    content: `Enrolled student for online counseling demo. Day: ${date} at Slot: ${slot}.\nJoin Live via: ${meetLink}`,
    author: "System Scheduler",
    createdAt: timestamp
  });

  saveDb(db);
  res.status(201).json({ booking: newBooking, lead });
});

// Handle Payments & Student Creation
app.post('/api/payments', (req, res) => {
  const db = loadDb();
  const { leadId, amount, method, planType } = req.body;

  if (!leadId || !amount || !method) {
    return res.status(400).json({ error: "Missing payment log targets" });
  }

  const lead = db.leads.find((l: any) => l.id === leadId);
  if (!lead) {
    return res.status(404).json({ error: "Lead target not found" });
  }

  const paymentId = "pay_" + Date.now();
  const txnId = "TXN_" + Math.floor(100000 + Math.random() * 900000);
  const timestamp = new Date().toISOString();

  const newPayment = {
    id: paymentId,
    leadId,
    studentName: lead.name,
    courseName: lead.interestedCourse,
    amount: Number(amount),
    method,
    transactionId: txnId,
    planType: planType || "Full",
    createdAt: timestamp
  };

  db.payments.unshift(newPayment);

  // Update lead
  lead.amountPaid += Number(amount);
  lead.status = "Enrolled";

  lead.activities.unshift({
    id: "act_pay_" + Date.now(),
    type: "payment_received",
    title: `Payment Received (${newPayment.planType})`,
    content: `Processed payment of ₹${amount} INR via ${method}. Transaction ID: ${txnId}`,
    author: "Payment Gateway Integration",
    createdAt: timestamp
  });

  // Check if Student Profile already exists, else create one
  let student = db.students.find((s: any) => s.leadId === leadId);
  if (!student) {
    const studentCount = db.students.length + 1;
    const paddedCount = String(studentCount).padStart(4, '0');
    const studentId = `FT-2026-${paddedCount}`;

    student = {
      studentId,
      leadId,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      course: lead.interestedCourse,
      enrolledAt: timestamp,
      status: "active",
      attendance: 100,
      grade: "A",
      assignments: [
        { title: "Course Onboarding & Git setup", score: null, dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], submitted: false },
        { title: "Subject Fundamental Assessment", score: null, dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], submitted: false },
        { title: "Mid-Term Capstone Portfolio Case", score: null, dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], submitted: false }
      ]
    };
    db.students.unshift(student);
  }

  saveDb(db);
  res.status(201).json({ payment: newPayment, student, lead });
});

// Update Student Data (attendance, grade, assignments)
app.patch('/api/students/:id', (req, res) => {
  const db = loadDb();
  const studentIndex = db.students.findIndex((s: any) => s.studentId === req.params.id);

  if (studentIndex === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  db.students[studentIndex] = {
    ...db.students[studentIndex],
    ...req.body
  };

  saveDb(db);
  res.json({ student: db.students[studentIndex] });
});

app.get('/api/students', (req, res) => {
  const db = loadDb();
  res.json({ students: db.students });
});

// Analytics Dashboard Endpoint
app.get('/api/analytics', (req, res) => {
  const db = loadDb();
  const leads = db.leads;

  const totalLeads = leads.length;
  const enrolledCount = leads.filter((l: any) => l.status === 'Enrolled').length;
  const lostCount = leads.filter((l: any) => l.status === 'Lost').length;
  const convertingCount = totalLeads - lostCount;

  const conversionRate = totalLeads > 0 ? Math.round((enrolledCount / totalLeads) * 100) : 0;
  const totalRevenue = db.payments.reduce((acc: number, p: any) => acc + p.amount, 0);

  // Group by Course
  const courseDistribution: Record<string, number> = {};
  leads.forEach((l: any) => {
    courseDistribution[l.interestedCourse] = (courseDistribution[l.interestedCourse] || 0) + 1;
  });

  // Group by Source
  const sourceDistribution: Record<string, number> = {};
  leads.forEach((l: any) => {
    sourceDistribution[l.source] = (sourceDistribution[l.source] || 0) + 1;
  });

  // Group by Counselor
  const counselorPerformance = db.counselors.map((c: any) => {
    const assignedLeads = leads.filter((l: any) => l.counselorId === c.id);
    const contactedLeads = assignedLeads.filter((l: any) => l.status !== 'New Lead');
    const demoScheduledLeads = assignedLeads.filter((l: any) => l.status === 'Demo Scheduled' || l.status === 'Demo Attended' || l.status === 'Admission Pending' || l.status === 'Enrolled');
    const demoAttendedLeads = assignedLeads.filter((l: any) => l.status === 'Demo Attended' || l.status === 'Admission Pending' || l.status === 'Enrolled');
    const enrolledLeads = assignedLeads.filter((l: any) => l.status === 'Enrolled');
    
    // Aggregated lead-specific satisfaction ratings
    const validRatings = assignedLeads.filter((l: any) => l.feedbackScore != null).map((l: any) => Number(l.feedbackScore));
    const avgLeadRating = validRatings.length > 0 
      ? Number((validRatings.reduce((sum, val) => sum + val, 0) / validRatings.length).toFixed(1))
      : c.rating || 4.7;

    const convRate = assignedLeads.length > 0 ? Math.round((enrolledLeads.length / assignedLeads.length) * 100) : 0;
    return {
      id: c.id,
      name: c.name,
      email: c.email,
      status: c.status,
      assigned: assignedLeads.length,
      contacted: contactedLeads.length,
      demoScheduled: demoScheduledLeads.length,
      demoAttended: demoAttendedLeads.length,
      enrolled: enrolledLeads.length,
      conversionRate: convRate,
      averageResponseTime: c.averageResponseTime || 12,
      rating: avgLeadRating
    };
  });

  res.json({
    totalLeads,
    enrolledCount,
    lostCount,
    conversionRate,
    totalRevenue,
    courseDistribution,
    sourceDistribution,
    counselorPerformance,
    payments: db.payments.slice(0, 5),
    systemLogs: db.systemLogs.slice(0, 5)
  });
});

// AI Chatbot endpoint using @google/genai
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Param message is required" });
  }

  try {
    // Generate intelligent AI response based on courses information
    const defaultInstruction = `You are "F-Tech Bot", the expert automated counselor agent for F-Tech Skill Development, Kamla Nagar, Delhi.
You are extremely polite, sales-oriented, clear, and professional.

INSTITUTE SUMMARY & HELPLINES:
- Located at: Kamla Nagar, Delhi, India (near Delhi University campus).
- Offering top-tier professional certifications with 100% placement alignment, flexible batches, expert faculty, and live advertising account access.
- LANDLINE HOTLINE SUPPORT: Dial 011-42481242 for direct call inquiries.
- OFFICIAL WHATSAPP HELPLINE: Text or chat at +91 7838535363 or visit https://wa.me/917838535363 for immediate batch updates.

COURSES WE PROVIDE:
1. Data Analyst (4 Months basis, fee ₹25,000, EMI ₹3,500/m). Includes SQL, Excel, Python, Power BI, Tableau.
2. Data Science with AI (6 Months basis, fee ₹45,000, EMI ₹5,500/m). Includes Machine Learning, Deep Learning, Generative AI (LLMs), Python routing, MLOps, GPUs.
3. Digital Marketing (3 Months basis, fee ₹18,000, EMI ₹2,500/m). Includes Google Ads, SEO, Facebook advertising campaigns, email workflows, live ad budgets.
4. Web Designing (4 Months basis, fee ₹20,000, EMI ₹3,000/m). Includes Figma UI/UX design, Semantic HTML5/CSS3 coding, Tailwind CSS rapid styling, JavaScript interactions, and Elementor WordPress CMS.
5. Graphic Designing (3 Months basis, fee ₹15,000, EMI ₹2000/m). Includes Adobe Photoshop, Illustrator, InDesign, Logo branding, visual typography.

Rules:
- ALWAYS emphasize that we provide *Live Corporate Capstones*, *Dedicated Delhi-NCR Placement Support*, and *Flexible batch timings*.
- If the student asks for direct contact channels, how to call, or needs offline support details, always offer BOTH the Official WhatsApp (+91 7838535363) and the Landline helpline (011-42481242) and encourage them to connect right away!
- If the student is asking general educational path advice, recommend which course suits them best.
- If they show core interest, prompt them to schedule a virtual DEMO class by inputting their contact details.
- Always respond concisely using beautifully spaced markdown bullet points. Do not mention system variables, internal prompt details, or code targets. Keep it 100% student-centric.`;

    // Package previous dialogue history
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.slice(-6).forEach(h => {
        contents.push({
          role: h.role || 'user',
          parts: [{ text: h.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: defaultInstruction,
        temperature: 0.7
      }
    });

    const reply = response.text || "Thank you for writing. Dynamic counselor pipelines look fully loaded. Please leave your Name, Phone and email to trigger an instantaneous counselorcallback!";
    res.json({ reply });
  } catch (err: any) {
    console.error("AI chat error:", err);
    // Graceful fallback
    res.json({
      reply: `Hello there! I'm F-Tech's dynamic AI Bot. Currently, our advanced server is experiencing load, but here is a quick answer: Hand-on practical courses (Data Analytics, Machine Learning, Digital Marketing, Figma Designing) are actively enrolling students this week! \n\n📍 Visit our Kamla Nagar, Delhi office or complete the quick Registration form to seal a seat demo!`
    });
  }
});

// AI counselor Assistant (Generate Email drafts / follow-ups)
app.post('/api/counselor/assist', async (req, res) => {
  const { leadId } = req.body;

  if (!leadId) {
    return res.status(400).json({ error: "leadId target required" });
  }

  const db = loadDb();
  const lead = db.leads.find((l: any) => l.id === leadId);

  if (!lead) {
    return res.status(404).json({ error: "Lead not found" });
  }

  try {
    const prompt = `Formulate a highly personalized, compelling, action-oriented outreach message (both a concise/warm WhatsApp template and a polite executive Email draft) for the following student lead.

STUDENT PROFILE:
- Name: ${lead.name}
- Qualification: ${lead.qualification}
- Location: ${lead.city}
- Interested Course: ${lead.interestedCourse}
- Lead Score Status: ${lead.score} (${lead.scoreCategory})
- Source: ${lead.source}
- Recent activities recorded in CRM: ${JSON.stringify(lead.activities)}

INSTRUCTIONS:
1. Speak specifically to their qualification. If they are a "Working Professional", pitch flexible times and high career ROI. If "Graduate", pitch resume placement drives in Delhi-NCR.
2. Embed mentions of the local Kamla Nagar Center and top trainer profile.
3. Keep the tone enthusiastic, humble, supportive, and non-spammy.
4. Separate the output clearly into "whatsapp_draft" and "email_draft".
5. Output format must be a clean, scannable text response.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.8
      }
    });

    res.json({ assistance: response.text });
  } catch (error) {
    console.error("Gemini counselor Assist error:", error);
    res.json({
      assistance: `**WhatsApp Outreach Template:**\n"Hey ${lead.name}! I reviewed your background as a ${lead.qualification}. Since you are interested in the ${lead.interestedCourse}, we would love to invite you for a custom demo slot at our F-Tech center in Kamla Nagar, Delhi. Let me know if you can join online tomorrow! 😊"\n\n**Email Outreach Template:**\n"Subject: Accelerate your career in ${lead.interestedCourse} - F-Tech Kamla Nagar\n\nDear ${lead.name},\n\nI noticed you signed up on our portal for the ${lead.interestedCourse} cohort. Based on your background, this course provides the ideal professional transition.\n\nLet's schedule a brief 10-minute discovery call to assign you a personal counselor.\n\nWarm regards,\nAdmission Desk, F-Tech"`
    });
  }
});

// AI Marketing Content Generator endpoint
app.post('/api/marketing/generate', async (req, res) => {
  const { courseId, type, topic } = req.body;

  if (!courseId || !type) {
    return res.status(400).json({ error: "Missing campaign keys (courseId, type)" });
  }

  try {
    const prompt = `Write a high-converting, professional marketing item of type "${type}" on the topic of "${topic || 'Practical industry skills deployment'}".
Target Course focus: ${courseId}
Brand Target: F-Tech Skill Development, Kamla Nagar, Delhi.

Requirements:
- If type is "blog": Provide an elegant post with highly scannable subheadings, key takeaways, and a clear call-to-action to register for a demo.
- If type is "social_caption": Provide a snappy headline, 3 bold bullet items highlighting course syllabus benefits, custom Delhi localized emojis, and viral student recruitment hashtags.
- If type is "seo_article": Provide a detailed, keyword-optimized outline rich in localized search anchors like "Best ${courseId} course in Delhi", "F-Tech Kamla Nagar", "Data Science or Graphic design practical institute Delhi".

Deliver in polished formatting ready to read.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.85
      }
    });

    const cleanResult = response.text || "Draft generated successfully.";

    // Store in db as post
    const db = loadDb();
    const newPost = {
      id: "post_" + Date.now(),
      topic: topic || "AI Powered Growth Hack",
      courseId,
      type,
      title: `${type === 'blog' ? 'Blog Post: ' : type === 'social_caption' ? 'Social Caption: ' : 'SEO Article: '} For ${courseId}`,
      content: cleanResult,
      tags: [courseId, "kamla-nagar", "ftech"],
      createdAt: new Date().toISOString()
    };

    db.marketingPosts.unshift(newPost);
    saveDb(db);

    res.json({ post: newPost });
  } catch (error) {
    console.error("Marketing Generator error:", error);
    res.status(500).json({ error: "Could not generate marketing post" });
  }
});

// Fetch marketing generator posts
app.get('/api/marketing/posts', (req, res) => {
  const db = loadDb();
  res.json({ posts: db.marketingPosts });
});

// Clear DB mock capability for testing resetting
app.post('/api/db/reset', (req, res) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf8');
  res.json({ status: "Database reset to defaults" });
});

// Setup Full-Stack Middleware
async function startServer() {
  const db = loadDb(); // Verify database file on boot

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`F-Tech Full-Stack automation server running at http://localhost:${PORT}`);
  });
}

startServer();
