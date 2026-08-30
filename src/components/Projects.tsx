import React, { useState } from 'react';
import {
  FolderGit2,
  ExternalLink,
  Github,
  Cpu,
  Eye,
  Scan,
  Terminal,
  Layers,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'canny' | 'sobel' | 'original'>('canny');
  const project = FEATURED_PROJECTS[0];

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#f0f7ff]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            Hands-On Development
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured Project
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Practical application in embedded computer vision, real-time image processing, and hardware acceleration.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Featured Project Showcase Container */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800 transition-all duration-300">
            
            {/* Top Bar / Hardware Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  Target Device: NVIDIA Jetson Nano (128-core Maxwell GPU)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-blue-300 border border-slate-700 font-mono">
                  OpenCV 4.x
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-emerald-300 border border-slate-700 font-mono">
                  Python 3.x
                </span>
              </div>
            </div>

            {/* Main Content Grid: Visualizer & Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              
              {/* Left Column: Interactive Computer Vision Simulation Graphic */}
              <div className="lg:col-span-6 p-6 sm:p-8 bg-slate-950/80 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
                      <Scan className="w-3.5 h-3.5 text-blue-400" />
                      Computer Vision Pipeline Simulation
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      Resolution: 640x480
                    </span>
                  </div>

                  {/* Visual Simulation Canvas Container */}
                  <div className="relative w-full aspect-4/3 rounded-2xl bg-slate-900 border border-slate-700/80 overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                    
                    {/* Background Grid */}
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{
                        backgroundImage: `linear-gradient(to right, #2563eb 1px, transparent 1px), linear-gradient(to bottom, #2563eb 1px, transparent 1px)`,
                        backgroundSize: '24px 24px'
                      }}
                    />

                    {/* Mode Specific Graphics */}
                    {filterMode === 'canny' && (
                      <div className="relative z-10 flex flex-col items-center space-y-3">
                        <div className="w-28 h-28 rounded-2xl border-2 border-dashed border-blue-400 bg-blue-950/50 flex items-center justify-center shadow-lg shadow-blue-500/20">
                          <Scan className="w-14 h-14 text-blue-300 animate-pulse" />
                        </div>
                        <div className="bg-slate-950/90 px-3 py-1.5 rounded-lg border border-blue-500/40 text-[11px] font-mono text-blue-300">
                          Canny Filter: High/Low Threshold Applied
                        </div>
                      </div>
                    )}

                    {filterMode === 'sobel' && (
                      <div className="relative z-10 flex flex-col items-center space-y-3">
                        <div className="w-28 h-28 rounded-2xl border-2 border-indigo-400 bg-indigo-950/50 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                          <Eye className="w-14 h-14 text-indigo-300" />
                        </div>
                        <div className="bg-slate-950/90 px-3 py-1.5 rounded-lg border border-indigo-500/40 text-[11px] font-mono text-indigo-300">
                          Sobel Gradient: dX + dY Matrices
                        </div>
                      </div>
                    )}

                    {filterMode === 'original' && (
                      <div className="relative z-10 flex flex-col items-center space-y-3">
                        <div className="w-28 h-28 rounded-2xl border-2 border-emerald-400 bg-emerald-950/50 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                          <Terminal className="w-14 h-14 text-emerald-300" />
                        </div>
                        <div className="bg-slate-950/90 px-3 py-1.5 rounded-lg border border-emerald-500/40 text-[11px] font-mono text-emerald-300">
                          Raw Video Feed (BGR Color Space)
                        </div>
                      </div>
                    )}

                    {/* Overlay Diagnostics */}
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-md border border-slate-800">
                      <span>FPS: 28-30</span>
                      <span>Latency: 14ms</span>
                      <span className="text-emerald-400">Jetson Nano OK</span>
                    </div>
                  </div>
                </div>

                {/* Filter Selector Controls */}
                <div className="mt-4 pt-4 border-t border-slate-800/80">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span className="font-semibold flex items-center gap-1">
                      <Sliders className="w-3.5 h-3.5 text-blue-400" />
                      Simulate Algorithm Mode:
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setFilterMode('canny')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium transition-all ${
                        filterMode === 'canny'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      Canny Edge
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilterMode('sobel')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium transition-all ${
                        filterMode === 'sobel'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      Sobel Filter
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilterMode('original')}
                      className={`py-1.5 px-2 rounded-lg text-xs font-mono font-medium transition-all ${
                        filterMode === 'original'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
                      }`}
                    >
                      Raw Input
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Project Details & Action Buttons */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
                    {project.tagline}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Execution Points */}
                  <div className="mt-6 space-y-2.5">
                    <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                      Key Highlights:
                    </div>
                    {project.keyPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-6">
                    <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2.5">
                      Technologies & Libraries:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-blue-300 border border-slate-700 shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons & Notice */}
                <div className="pt-6 border-t border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      id="project-btn-view"
                      href={project.demoUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Project details preview: This edge detection project was developed on NVIDIA Jetson Nano using Python and OpenCV. Live repository link will be attached upon publication.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-sm active:scale-98"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>View Project</span>
                    </a>

                    <a
                      id="project-btn-github"
                      href={project.githubUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        alert('GitHub repository placeholder: The repository for this project is currently maintained in local environment.');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors active:scale-98"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Project links are currently in academic showcase placeholder mode.</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
