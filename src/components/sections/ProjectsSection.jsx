import { motion } from 'framer-motion';
import {
  FolderGit2,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Eye,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { GithubIcon } from '../ui/SocialIcons';
import { PROJECTS } from '../../data/portfolioData';

export function ProjectsSection() {
  const featuredProject = PROJECTS.find((project) => project.featured);
  const standardProjects = PROJECTS.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="What I'm building"
          description="Engineering projects spanning multimodal classroom intelligence, algorithm visualization, mobile travel experiences, and autonomous AI data analysis."
        />

        {/* Lead Featured Project Card */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="mb-8"
          >
            <article className="glass-card glass-card-hover rounded-2xl overflow-hidden relative group border border-[#3B82F6]/30">
              <div
                aria-hidden="true"
                className={`h-1.5 w-full bg-gradient-to-r ${featuredProject.accent}`}
              />

              {/* Subtle electric-blue ambient corner glow */}
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-72 h-72 bg-[#2563EB]/15 rounded-full blur-[96px] pointer-events-none group-hover:bg-[#3B82F6]/25 transition-colors duration-300"
              />

              <div className="relative p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-start">
                {/* Left: Title, Description, Tech Badges & GitHub Button */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-5">
                      <div className="p-2.5 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[#60A5FA]">
                        <Eye className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[#2563EB]/15 text-[#60A5FA] border border-[#3B82F6]/35">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        {featuredProject.status}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-50 group-hover:text-[#60A5FA] transition-colors">
                      {featuredProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono text-[#93C5FD] mt-1.5">
                      {featuredProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-6 border-t border-white/10">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#080B14]/85 text-[#93C5FD] border border-[#3B82F6]/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] text-white font-semibold text-sm shadow-lg shadow-[#2563EB]/25 transition-all hover:-translate-y-0.5"
                    >
                      <GithubIcon className="w-4 h-4" />
                      View GitHub Repository
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Right: Key Features Panel */}
                <div className="lg:col-span-5 bg-[#080B14]/70 border border-white/10 rounded-xl p-5 sm:p-6">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] mb-4">
                    Key System Capabilities
                  </h4>
                  <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                    {featuredProject.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                    Note: Engagement indicators are heuristic estimates rather than
                    scientifically validated attention measurements, and audio analysis
                    operates at the classroom level without identifying individual speakers.
                  </p>
                </div>
              </div>
            </article>
          </motion.div>
        )}

        {/* Existing Three Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {standardProjects.map((project, index) => (
            <GlassCard
              key={project.id}
              delay={index * 0.1}
              as="article"
              className="flex flex-col justify-between overflow-hidden relative group"
            >
              {/* Subtle top gradient accent */}
              <div
                aria-hidden="true"
                className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`}
              />

              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#60A5FA]">
                    <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-50 group-hover:text-[#60A5FA] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-[#93C5FD] mt-1">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-400 flex-1">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#080B14]/80 text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors group/link"
                  >
                    View on GitHub
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
