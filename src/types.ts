export interface Activity {
  id: string;
  type: 'status_change' | 'whatsapp_sent' | 'email_sent' | 'call_log' | 'note' | 'demo_booking' | 'payment_received';
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export type LeadStatus =
  | 'New Lead'
  | 'Contacted'
  | 'Interested'
  | 'Demo Scheduled'
  | 'Demo Attended'
  | 'Admission Pending'
  | 'Enrolled'
  | 'Lost';

export type LeadScoreCategory = 'Cold' | 'Warm' | 'Hot';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  interestedCourse: string;
  source: string;
  status: LeadStatus;
  score: number;
  scoreCategory: LeadScoreCategory;
  counselorId: string | null;
  createdAt: string;
  updatedAt: string;
  activities: Activity[];
  demoBookedAt: string | null;
  demoSlot: string | null;
  amountPaid: number;
  feedbackScore?: number | null;
  responseTimeMinutes?: number | null;
}

export interface Counselor {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  leadsCount: number;
  rating: number;
  averageResponseTime?: number;
}

export interface DemoBooking {
  id: string;
  leadId: string;
  leadName: string;
  course: string;
  date: string;
  slot: string;
  googleMeetLink: string;
  status: 'scheduled' | 'attended' | 'cancelled';
  createdAt: string;
}

export interface Payment {
  id: string;
  leadId: string;
  studentName: string;
  courseName: string;
  amount: number;
  method: 'Razorpay' | 'Stripe' | 'EMI';
  transactionId: string;
  planType: 'Full' | 'Installment_1' | 'Installment_2';
  createdAt: string;
}

export interface Assignment {
  title: string;
  score: number | null;
  dueDate: string;
  submitted: boolean;
}

export interface Student {
  studentId: string;
  leadId: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  enrolledAt: string;
  status: 'active' | 'completed' | 'suspended';
  attendance: number;
  grade: string;
  assignments: Assignment[];
}

export interface Course {
  id: string;
  title: string;
  path: string;
  duration: string;
  fees: {
    full: number;
    emi: number;
  };
  syllabus: string[];
  overview: string;
  benefits: string[];
  trainer: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
  faq: { q: string; a: string }[];
}

export interface GeneratedPost {
  id: string;
  topic: string;
  courseId: string;
  type: 'blog' | 'social_caption' | 'seo_article';
  platform?: 'Instagram' | 'Facebook' | 'LinkedIn' | 'Generic';
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
}

export interface CallLog {
  id: string;
  leadId: string;
  leadName: string;
  counselorId: string;
  counselorName: string;
  duration: number; // in seconds
  outcome: string;
  notes: string;
  createdAt: string;
}
