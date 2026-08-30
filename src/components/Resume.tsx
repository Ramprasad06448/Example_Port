import React from 'react';
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Info
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <FileText className="w-3.5 h-3.5" />
            Curriculum Vitae
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Resume
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Interested in my profile? Download my resume to learn more about my education, skills, and projects.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Resume Card Display */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-700 relative overflow-hidden">
            
            {/* Ambient subtle glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              
              {/* Document Overview & Highlights */}
              <div className="space-y-4 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-mono">
                  <span>Document: resume.pdf</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-slate-300 text-sm max-w-md leading-relaxed">
                  Comprehensive academic resume outlining coursework in Computer Science & Data Science, programming capabilities, and computer vision project implementation.
                </p>

                {/* Included Resume Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>B.E. CSE (Data Science) 7.6 CGPA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>NVIDIA Jetson Nano Project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Python, C, SQL & OpenCV</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>Verified Academic Timeline</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3.5 w-full sm:w-auto shrink-0">
                {/* 
                  IMPORTANT DEVELOPER NOTE:
                  To update your resume with your latest official document,
                  simply place your PDF file in the /public directory with the exact filename:
                  "resume.pdf"
                */}
                <a
                  id="resume-btn-download"
                  href={PERSONAL_INFO.resumePdfUrl}
                  download="Ramprasad_M_N_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 hover:scale-102 active:scale-98"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>

                <a
                  id="resume-btn-view"
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 transition-all hover:text-white"
                >
                  <ExternalLink className="w-4 h-4 text-blue-400" />
                  <span>View Resume (New Tab)</span>
                </a>
              </div>

            </div>

            {/* Bottom Developer / Recruiter Note */}
            <div className="mt-8 pt-6 border-t border-slate-700/60 flex items-start gap-2.5 text-xs text-slate-400">
              <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                Formatted for recruitment tracking systems (ATS friendly). For customized portfolio details or queries, feel free to reach out directly via email.
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
