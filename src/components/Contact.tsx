import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { CONTACT_DATA, PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isCopiedEmail, setIsCopiedEmail] = useState(false);
  const [isCopiedPhone, setIsCopiedPhone] = useState(false);
  const [submitSuccessNotice, setSubmitSuccessNotice] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long.';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    // Prepare mailto link with encoded subject and message
    const subject = encodeURIComponent(
      formData.subject.trim()
        ? `Portfolio Inquiry: ${formData.subject}`
        : `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hello Ramprasad,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nSent from your portfolio website contact form.`
    );

    const mailtoUrl = `mailto:${CONTACT_DATA.email}?subject=${subject}&body=${body}`;

    // Open default mail client
    window.location.href = mailtoUrl;

    setSubmitSuccessNotice(true);
    setTimeout(() => {
      setSubmitSuccessNotice(false);
    }, 6000);
  };

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setIsCopiedEmail(true);
      setTimeout(() => setIsCopiedEmail(false), 2500);
    } else {
      setIsCopiedPhone(true);
      setTimeout(() => setIsCopiedPhone(false), 2500);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#f0f7ff]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Communication & Inquiries
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let's Connect
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            I'm always interested in learning, collaborating on projects, and exploring internship opportunities.
          </p>
          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Details & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-all flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${CONTACT_DATA.email}`}
                      className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors break-all"
                    >
                      {CONTACT_DATA.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_DATA.email, 'email')}
                  className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-colors"
                  title="Copy email to clipboard"
                >
                  {isCopiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {isCopiedEmail && (
                <div className="mt-3 text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Email copied to clipboard!
                </div>
              )}
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-all flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Phone / Mobile
                    </div>
                    <a
                      href={`tel:${CONTACT_DATA.phone}`}
                      className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors font-mono"
                    >
                      +91 {CONTACT_DATA.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(CONTACT_DATA.phone, 'phone')}
                  className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-50 transition-colors"
                  title="Copy phone number"
                >
                  {isCopiedPhone ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {isCopiedPhone && (
                <div className="mt-3 text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Phone number copied to clipboard!
                </div>
              )}
            </div>

            {/* Social Profile Links */}
            <div className="grid grid-cols-2 gap-4">
              {/* LinkedIn Placeholder */}
              <a
                id="contact-linkedin-link"
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  alert('LinkedIn profile placeholder: You can connect with Ramprasad M N via email or update your actual LinkedIn URL.');
                }}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all flex flex-col items-start group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1 group-hover:text-blue-600">
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </div>
                <span className="text-[11px] text-slate-400 mt-0.5">Professional Network</span>
              </a>

              {/* GitHub Placeholder */}
              <a
                id="contact-github-link"
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  alert('GitHub profile placeholder: Code repositories will be linked upon public release.');
                }}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all flex flex-col items-start group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1 group-hover:text-blue-600">
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </div>
                <span className="text-[11px] text-slate-400 mt-0.5">Code Repositories</span>
              </a>
            </div>

            {/* Academic Availability Notice */}
            <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-100 text-xs text-slate-600 space-y-1">
              <div className="font-semibold text-blue-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Location & Availability
              </div>
              <p>
                Based in Karnataka, India. Open for on-site, hybrid, and remote internship opportunities in Data Science, Machine Learning, and Computer Vision.
              </p>
            </div>

          </div>

          {/* Right Column: Interactive Direct Email Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl shadow-slate-900/5">
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill in your details below. Clicking &quot;Send Message&quot; prepares a direct email to <span className="font-semibold text-slate-700">ramprasadmn@gmail.com</span>.
                </p>
              </div>

              {submitSuccessNotice && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Your email client has been launched with the message pre-filled.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-colors ${
                        formErrors.name
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-colors ${
                        formErrors.email
                          ? 'border-rose-300 bg-rose-50/30'
                          : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Subject / Topic <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Internship Opportunity / Project Collaboration"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-colors"
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Ramprasad, I saw your portfolio and would like to discuss..."
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-colors resize-none ${
                      formErrors.message
                        ? 'border-rose-300 bg-rose-50/30'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-rose-500 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-md shadow-blue-600/20 active:scale-98"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Email</span>
                </button>

                <p className="text-[11px] text-center text-slate-400 pt-1">
                  Submitting directly triggers a client-side mail draft to ramprasadmn@gmail.com.
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
