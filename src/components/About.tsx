import React from 'react';
import {
  GraduationCap,
  Award,
  BookOpen,
  Code2,
  Languages,
  Sparkles,
  Layers,
  CheckCircle2,
  Compass
} from 'lucide-react';
import { PERSONAL_INFO, STATS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            Background & Academics
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main About Story / Content */}
          <div className="lg:col-span-7 space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/40 border border-blue-100/80 shadow-xs">
              <p className="text-slate-700 leading-relaxed font-normal">
                {PERSONAL_INFO.aboutText}
              </p>
            </div>

            {/* Core Academic & Learning Pillars */}
            <div className="space-y-4 pt-2">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                Key Focus & Interests
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-colors">
                  <div className="font-semibold text-slate-900 text-sm mb-1">
                    Data Science & Analytics
                  </div>
                  <p className="text-xs text-slate-600 leading-normal">
                    Building foundational skills in structured data handling, analytical methods, and data-driven problem solving.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-colors">
                  <div className="font-semibold text-slate-900 text-sm mb-1">
                    Computer Vision & Image Processing
                  </div>
                  <p className="text-xs text-slate-600 leading-normal">
                    Hands-on exploration of OpenCV algorithms, edge detection, and embedded computing on NVIDIA Jetson Nano.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-colors">
                  <div className="font-semibold text-slate-900 text-sm mb-1">
                    Machine Learning Fundamentals
                  </div>
                  <p className="text-xs text-slate-600 leading-normal">
                    Studying core algorithms, regression, classification principles, and model evaluation metrics.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-colors">
                  <div className="font-semibold text-slate-900 text-sm mb-1">
                    Applied Programming
                  </div>
                  <p className="text-xs text-slate-600 leading-normal">
                    Writing clean Python and C code to implement practical engineering coursework and projects.
                  </p>
                </div>
              </div>
            </div>

            {/* Language Proficiency Strip */}
            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Languages className="w-4 h-4 text-blue-600" />
                <span>Languages Known:</span>
              </div>
              <div className="flex items-center gap-2">
                {PERSONAL_INFO.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 rounded-md text-xs font-semibold bg-white text-blue-900 border border-blue-200 shadow-2xs"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Statistics & Academic Metrics */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl shadow-slate-900/10 relative overflow-hidden">
              
              {/* Subtle background decoration */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-blue-400" />
                Academic Snapshot
              </h3>

              {/* 2x2 Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.id}
                    className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 flex flex-col justify-between"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono tracking-tight">
                      {stat.value}
                    </div>
                    <div className="mt-2">
                      <div className="text-xs font-semibold text-slate-200">
                        {stat.label}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {stat.sublabel}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Institution Card Inside Snapshot */}
              <div className="mt-6 pt-6 border-t border-slate-800 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-950 text-blue-400 border border-blue-800/50 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">
                      Current Institution
                    </div>
                    <div className="text-sm font-bold text-white">
                      {PERSONAL_INFO.college}
                    </div>
                    <div className="text-xs text-blue-300 mt-0.5">
                      B.E. Computer Science & Engineering (Data Science)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/40 px-3 py-2 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Actively building foundational practical projects</span>
                </div>
              </div>
            </div>

            {/* Quick Note Card */}
            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200/70 text-xs text-slate-700 space-y-2">
              <div className="font-bold text-blue-900 flex items-center gap-1.5 text-sm">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Continuous Learning Ethos
              </div>
              <p className="leading-relaxed">
                Currently dedicating time to strengthening programming logic in Python and C, diving into computer vision techniques with OpenCV, and exploring machine learning algorithms.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
