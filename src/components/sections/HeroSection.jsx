import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Terminal,
  Sparkles,
  ChevronDown,
  GraduationCap,
} from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../ui/SocialIcons';
import { PERSONAL_INFO } from '../../data/portfolioData';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Masked Grid Background & Restrained Ambient Electric-Blue Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.7, 0.45], scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-[128px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-1/5 w-[28rem] h-[28rem] bg-[#3B82F6]/15 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Clear Visual Hierarchy & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101827]/90 border border-[#3B82F6]/30 text-xs sm:text-sm text-slate-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Software Engineering &amp; AI/ML • Class of {PERSONAL_INFO.graduationYear}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-50 leading-[1.08]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#2563EB] bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-xl sm:text-2xl font-display font-semibold text-slate-200 tracking-tight"
            >
              Building AI systems, algorithm visualizers &amp; cross-platform software.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              Focused on Python, AI/ML, Data Structures &amp; Algorithms, React, Flutter,
              and Firebase—turning core computer science into practical applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                {PERSONAL_INFO.university}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#2563EB]/25 transition-all hover:-translate-y-0.5 group"
              >
                Explore Projects
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101827]/85 hover:bg-[#101827] border border-white/10 hover:border-[#3B82F6]/50 text-slate-200 font-medium text-sm sm:text-base transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101827]/85 hover:bg-[#101827] border border-white/10 hover:border-[#3B82F6]/50 text-slate-200 font-medium text-sm sm:text-base transition-all"
              >
                <Linkedin className="w-4 h-4 text-[#60A5FA]" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          {/* Right Column: Developer Profile Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
              <div className="px-4 py-3 bg-[#101827]/95 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  suhas.config.js
                </span>
              </div>

              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-2 text-slate-300">
                <p>
                  <span className="text-[#60A5FA]">const</span>{' '}
                  <span className="text-slate-100">developer</span> = {'{'}
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-400">&quot;Suhas Patil&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">location:</span>{' '}
                  <span className="text-emerald-400">&quot;Pune, India&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">education:</span>{' '}
                  <span className="text-emerald-400">&quot;DPGU (2029)&quot;</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">stack:</span> [
                </p>
                <p className="pl-8 text-[#93C5FD]">
                  &quot;Python&quot;, &quot;AI/ML&quot;, &quot;SQL&quot;, &quot;DSA&quot;,
                </p>
                <p className="pl-8 text-[#93C5FD]">
                  &quot;React&quot;, &quot;Flutter&quot;, &quot;Firebase&quot;
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-slate-400">featured:</span>{' '}
                  <span className="text-sky-300">
                    &quot;Multimodal Attendance &amp; Engagement Agent&quot;
                  </span>
                </p>
                <p>{'}'};</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-xs font-mono text-slate-500 hover:text-[#60A5FA] transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
