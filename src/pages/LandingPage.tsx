import React, { useState } from 'react';
import { COURSES } from '../data/courses';
import { Calendar, CheckCircle2, User, HelpCircle, Phone, MessageSquare, ArrowRight, Sparkles, BookOpen, GraduationCap, DollarSign, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LandingPageProps {
  courseId: string;
  onLeadCapture: (leadData: {
    name: string;
    email: string;
    phone: string;
    city: string;
    qualification: string;
    interestedCourse: string;
    source: string;
  }) => Promise<void>;
  onSubmitSuccess: () => void;
}

export default function LandingPage({ courseId, onLeadCapture, onSubmitSuccess }: LandingPageProps) {
  const course = COURSES.find(c => c.id === courseId) || COURSES[0];
  const [showRegModal, setShowRegModal] = useState(false);
  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Delhi',
    qualification: 'Graduate',
    source: 'Website Forms'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setRegForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.phone) {
      alert("Please provide at least Name and Contact Number!");
      return;
    }
    setIsSubmitting(true);
    try {
      await onLeadCapture({
        name: regForm.name,
        email: regForm.email,
        phone: regForm.phone,
        city: regForm.city,
        qualification: regForm.qualification,
        interestedCourse: course.title,
        source: regForm.source
      });
      setSuccessMsg(`Congratulations ${regForm.name}! Your demo class slot has been provisioned. Our executive has triggered your dynamic syllabus booklet to ${regForm.phone} on WhatsApp.`);
      setRegForm({
        name: '',
        email: '',
        phone: '',
        city: 'Delhi',
        qualification: 'Graduate',
        source: 'Website Forms'
      });
      onSubmitSuccess();
      setTimeout(() => {
        setShowRegModal(false);
        setSuccessMsg('');
      }, 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppInstantCheck = () => {
    window.open(`https://wa.me/917838535363?text=Hello%20F-Tech!%20I%20am%20interested%20in%20the%20${encodeURIComponent(course.title)}%20program%20in%20Kamla%20Nagar%2520Delhi.%20Please%20share%20the%20batch%20timings.`, '_blank');
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-transparent text-slate-205 pb-12 space-y-12">
      {/* Course Hero Header Strip */}
      <div className="relative bg-gradient-to-br from-slate-900/60 via-sky-950/60 to-slate-900/60 text-white overflow-hidden py-16 px-6 lg:px-12 rounded-2xl shadow-xl border border-white/10 backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 space-y-5 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
              <Sparkles className="w-3.5 h-3.5 mt-0.5" /> High Placement Priority Cohort
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Master <span className="text-sky-300">{course.title}</span> in Delhi
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
              {course.overview} Get offline classroom guidance with active developers right in Kamla Nagar, Delhi.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                <BookOpen className="w-4 h-4 text-sky-400" /> Duration: {course.duration}
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                <GraduationCap className="w-4 h-4 text-emerald-400" /> Delhi Placement Drive
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                <MapPin className="w-4 h-4 text-rose-450" /> Kamla Nagar Center
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start pt-2">
              <button
                id="btn-register-demo"
                onClick={() => setShowRegModal(true)}
                className="w-full sm:w-auto px-6 py-3 bg-sky-600 hover:bg-sky-500 focus:ring-2 focus:ring-sky-500/50 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
              >
                Book Free Demo Session <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="btn-whatsapp-chat"
                onClick={handleWhatsAppInstantCheck}
                className="w-full sm:w-auto px-6 py-3 bg-emerald-650 hover:bg-emerald-600 text-white rounded-xl font-bold border border-emerald-555 flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp: 7838535363
              </button>
              <a
                href="tel:01142481242"
                id="btn-direct-tel-call"
                className="w-full sm:w-auto px-6 py-3 bg-white/5 hover:bg-white/10 text-sky-300 border border-white/10 rounded-xl font-bold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Phone className="w-4 h-4 text-sky-400" /> Call Dial: 011-42481242
              </a>
            </div>
          </div>
          <div className="w-full md:w-72 max-w-xs shrink-0 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur text-center relative">
            <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase animate-pulse">
              15 Seats Left
            </div>
            <p className="text-xs tracking-wider uppercase text-indigo-300 font-bold mb-1">Tuition Fees</p>
            <p className="text-3xl font-extrabold text-white">₹{course.fees.full.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-400 mt-1">Single upfront payment option</p>
            <div className="my-4 border-t border-white/10"></div>
            <p className="text-xs text-slate-300">Or Pay in Easy Monthly Installments</p>
            <p className="text-2xl font-bold text-emerald-400 my-1">₹{course.fees.emi.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-300">/mo</span></p>
            <p className="text-[10px] text-slate-400">Zero interest counseling EMI plan</p>
            <button
              onClick={() => setShowRegModal(true)}
              className="mt-5 w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-xs transition cursor-pointer shadow-md"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>

      {/* Benefits Bento */}
      <div className="mt-12 max-w-5xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-white mb-6 text-center md:text-left">
          ✨ Core Cohort Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {course.benefits.map((benefit, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition flex gap-3 items-start shadow-lg backdrop-blur-xl">
              <CheckCircle2 className="w-5 h-5 text-emerald-450 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">{benefit}</p>
                <p className="text-xs text-slate-400 mt-1">Specifically audited to match contemporary tech hiring guidelines.</p>
              </div>
            </div>
          ))}
          <div className="bg-gradient-to-tr from-indigo-950/45 to-slate-900/40 border border-indigo-500/20 rounded-2xl p-5 hover:shadow-lg transition flex flex-col justify-between backdrop-blur-xl">
            <div>
              <p className="text-sm font-bold text-indigo-300">📍 Delhi Flagship Center</p>
              <p className="text-xs text-indigo-200/80 mt-1">Located steps from the lively Kamla Nagar market Metro stations.</p>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed font-semibold">
              F-Tech Skill Development<br />
              Kamla Nagar, Delhi - 110007
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Curriculum Modules */}
      <div className="mt-14 max-w-4xl mx-auto px-4">
        <div className="text-center md:text-left mb-6">
          <h2 className="text-2xl font-bold text-white">📖 Exhaustive Learning Path</h2>
          <p className="text-slate-400 text-sm mt-1">Review the modular milestone schedule representing standard enterprise training.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          <div className="bg-white/5 px-6 py-3 border-b border-white/10 text-xs font-semibold tracking-wider text-slate-300 uppercase flex justify-between items-center">
            <span>Syllabus Breakdown</span>
            <span>{course.duration} Program</span>
          </div>
          <div className="divide-y divide-white/5 font-medium text-slate-300">
            {course.syllabus.map((item, idx) => (
              <div key={idx} className="px-6 py-4 flex gap-4 items-center hover:bg-white/5 transition-colors border-b border-white/5">
                <span className="w-7 h-7 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0">
                  {idx + 1}
                </span>
                <span className="text-sm leading-relaxed text-slate-205">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* expert trainers */}
      <div className="mt-14 max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-white mb-6 text-center md:text-left">
          💻 Meet Your Mentor
        </h2>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xl backdrop-blur-xl text-slate-200">
          <img
            src={course.trainer.avatar}
            alt={course.trainer.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-slate-750 shadow shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="text-lg font-bold text-white mb-1">{course.trainer.name}</h4>
            <p className="text-xs text-indigo-300 bg-indigo-550/15 border border-indigo-400/20 inline-block font-bold px-3 py-1 rounded-full">{course.trainer.role}</p>
            <p className="text-slate-300 text-sm leading-relaxed">{course.trainer.bio}</p>
          </div>
        </div>
      </div>

      {/* testimonial overlay mock */}
      <div className="mt-14 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-1">💬 Verified Alumni Reviews</h2>
        <p className="text-slate-400 text-sm mb-6">Success stories of student placements within 90 days after cohorts completion.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 relative backdrop-blur-xl">
            <span className="text-4xl text-indigo-500/25 absolute top-2 right-4 font-serif">“</span>
            <p className="text-xs text-slate-300 leading-relaxed italic z-10 relative">
              "The SQL and Python curriculum was pristine. I spent 4 months at Kamla Nagar building dashboards. Before I completed my capstone, I was assigned to a digital marketing analytics drive in Noida."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-550/20 font-bold text-xs flex items-center justify-center text-indigo-200 border border-indigo-400/20">
                NM
              </div>
              <div>
                <p className="text-xs font-bold text-white">Naman Malhotra</p>
                <p className="text-[10px] text-slate-400">Placed as Associate Analyst at Genpact</p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 relative backdrop-blur-xl">
            <span className="text-4xl text-indigo-500/25 absolute top-2 right-4 font-serif">“</span>
            <p className="text-xs text-slate-305 leading-relaxed italic z-10 relative">
              "F-Tech provided high-end cloud access so we did not face lag while modeling machine learning models. Highly recommended for graduates seeking solid technical portfolio."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-550/20 font-bold text-xs flex items-center justify-center text-indigo-200 border border-indigo-400/20">
                KS
              </div>
              <div>
                <p className="text-xs font-bold text-white">Kavita Singh</p>
                <p className="text-[10px] text-slate-400">Data Science Graduate, Placed at Airtel Labs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* course FAQs */}
      <div className="mt-14 max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-white mb-6 text-center md:text-left">
          🙋 Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {course.faq.map((faqItem, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
              <h4 className="text-sm font-bold text-slate-200 flex gap-2 items-center">
                <HelpCircle className="w-4 h-4 text-indigo-300 shrink-0" /> {faqItem.q}
              </h4>
              <p className="text-xs text-slate-400 mt-2 pl-6 leading-relaxed">
                {faqItem.a}
              </p>
            </div>
          ))}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
            <h4 className="text-sm font-bold text-slate-200 flex gap-2 items-center">
              <HelpCircle className="w-4 h-4 text-indigo-300 shrink-0" /> Where is the center located?
            </h4>
            <p className="text-xs text-slate-400 mt-2 pl-6 leading-relaxed">
              Our flagship physical coaching venue is situated right in the center of Kamla Nagar, Delhi (very close to Delhi University's North Campus). It features air-conditioned lab rooms, high-speed Wi-Fi, and active discussion arenas.
            </p>
          </div>
        </div>
      </div>

      {/* Lead capture modal dialog */}
      <AnimatePresence>
        {showRegModal && (
          <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-white/10 w-full max-w-md overflow-hidden shadow-2xl rounded-2xl text-slate-200"
            >
              <div className="bg-slate-950 p-6 text-white text-center relative border-b border-white/5">
                <button
                  type="button"
                  onClick={() => setShowRegModal(false)}
                  className="absolute right-4 top-4 text-slate-400 hover:text-white font-bold text-sm bg-white/5 w-6 h-6 hover:bg-white/15 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                >
                  ✕
                </button>
                <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase font-mono">
                  Register Enquire Pipeline
                </span>
                <h3 className="text-xl font-extrabold mt-2 text-slate-100 font-sans">F-Tech Skill Admission</h3>
                <p className="text-slate-400 text-xs mt-1">Book your free counselor slot and secure batch updates.</p>
              </div>

              <div className="p-6">
                {successMsg ? (
                  <div className="space-y-4 text-center py-6 text-emerald-300">
                    <CheckCircle2 className="w-12 h-12 text-emerald-450 mx-auto" />
                    <p className="text-sm font-bold font-sans">{successMsg}</p>
                    <p className="text-xs text-slate-400">Wait a moment for state changes to synchronize completely.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={regForm.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Gupta"
                        className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-955 text-slate-100 placeholder-slate-500 focus:outline-indigo-500 transition-all focus:bg-slate-950"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Phone Number *</label>
                        <input
                          type="text"
                          name="phone"
                          required
                          value={regForm.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 99999 XXXXX"
                          className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-955 text-slate-100 placeholder-slate-500 focus:outline-indigo-500 transition-all focus:bg-slate-950"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Email ID</label>
                        <input
                          type="email"
                          name="email"
                          value={regForm.email}
                          onChange={handleInputChange}
                          placeholder="e.g. rahul@gmail.com"
                          className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-955 text-slate-100 placeholder-slate-500 focus:outline-indigo-500 transition-all focus:bg-slate-950"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Delhi Locality</label>
                        <input
                          type="text"
                          name="city"
                          value={regForm.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Kamla Nagar, Delhi"
                          className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-955 text-slate-100 placeholder-slate-500 focus:outline-indigo-500 transition-all focus:bg-slate-950"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Qualification</label>
                        <select
                          name="qualification"
                          value={regForm.qualification}
                          onChange={handleInputChange}
                          className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-950 text-slate-200 cursor-pointer"
                        >
                          <option value="Undergraduate">Undergraduate</option>
                          <option value="Graduate">Graduate</option>
                          <option value="Post-Graduate">Post-Graduate</option>
                          <option value="Working Professional">Working Professional</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase mb-1">Marketing Source</label>
                      <select
                        name="source"
                        value={regForm.source}
                        onChange={handleInputChange}
                        className="w-full text-xs font-semibold border border-white/10 rounded-xl px-3 py-2.5 bg-slate-950 text-slate-200 cursor-pointer"
                      >
                        <option value="Website Forms">Website Forms</option>
                        <option value="Facebook Ads">Facebook Ads</option>
                        <option value="Instagram Ads">Instagram Ads</option>
                        <option value="Google Ads">Google Ads</option>
                        <option value="WhatsApp">WhatsApp Outbound</option>
                        <option value="Organic Traffic">Organic Search</option>
                      </select>
                    </div>

                    <button
                      id="btn-modal-capture"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? "Generating AI Priority Score..." : "Dispatch Admission Reservation"}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
