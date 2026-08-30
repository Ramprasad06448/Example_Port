import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  Database,
  Table,
  BrainCircuit,
  Cpu,
  Eye,
  Scan,
  CircuitBoard,
  Layers,
  Sparkles,
  CheckCircle,
  Tag
} from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { SkillCategory, SkillLevel } from '../types';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories: (SkillCategory | 'All')[] = [
    'All',
    'Programming',
    'Data & Development',
    'Data Science',
    'Computer Vision'
  ];

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  // Icon mapping helper
  const renderSkillIcon = (iconName: string) => {
    const iconProps = { className: "w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" };
    switch (iconName) {
      case 'Code2':
        return <Code2 {...iconProps} />;
      case 'Terminal':
        return <Terminal {...iconProps} />;
      case 'Database':
        return <Database {...iconProps} />;
      case 'Sheet':
        return <Table {...iconProps} />;
      case 'BrainCircuit':
        return <BrainCircuit {...iconProps} />;
      case 'Cpu':
        return <Cpu {...iconProps} />;
      case 'Eye':
        return <Eye {...iconProps} />;
      case 'Scan':
        return <Scan {...iconProps} />;
      case 'CircuitBoard':
        return <CircuitBoard {...iconProps} />;
      default:
        return <Code2 {...iconProps} />;
    }
  };

  // Level badge styling
  const renderLevelBadge = (level: SkillLevel) => {
    switch (level) {
      case 'Developing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Developing
          </span>
        );
      case 'Familiar':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            Familiar
          </span>
        );
      case 'Learning':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            Learning
          </span>
        );
      case 'Beginner':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
            Beginner
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="skills" className="py-20 lg:py-28 bg-[#f0f7ff]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            Capabilities & Tools
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technical Skills
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Practical skills developed through coursework, self-study, and hands-on computer vision projects.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="group bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Card Top: Icon & Level Badge */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center group-hover:bg-blue-100/70 transition-colors">
                    {renderSkillIcon(skill.iconName)}
                  </div>
                  {renderLevelBadge(skill.level)}
                </div>

                {/* Skill Name & Category */}
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {skill.name}
                </h3>
                <div className="text-xs font-medium text-slate-400 mb-3 flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {skill.category}
                </div>

                {/* Honest description of what is practiced */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Card Footer: Real-world alignment note */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-mono">Status: {skill.level}</span>
                <span className="text-blue-600 font-medium">B.E. Coursework & Lab</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Skill Evaluation */}
        <div className="mt-12 max-w-2xl mx-auto p-4 rounded-xl bg-white border border-blue-100 text-center shadow-2xs">
          <p className="text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Student Profile Note:</span> Proficiency levels are classified based on current academic progress and practical project work without arbitrary percentage metrics.
          </p>
        </div>

      </div>
    </section>
  );
};
