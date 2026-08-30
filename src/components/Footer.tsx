import React from 'react';
import { Mail, Linkedin, Github, Heart, ArrowUp, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, CONTACT_DATA, NAV_ITEMS } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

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

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
            {/* Brand & Role Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                R
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs text-blue-400 font-medium">
                  {PERSONAL_INFO.role}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              B.E. Computer Science and Engineering (Data Science) student at Alva’s Institute of Engineering and Technology. Passionate about machine learning, computer vision, and building impactful engineering solutions.
            </p>

            <div className="text-xs text-slate-500">
              Karnataka, India • 5th Semester • CGPA 7.6
            </div>
          </div>

          {/* Quick Section Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Quick Navigation
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-slate-400 hover:text-blue-400 transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Profiles & Contact Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Connect With Me
            </div>
            
            <div className="flex items-center gap-3 pt-1">
              <a
                id="footer-email-link"
                href={`mailto:${CONTACT_DATA.email}`}
                aria-label="Send Email to Ramprasad M N"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                id="footer-linkedin-link"
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  alert('LinkedIn profile placeholder: You can update your official profile URL in the data configuration.');
                }}
                aria-label="Ramprasad M N LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                id="footer-github-link"
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  alert('GitHub profile placeholder: Code repositories will be linked upon public release.');
                }}
                aria-label="Ramprasad M N GitHub Profile"
                className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-all border border-slate-700"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 text-xs text-slate-400">
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline inline-flex items-center gap-1"
              >
                View Academic Resume (PDF)
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Scroll-to-Top Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © 2026 Ramprasad M N. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
