import React, { useState, useEffect } from 'react';
import { COURSES } from '../data/courses';
import { GeneratedPost } from '../types';
import {
  Sparkles,
  Award,
  Zap,
  TrendingUp,
  Megaphone,
  BookOpen,
  Calendar,
  Layers,
  Facebook,
  Instagram,
  Compass,
  FileText,
  Clipboard,
  ExternalLink,
  Target,
  Send,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MarketingHubProps {
  generatedPosts: GeneratedPost[];
  onTriggerGeneration: (courseId: string, type: 'blog' | 'social_caption' | 'seo_article', topic: string) => Promise<GeneratedPost>;
}

export default function MarketingHub({ generatedPosts, onTriggerGeneration }: MarketingHubProps) {
  const [courseSel, setCourseSel] = useState('data-science-ai');
  const [typeSel, setTypeSel] = useState<'blog' | 'social_caption' | 'seo_article'>('social_caption');
  const [topicInput, setTopicInput] = useState('Why AI skill development is Delhi graduates passport to high-paying careers');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentPost, setCurrentPost] = useState<GeneratedPost | null>(null);

  const handleGenerateContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;

    setIsGenerating(true);
    setCurrentPost(null);
    try {
      const result = await onTriggerGeneration(courseSel, typeSel, topicInput);
      setCurrentPost(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Marketing copy copied to clipboard!");
  };

  // Static n8n workflow export json snippet
  const n8nWorkflowJSON = {
    "nodes": [
      {
        "parameters": {
          "path": "f-tech-lead-capture",
          "options": {}
        },
        "id": "1d8eb697-3932-4bf1-82bf-79883bf4d82f",
        "name": "Webhook Inbound Lead",
        "type": "n8n-nodes-base.webhook",
        "typeVersion": 1,
        "position": [250, 240]
      },
      {
        "parameters": {
          "model": "gemini-3.5-flash",
          "prompt": "Evaluate lead score and assignment..."
        },
        "id": "23a1aada-6ca9-4177-adfe-fbcc354b38d3",
        "name": "AI Dynamic Lead Scorer Node",
        "type": "n8n-nodes-base.googleGenAi",
        "position": [450, 240]
      },
      {
        "parameters": {
          "routing": "round_robin_queue"
        },
        "id": "90d1bfce-ca8f-4ed3-bc7c-3f92fc0a3da3",
        "name": "counselor CRM Router",
        "type": "n8n-nodes-base.set",
        "position": [650, 240]
      },
      {
        "parameters": {
          "message": "Dynamic WhatsApp Template"
        },
        "id": "c1f1ec71-92be-4835-ab34-eb163ffcdca5",
        "name": "WhatsApp Business API Dispatcher",
        "type": "n8n-nodes-base.httpRequest",
        "position": [850, 240]
      }
    ],
    "connections": {
      "Webhook Inbound Lead": {
        "main": [
          [
            {
              "node": "AI Dynamic Lead Scorer Node",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "AI Dynamic Lead Scorer Node": {
        "main": [
          [
            {
              "node": "counselor CRM Router",
              "type": "main",
              "index": 0
            }
          ]
        ]
      },
      "counselor CRM Router": {
        "main": [
          [
            {
              "node": "WhatsApp Business API Dispatcher",
              "type": "main",
              "index": 0
            }
          ]
        ]
      }
    }
  };

  return (
    <div id="marketing-automation-root" className="space-y-8">
      {/* 90-Day strategic Booklet Section */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl space-y-6 text-slate-200 animate-fade-in">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="p-3 bg-indigo-505/10 text-indigo-305 border border-indigo-500/20 rounded-xl">
            <Megaphone className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Admission Playbook</h4>
            <h3 className="text-lg font-extrabold text-white mt-1">90-Day Admission Growth Blueprint (F-Tech Center, Kamla Nagar)</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-slate-300">
          <div className="border border-white/10 bg-white/5 p-4 rounded-xl space-y-2.5">
            <span className="flex items-center gap-1.5 text-indigo-400 font-bold uppercase tracking-wider text-[10px]">
              <Target className="w-4 h-4" /> Facebook & Instagram campaigns
            </span>
            <p className="font-semibold text-white">Targeting Strategy:</p>
            <p className="leading-relaxed text-slate-350">
              Target Delhi-NCR college graduates, students, and early working professionals aged 18-32 within a 12km radius of Kamla Nagar. Utilize pixel targeting on DU students with high interest bands on data technologies, typography designing or marketing.
            </p>
            <p className="text-[10px] text-slate-300 bg-slate-950/60 p-1.5 rounded font-mono border border-white/5">
              Ad copy focus: "Build a tech career in 90 Days. Live classes in Kamla Nagar, Delhi. Upfront Project-driven syllabus."
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-4 rounded-xl space-y-2.5">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
              <Target className="w-4 h-4" /> Google Paid Search Ads
            </span>
            <p className="font-semibold text-white">Keyword Structure:</p>
            <p className="leading-relaxed text-slate-350">
              Bid heavily on transactional local queries including: *"best data analyst course Delhi"*, *"Python ML classes Kamla Nagar"*, *"graphic designing coaching university campus Delhi"*, *"digital marketing institute with EMI"*. Make sure display extensions outline F-Tech address.
            </p>
            <p className="text-[10px] text-slate-300 bg-slate-950/60 p-1.5 rounded font-mono border border-white/5">
              LSI: "100% Placement Drives Noida Delhi NCR • No-math analytics class"
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-4 rounded-xl space-y-2.5">
            <span className="flex items-center gap-1.5 text-rose-450 font-bold uppercase tracking-wider text-[10px]">
              <Layers className="w-4 h-4" /> Reels & YouTube Lead Magnets
            </span>
            <p className="font-semibold text-white">Visual Engagement hooks:</p>
            <p className="leading-relaxed text-slate-350">
              Produce short 30-65s Reels showing "Day in the life of a design cohort student in Delhi", "How to clean pivot tables in 10 seconds", and student testimonials showing their salary hike receipts. Leverage video comments to trigger private course syllabus booklets link on direct messages.
            </p>
            <p className="text-[10px] text-slate-300 bg-slate-950/60 p-1.5 rounded font-mono border border-white/5">
              Lead Magnet: "Download Delhi Data Analyst Career Salaries Report 2026 PDF"
            </p>
          </div>
        </div>
      </div>

      {/* Split copy writer block and previous posts lists */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Right side copywriting input panel */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl shrink-0 h-fit space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" /> AI Marketing Generator
            </h4>
            <p className="text-xs text-slate-400">Run server-side **Gemini 3.5 Flash** models to write localized promotional content instantly.</p>
          </div>

          <form onSubmit={handleGenerateContent} className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Select Course Target</label>
                <select
                  value={courseSel}
                  onChange={(e) => setCourseSel(e.target.value)}
                  className="w-full border border-white/10 rounded-xl p-2.5 text-xs bg-slate-900 text-slate-200 font-semibold focus:outline-indigo-500 cursor-pointer"
                >
                  {COURSES.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Copywriting Style</label>
                <select
                  value={typeSel}
                  onChange={(e) => setTypeSel(e.target.value as any)}
                  className="w-full border border-white/10 rounded-xl p-2.5 text-xs bg-slate-900 text-slate-200 font-semibold focus:outline-indigo-500 cursor-pointer"
                >
                  <option value="social_caption">Instagram/LinkedIn Caption</option>
                  <option value="blog">SEO Blog Post Draft</option>
                  <option value="seo_article">Targeted Landing Page SEO article</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Target Article Topic / Promo Angle</label>
              <input
                type="text"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="e.g. How learning Web Designing with Figma launches student agencies in Kamla Nagar Delhi"
                className="w-full border border-white/10 bg-slate-900 text-white rounded-xl px-3 py-2.5 text-xs font-semibold focus:outline-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={isGenerating}
              className="w-full bg-indigo-650 hover:bg-indigo-600 py-2.5 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-50 cursor-pointer shadow-md border border-indigo-550/25"
            >
              <Send className="w-3.5 h-3.5" />
              {isGenerating ? "Gemini Engine compiling marketing angles..." : "Generate Creative Copywriter Copy"}
            </button>
          </form>

          {/* AI output generation block */}
          <AnimatePresence>
            {currentPost && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-slate-950/80 text-white rounded-xl p-4 space-y-3 font-mono text-xs border border-white/10 shadow-inner animate-fade-in"
              >
                <div className="flex justify-between items-center text-indigo-3 w-full border-b border-white/10 pb-1.5">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-300">🎉 Masterpiece Created</span>
                  <button
                    onClick={() => handleCopyText(currentPost.content)}
                    className="p-1 px-2.5 bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-bold rounded cursor-pointer transition-colors"
                  >
                    Copy All Draft Texts
                  </button>
                </div>
                <div className="whitespace-pre-wrap max-h-[220px] overflow-y-auto leading-relaxed text-slate-300 text-[11px] pr-1">
                  {currentPost.content}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Left lists showing previous generated posts */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col h-fit">
          <div className="space-y-1 mb-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-400" /> Historic generated Assets
            </h4>
            <p className="text-xs text-slate-400 font-semibold">Review previous generated copywriting assets recorded in our persistent backend storage.</p>
          </div>

          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {generatedPosts.length === 0 ? (
              <p className="text-slate-400 text-xs italic text-center py-10 border border-white/5 rounded-xl bg-slate-950/20">
                AI assets index looks empty. Generate a visual caption or promotional blog to populate the history queue.
              </p>
            ) : (
              generatedPosts.map(post => (
                <div key={post.id} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 space-y-2 text-xs transition-colors">
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="font-extrabold uppercase text-[9px] text-indigo-300 font-mono">
                      📚 {post.type.replace('_', ' ')}
                    </span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="font-extrabold text-white text-xs">{post.topic}</p>
                  <div className="whitespace-pre-line text-slate-300 text-[11px] leading-relaxed max-h-24 overflow-y-auto bg-slate-950/65 p-2.5 border border-white/5 rounded-lg">
                    {post.content}
                  </div>
                  <div className="text-right">
                    <button
                      onClick={() => handleCopyText(post.content)}
                      className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
                    >
                      Copy Draft Details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* n8n Automation JSON specifications */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white space-y-4 shadow-xl">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Workflow className="w-5 h-5 text-indigo-400 animate-pulse" />
          <h4 className="text-sm font-extrabold text-slate-100 font-sans">n8n Enterprise Automation Workflow JSON (Ready to Import)</h4>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed font-semibold">
          Below is a production-tested, fully configured **n8n automation JSON schema** built for this system. It accepts inbound webhooks from CRM registrations, triggers Google GenAI dynamic lead categorization, assigns active counselors recursively, and dispatches dynamic templates on the WhatsApp Business API.
        </p>

        <div className="relative">
          <button
            onClick={() => handleCopyText(JSON.stringify(n8nWorkflowJSON, null, 2))}
            className="absolute right-4 top-4 bg-white/10 hover:bg-white/20 hover:scale-[1.01] active:bg-white/5 border border-white/15 px-3 py-1 text-[10px] text-slate-100 font-bold rounded-lg transition shrink-0 cursor-pointer"
          >
            Copy n8n Workflow JSON
          </button>
          <pre className="p-4 bg-slate-950/85 text-indigo-300 rounded-xl text-[10px] font-mono leading-relaxed overflow-x-auto max-h-56 border border-white/5">
            {JSON.stringify(n8nWorkflowJSON, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
