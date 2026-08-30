import React from 'react';
import {
  GraduationCap,
  Calendar,
  Building2,
  Award,
  BookOpen,
  MapPin,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Education
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Consistent academic progression from secondary schooling to specialized engineering degree.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical central timeline line */}
          <div className="hidden sm:block absolute left-8 lg:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-blue-500 via-blue-300 to-slate-200 pointer-events-none" />

          <div className="space-y-12 sm:space-y-16">
            {EDUCATION_LIST.map((edu, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={edu.id}
                  className="relative flex flex-col sm:flex-row items-start group"
                >
                  {/* Timeline node icon */}
                  <div className="hidden sm:flex absolute left-8 lg:left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-white border-2 border-blue-500 text-blue-600 shadow-md items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 z-10">
                    <GraduationCap className="w-6 h-6" />
                  </div>

                  {/* Card wrapper layout for alternating sides on lg */}
                  <div
                    className={`w-full sm:pl-20 lg:pl-0 ${
                      isEven ? 'lg:pr-14 lg:text-right lg:w-1/2' : 'lg:pl-14 lg:ml-auto lg:w-1/2'
                    }`}
                  >
                    <div className="bg-[#f0f7ff]/40 rounded-2xl p-6 sm:p-8 border border-slate-200/90 hover:border-blue-300 shadow-2xs hover:shadow-lg transition-all duration-300 space-y-4">
                      
                      {/* Badge / Status Tag */}
                      <div className={`flex flex-wrap items-center gap-2 ${isEven ? 'lg:justify-end' : 'justify-start'}`}>
                        {edu.currentStatus && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                            {edu.currentStatus}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <Award className="w-3.5 h-3.5" />
                          {edu.score}
                        </span>
                      </div>

                      {/* Degree Title */}
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                        {edu.degree}
                      </h3>

                      {/* Institution & Field */}
                      <div className="space-y-1.5 text-sm text-slate-600 font-medium">
                        <div className={`flex items-center gap-2 ${isEven ? 'lg:justify-end' : 'justify-start'}`}>
                          <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                          <span className="text-slate-800 font-semibold">{edu.institution}</span>
                        </div>
                        {edu.field && (
                          <div className={`flex items-center gap-2 text-xs text-slate-500 ${isEven ? 'lg:justify-end' : 'justify-start'}`}>
                            <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{edu.field}</span>
                          </div>
                        )}
                      </div>

                      {/* Score Highlight Box */}
                      <div className={`p-3 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                        <span className="text-xs font-medium text-slate-500">{edu.scoreLabel}</span>
                        <span className="text-sm font-bold font-mono text-blue-700">{edu.score}</span>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 pt-2 border-t border-slate-200/60">
                        {edu.highlights.map((item, idx) => (
                          <div
                            key={idx}
                            className={`flex items-start gap-2 text-xs text-slate-600 leading-relaxed ${
                              isEven ? 'lg:flex-row-reverse lg:text-right' : 'text-left'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
