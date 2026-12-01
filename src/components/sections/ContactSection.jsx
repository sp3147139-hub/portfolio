import { useState } from 'react';
import { MapPin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../ui/SocialIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-24 bg-[#101827]/35 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description="Open to software engineering internships, AI/ML collaborations, and technical conversations."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-slate-100 mb-2">Direct Links</h3>
              <p className="text-sm text-slate-400 mb-5">
                Reach out directly on LinkedIn or explore my repositories on GitHub.
              </p>

              <div className="space-y-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#080B14]/75 border border-white/10 hover:border-[#3B82F6]/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#2563EB]/15 text-[#60A5FA]">
                      <Linkedin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">LinkedIn</p>
                      <p className="text-xs text-slate-400">Connect professionally</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#60A5FA] transition-colors"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#080B14]/75 border border-white/10 hover:border-[#3B82F6]/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#2563EB]/15 text-[#60A5FA]">
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">GitHub</p>
                      <p className="text-xs text-slate-400">@sp3147139-hub</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#60A5FA] transition-colors"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="mt-5 pt-5 border-t border-white/10 flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </GlassCard>
          </div>

          {/* Message Form */}
          <GlassCard className="lg:col-span-7 p-6 sm:p-8" delay={0.08} hover={false}>
            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[#60A5FA] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-100">
                  Thanks for reaching out, {formData.name}!
                </h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Your message has been prepared. For the fastest response, feel free to
                  connect directly on LinkedIn as well.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white text-sm font-medium transition-colors"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    Message on LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, opportunity, or question..."
                    className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-slate-100 placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm shadow-lg shadow-[#2563EB]/25 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
