import React, { useState } from 'react';
import { Student, Assignment } from '../types';
import { COURSES } from '../data/courses';
import { User, Award, Shield, FileText, CheckCircle2, Clock, UploadCloud, Download, Printer, UserCheck, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentPortalProps {
  students: Student[];
  onUpdateStudent: (id: string, updates: Partial<Student>) => Promise<void>;
}

export default function StudentPortal({ students, onUpdateStudent }: StudentPortalProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'overview' | 'assignments' | 'certificate'>('overview');
  const [isSubmittingAssignment, setIsSubmittingAssignment] = useState<number | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string>('');
  const [certReady, setCertReady] = useState(false);

  const currentStudent = students.find(s => s.studentId === selectedStudentId);

  const handleSimulateLogin = (id: string) => {
    setSelectedStudentId(id);
    setActiveTab('overview');
    setCertReady(false);
  };

  const handleAssignmentSubmit = (index: number) => {
    setIsSubmittingAssignment(index);
    setUploadedFile('');
  };

  const confirmAssignmentUpload = async () => {
    if (!currentStudent || isSubmittingAssignment === null) return;

    const updatedAssignments = [...currentStudent.assignments];
    updatedAssignments[isSubmittingAssignment] = {
      ...updatedAssignments[isSubmittingAssignment],
      submitted: true,
      score: Math.floor(82 + Math.random() * 16) // Random high score log
    };

    // Calculate new total attendance or grade based on scoring
    const allSubmitted = updatedAssignments.every(a => a.submitted);
    const finalGrade = allSubmitted ? 'A+' : 'A';

    await onUpdateStudent(currentStudent.studentId, {
      assignments: updatedAssignments,
      grade: finalGrade,
      attendance: Math.min(100, currentStudent.attendance + 2)
    });

    setIsSubmittingAssignment(null);
    alert("Assignment files parsed! Dynamic scorer logged your grade and refreshed counselor reports.");
  };

  const triggerCertificatePrint = () => {
    const printContent = document.getElementById('printable-certificate-canvas');
    if (!printContent) return;

    const originalContent = document.body.innerHTML;
    const certHTML = printContent.outerHTML;

    // Open clean window with print layout and close
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Graduation Certificate - F-Tech</title>
            <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,600&family=Space+Grotesk:wght@500;700&display=swap');
              body { padding: 40px; background-color: #f1f5f9; -webkit-print-color-adjust: exact; }
              @media print {
                body { background-color: white; padding: 0; }
              }
            </style>
          </head>
          <body onload="window.print(); window.close();">
            <div class="flex justify-center items-center h-screen">
              ${certHTML}
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div id="student-portal-root" className="max-w-4xl mx-auto space-y-6 p-4">
      {/* Onboarding Gate */}
      {!currentStudent ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
            <UserCheck className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-xl font-extrabold text-slate-800">F-Tech Skill LMS Gateway</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Log in to access your virtual student workspace, submit capstone assignments, query grades, and print accredited course completion certificates.
            </p>
          </div>

          <div className="border-t border-slate-100 pt-6 max-w-lg mx-auto">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">🖥️ Experience simulated Portals instantly</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {students.map(s => (
                <button
                  key={s.studentId}
                  onClick={() => handleSimulateLogin(s.studentId)}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-indigo-500 hover:bg-indigo-50/50 transition text-left space-y-2 cursor-pointer"
                >
                  <p className="text-xs font-bold text-slate-800 leading-none">{s.name}</p>
                  <p className="text-[10px] text-indigo-600 font-semibold">{s.course} Track</p>
                  <div className="flex justify-between items-center text-[9px] text-slate-400">
                    <span>ID: {s.studentId}</span>
                    <span className="bg-emerald-100 text-emerald-800 px-1 py-0.5 rounded font-bold uppercase transition">E-Receipt Active</span>
                  </div>
                </button>
              ))}
            </div>

            {students.length === 0 && (
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-amber-800 flex gap-2.5 text-xs text-left">
                <Shield className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">No students registered yet!</p>
                  <p className="text-slate-500 mt-1">Please navigate to the CRM Console or the Web Chatbot to log a transaction. This creates the student account immediately.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Inside Course Workspace */
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          {/* Header student profile profile strip */}
          <div className="bg-slate-900 text-white p-6 relative">
            <div className="absolute top-4 right-4 bg-white/10 text-slate-105 border border-white/20 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
              Cohort 2026 Student Portal
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="w-16 h-16 bg-slate-700 text-white rounded-full flex items-center justify-center text-2xl font-black border-2 border-slate-650 shrink-0">
                {currentStudent.name.charAt(0)}
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-extrabold text-slate-100">{currentStudent.name}</h4>
                <p className="text-sm text-indigo-350 font-semibold">{currentStudent.course} Masterclass</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span>Student ID: <b className="text-slate-300 font-mono">{currentStudent.studentId}</b></span>
                  <span>Enrolled: <b>{new Date(currentStudent.enrolledAt).toLocaleDateString()}</b></span>
                </div>
              </div>
            </div>
          </div>

          {/* Sub Workspace tab selection */}
          <div className="bg-slate-100 border-b border-slate-200 flex px-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 text-xs font-extrabold border-b-2 transition cursor-pointer ${
                activeTab === 'overview' ? 'border-indigo-600 text-indigo-600 font-black' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Overview & Grades
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`px-4 py-3 text-xs font-extrabold border-b-2 transition cursor-pointer ${
                activeTab === 'assignments' ? 'border-indigo-600 text-indigo-600 font-black' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Assignments Tracker ({currentStudent.assignments.filter(a => a.submitted).length}/{currentStudent.assignments.length})
            </button>
            <button
              onClick={() => setActiveTab('certificate')}
              className={`px-4 py-3 text-xs font-extrabold border-b-2 transition cursor-pointer ${
                activeTab === 'certificate' ? 'border-indigo-600 text-indigo-600 font-black' : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              📜 Completion Certificate
            </button>
            <button
              onClick={() => setSelectedStudentId('')}
              className="ml-auto px-3 py-1.5 text-xs text-slate-500 hover:text-rose-500 font-bold self-center"
            >
              Log out
            </button>
          </div>

          {/* Tab contexts */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="space-y-6"
                >
                  {/* Attendance and Grade cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center space-y-1">
                      <p className="text-[10px] text-slate-400 uppercase font-extrabold">Attendance rate</p>
                      <p className="text-3xl font-black text-slate-800">{currentStudent.attendance}%</p>
                      <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full inline-block">
                        Excellent Standing
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center space-y-1">
                      <p className="text-[10px] text-slate-400 uppercase font-extrabold">Technical Grade</p>
                      <p className="text-3xl font-black text-indigo-600">{currentStudent.grade}</p>
                      <span className="text-[9px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full inline-block">
                        Elite Performance
                      </span>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center space-y-1">
                      <p className="text-[10px] text-slate-400 uppercase font-extrabold">Current Courses Status</p>
                      <p className="text-3xl font-black text-emerald-600 capitalize">{currentStudent.status}</p>
                      <span className="text-[9px] text-slate-500 font-bold bg-slate-200 px-2 py-0.5 rounded-full inline-block">
                        Authorized Access
                      </span>
                    </div>
                  </div>

                  {/* Syllabus / Course details snapshot */}
                  <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-3">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      <FileText className="w-4 h-4 text-indigo-600" /> Active Course Modules & Campus Facilities
                    </h5>
                    <p className="text-xs text-slate-500">
                      Your technical lectures take place at **Kamla Nagar Flagship Lab #2**. High-performance workstations, licensed Figma and Python frameworks, and private mentor consultation sessions are fully accessible.
                    </p>
                    <div className="border-t border-slate-200 pt-2 flex justify-between text-xs font-bold text-slate-700">
                      <span>Venue: Kamla Nagar, Delhi</span>
                      <span>Support Desk: +91 99999 99999</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'assignments' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="space-y-4"
                >
                  <div className="text-center md:text-left">
                    <h4 className="font-bold text-slate-800 text-sm">Grading Assignments</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Submit files below to trigger scoring automation and boost course grades.</p>
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 bg-slate-50/50 rounded-xl overflow-hidden font-medium text-slate-700">
                    {currentStudent.assignments.map((assignment, index) => (
                      <div key={index} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-800">{assignment.title}</p>
                          <p className="text-[10px] text-slate-400">Due date: {new Date(assignment.dueDate).toLocaleDateString()}</p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          {assignment.submitted ? (
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 inline-flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Graded: {assignment.score}/100
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" /> Pending Submission
                              </span>
                              <button
                                onClick={() => handleAssignmentSubmit(index)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer transition"
                              >
                                Upload Files
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Submission Form Overlay */}
                  <AnimatePresence>
                    {isSubmittingAssignment !== null && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4"
                      >
                        <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-sm w-full space-y-4 shadow-xl text-center">
                          <h4 className="font-extrabold text-slate-800 text-sm">Upload Project Content</h4>
                          <p className="text-xs text-slate-505">
                            Submit your GitHub repositories or Figma design links for validation scoring:
                          </p>

                          <div className="border-2 border-dashed border-slate-350 bg-slate-50 p-6 rounded-lg text-center space-y-2">
                            <UploadCloud className="w-8 h-8 text-slate-400 mx-auto" />
                            <input
                              type="text"
                              value={uploadedFile}
                              onChange={(e) => setUploadedFile(e.target.value)}
                              placeholder="e.g. github.com/username/project-repo"
                              className="w-full text-xs border border-slate-300 rounded p-1.5 text-center focus:outline-indigo-500 bg-white"
                            />
                            <p className="text-[9px] text-slate-400 font-semibold">Simulated upload accepts code urls.</p>
                          </div>

                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => setIsSubmittingAssignment(null)}
                              className="px-4 py-2 bg-slate-200 text-slate-700 font-bold text-xs rounded-lg cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={confirmAssignmentUpload}
                              className="px-4 py-2 bg-indigo-650 text-white font-bold text-xs rounded-lg cursor-pointer hover:bg-indigo-700 transition"
                            >
                              Confirm grading
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {activeTab === 'certificate' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-indigo-50 text-indigo-900 border border-indigo-200 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold">🎓 Graduation Criteria Meter</p>
                      <p className="text-[11px] text-indigo-700">
                        Submit all assigned modules and score above 75 points to unlock the printable digital credentials verified by F-Tech registrar.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={triggerCertificatePrint}
                        className="p-2 py-1 px-3 bg-indigo-600 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 hover:bg-indigo-700 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" /> Print Diploma
                      </button>
                      <button
                        onClick={() => setCertReady(!certReady)}
                        className="p-2 py-1 px-3 bg-slate-200 text-slate-800 font-bold text-xs rounded-lg hover:bg-slate-350 transition cursor-pointer"
                      >
                        Toggle Certificate View
                      </button>
                    </div>
                  </div>

                  {/* Fully printable credential sheet */}
                  <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-slate-50 p-6 flex justify-center">
                    <div
                      id="printable-certificate-canvas"
                      className="bg-white border-[12px] border-indigo-950 p-10 max-w-4xl w-[720px] shadow-lg relative font-sans text-center text-slate-900 overflow-hidden"
                      style={{ height: '510px' }}
                    >
                      {/* Filigree borders background overlay */}
                      <div className="absolute inset-2 border-2 border-amber-600/60 pointer-events-none"></div>
                      <div className="absolute -top-16 -right-16 w-32 h-32 bg-indigo-500/5 rounded-full blur-xl"></div>
                      <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-indigo-500/5 rounded-full blur-xl"></div>

                      <div className="space-y-4">
                        <span className="text-xs font-bold text-amber-600 tracking-widest uppercase block font-mono">
                          ★ Professional Board Credentials Certificate ★
                        </span>
                        <h2 className="text-3xl font-black tracking-tight font-serif text-indigo-950">
                          F-TECH SKILL DEVELOPMENT
                        </h2>
                        <p className="text-[10px] text-slate-400 font-mono tracking-wider -mt-2">
                          CENTRAL HEADQUARTERS, KAMLA NAGAR, DELHI, INDIA (110007)
                        </p>

                        <div className="w-24 h-0.5 bg-amber-600/50 mx-auto"></div>

                        <p className="text-xs text-slate-500 italic font-serif">
                          This certified credential hereby officially records that
                        </p>

                        <h3 className="text-3xl font-extrabold tracking-tight text-slate-800 font-serif border-b border-slate-300 w-fit mx-auto px-6 py-1">
                          {currentStudent.name}
                        </h3>

                        <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                          has successfully undergone full assessment, mastered active technical metrics, and completed the corporate curriculum with distinction to graduate from our intensive
                        </p>

                        <h4 className="text-xl font-bold tracking-tight text-indigo-900 bg-indigo-50 py-1.5 px-4 rounded-full w-fit mx-auto uppercase">
                          {currentStudent.course} Program
                        </h4>

                        <p className="text-[10px] text-slate-400 font-mono">
                          Credential Record Number: {currentStudent.studentId} • Issued on: {new Date().toLocaleDateString()}
                        </p>

                        <div className="grid grid-cols-2 gap-12 pt-6 max-w-sm mx-auto text-center border-t border-slate-100">
                          <div>
                            <div className="h-6 flex items-end justify-center font-serif italic text-xs font-bold text-slate-550 border-b border-slate-200">
                              Aditya Mathur
                            </div>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Faculty Sponsor</p>
                          </div>
                          <div>
                            <div className="h-6 flex items-end justify-center font-serif italic text-xs font-bold text-slate-550 border-b border-slate-200">
                              Dr. S. Sharma
                            </div>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Technical Registrar</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
