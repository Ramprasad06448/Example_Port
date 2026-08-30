import React, { useState } from 'react';
import {
  ArrowRight,
  Mail,
  Download,
  Terminal,
  Cpu,
  BrainCircuit,
  Eye,
  CheckCircle2,
  Sparkles,
  Camera,
  Code2,
  Database
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual' | 'photo'>('visual');
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const navOffset = 80;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomPhotoUrl(url);
      setActiveTab('photo');
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/70 via-[#f0f7ff] to-white"
    >
      {/* Background Decorative Ambient Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-indigo-200/25 rounded-full blur-2xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-100/40 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.035] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(#2563eb 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Pill Badge */}
            <div
              id="hero-status-badge"
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-blue-700 text-xs sm:text-sm font-semibold"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span>Available for Summer Internships & Opportunities</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-slate-500 font-medium text-lg sm:text-xl">
                Hi, I'm
              </p>
              <h1
                id="hero-main-name"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight"
              >
                {PERSONAL_INFO.name}
              </h1>
              <h2
                id="hero-main-role"
                className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent"
              >
                {PERSONAL_INFO.role}
              </h2>
            </div>

            {/* Academic institution tag */}
            <div className="flex items-center gap-2 text-slate-600 text-sm sm:text-base font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              <span>{PERSONAL_INFO.college}</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-md text-xs font-semibold">
                {PERSONAL_INFO.currentSemester}
              </span>
            </div>

            {/* Short Introduction Paragraph */}
            <p
              id="hero-intro-text"
              className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl font-normal"
            >
              {PERSONAL_INFO.bioIntro}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <a
                id="hero-btn-projects"
                href="#projects"
                onClick={(e) => scrollToSection(e, '#projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 active:scale-98"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-btn-contact"
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100/80 border border-blue-200 transition-all active:scale-98"
              >
                <Mail className="w-4 h-4 text-blue-600" />
                <span>Contact Me</span>
              </a>

              <a
                id="hero-btn-resume"
                href={PERSONAL_INFO.resumePdfUrl}
                download="Ramprasad_M_N_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100/90 border border-slate-300 transition-all shadow-2xs active:scale-98"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Key Focus Badges */}
            <div className="pt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <BrainCircuit className="w-3.5 h-3.5 text-blue-600" />
                Data Science
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <Eye className="w-3.5 h-3.5 text-blue-600" />
                Computer Vision & OpenCV
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <Cpu className="w-3.5 h-3.5 text-blue-600" />
                NVIDIA Jetson Nano
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-2xs">
                <Code2 className="w-3.5 h-3.5 text-blue-600" />
                Python & C
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Visual Element / Photo Placeholder */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-blue-950/5 border border-blue-100 overflow-hidden">
              
              {/* Card Window Header */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    ramprasad_workspace.py
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-md text-[11px] font-medium text-slate-300">
                  <button
                    type="button"
                    onClick={() => setActiveTab('visual')}
                    className={`px-2 py-0.5 rounded ${
                      activeTab === 'visual' ? 'bg-blue-600 text-white' : 'hover:text-white'
                    }`}
                  >
                    Interactive DS
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('photo')}
                    className={`px-2 py-0.5 rounded flex items-center gap-1 ${
                      activeTab === 'photo' ? 'bg-blue-600 text-white' : 'hover:text-white'
                    }`}
                  >
                    <Camera className="w-3 h-3" />
                    Photo Frame
                  </button>
                </div>
              </div>

              {/* View 1: Abstract Data Science & Edge Detection Computer Visualizer */}
              {activeTab === 'visual' && (
                <div className="p-5 space-y-4 bg-slate-950 text-slate-100 font-mono text-xs">
                  {/* Code snippet Header */}
                  <div className="text-slate-400 space-y-1">
                    <p className="text-blue-400">
                      <span className="text-purple-400">import</span> cv2
                    </p>
                    <p className="text-blue-400">
                      <span className="text-purple-400">import</span> numpy <span className="text-purple-400">as</span> np
                    </p>
                    <p className="text-slate-500 italic">
                      # Target: NVIDIA Jetson Nano / AI Pipeline
                    </p>
                  </div>

                  {/* Visual Node & Edge Mesh Canvas Simulation */}
                  <div className="relative h-44 rounded-xl bg-slate-900 border border-slate-800 p-3 overflow-hidden flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-1.5">
                      <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                        <Cpu className="w-3.5 h-3.5" />
                        Jetson GPU Kernel: ONLINE
                      </span>
                      <span className="text-blue-400 font-semibold">OpenCV 4.x</span>
                    </div>

                    {/* Animated Geometric Vector Grid */}
                    <div className="relative flex items-center justify-center my-auto py-2">
                      <div className="w-28 h-28 rounded-xl border border-dashed border-blue-500/40 animate-[spin_18s_linear_infinite] flex items-center justify-center">
                        <div className="w-20 h-20 rounded-lg border border-blue-400/60 bg-blue-950/40 flex items-center justify-center">
                          <Eye className="w-8 h-8 text-blue-400 animate-pulse" />
                        </div>
                      </div>

                      {/* Surrounding Node Data Indicators */}
                      <div className="absolute top-1 left-2 bg-slate-800/90 text-[10px] px-2 py-0.5 rounded border border-slate-700 text-blue-300">
                        Canny Edges: Active
                      </div>
                      <div className="absolute bottom-1 right-2 bg-slate-800/90 text-[10px] px-2 py-0.5 rounded border border-slate-700 text-emerald-300">
                        FPS: 30.2 (Jetson)
                      </div>
                    </div>

                    {/* Console Live Activity */}
                    <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
                      <span className="text-slate-400">Processing Stream...</span>
                      <span className="text-blue-400">Sobel Filter: PASS</span>
                    </div>
                  </div>

                  {/* Student Profile Quick Highlight Strip */}
                  <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-slate-200 font-sans font-semibold text-xs">
                        Ramprasad M N
                      </div>
                      <div className="text-slate-400 text-[11px] font-sans">
                        5th Sem B.E. • CGPA 7.6
                      </div>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-blue-900/60 text-blue-300 font-sans font-medium text-[11px] border border-blue-700/50">
                      Alva's Inst. Engg & Tech
                    </div>
                  </div>
                </div>
              )}

              {/* View 2: Designated Profile Photo Placeholder */}
              {activeTab === 'photo' && (
                <div className="p-6 bg-slate-50 flex flex-col items-center justify-center text-center space-y-4">
                  {customPhotoUrl ? (
                    <div className="relative group w-40 h-40 rounded-2xl overflow-hidden border-2 border-blue-400 shadow-md">
                      <img
                        src={customPhotoUrl}
                        alt="Ramprasad M N"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => setCustomPhotoUrl(null)}
                        className="absolute inset-0 bg-slate-900/70 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold transition-opacity"
                      >
                        Reset Photo
                      </button>
                    </div>
                  ) : (
                    <div className="w-36 h-36 rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50 flex flex-col items-center justify-center p-4 text-blue-700">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-2">
                        <Camera className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-semibold">Profile Photo</span>
                      <span className="text-[10px] text-slate-500 mt-0.5">
                        Placeholder Slot
                      </span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <p className="text-xs text-slate-600 font-medium">
                      {customPhotoUrl ? 'Custom photo loaded' : 'Official photo upload placeholder'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Optional: Preview your photo on this portfolio anytime.
                    </p>
                  </div>

                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Upload Custom Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              )}

              {/* Bottom Quick Feature Tag */}
              <div className="bg-blue-50/90 px-4 py-2.5 border-t border-blue-100 flex items-center justify-between text-xs text-slate-700">
                <span className="font-semibold text-blue-800">Status</span>
                <span className="flex items-center gap-1 text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  5th Sem Student @ Alva's
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
