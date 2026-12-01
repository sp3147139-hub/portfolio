import { User, Code2, Cpu, MapPin, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

const FOCUS_PILLARS = [
  {
    icon: Cpu,
    title: 'AI/ML & Data Systems',
    description:
      'Exploring autonomous AI workflows and analytical tooling with Python and SQL.',
  },
  {
    icon: Code2,
    title: 'Algorithms & Visualization',
    description:
      'Strengthening core computer science fundamentals by turning abstract DSA logic into interactive visuals.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering with clarity, curiosity, and strong fundamentals"
          description="Computer Science undergraduate focused on bridging algorithmic problem solving, AI/ML, and modern application engineering."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <GlassCard className="lg:col-span-7 p-6 sm:p-8" hover={false}>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#60A5FA]">
                <User className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100">
                Who I Am
              </h3>
            </div>

            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m <strong className="text-white font-semibold">{PERSONAL_INFO.name}</strong>, an
                undergraduate student at{' '}
                <strong className="text-white font-semibold">{PERSONAL_INFO.university}</strong>{' '}
                (Class of {PERSONAL_INFO.graduationYear}), based in {PERSONAL_INFO.location}.
              </p>
              <p>
                My technical journey centers on combining strong computer science fundamentals—especially{' '}
                <span className="text-[#93C5FD]">Data Structures &amp; Algorithms</span> and{' '}
                <span className="text-[#93C5FD]">Python</span>—with applied{' '}
                <span className="text-[#93C5FD]">AI/ML</span> and full-stack app development using{' '}
                <span className="text-[#93C5FD]">React</span>,{' '}
                <span className="text-[#93C5FD]">Flutter</span>, and{' '}
                <span className="text-[#93C5FD]">Firebase</span>.
              </p>
              <p>
                Right now, I&apos;m actively building projects like{' '}
                <span className="text-slate-100 font-medium">AlgoVision-AI</span>,{' '}
                <span className="text-slate-100 font-medium">BuddyGo</span>, and{' '}
                <span className="text-slate-100 font-medium">DataGenius</span> to deepen my
                engineering craft and solve real-world problems cleanly.
              </p>
            </div>
          </GlassCard>

          {/* Snapshot & Focus Pillars */}
          <div className="lg:col-span-5 space-y-5">
            <GlassCard className="p-6" delay={0.08}>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#60A5FA] mb-4">
                Quick Profile
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/5">
                  <dt className="inline-flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    Location
                  </dt>
                  <dd className="text-slate-100 font-medium text-right">
                    {PERSONAL_INFO.location}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/5">
                  <dt className="inline-flex items-center gap-2 text-slate-400">
                    <GraduationCap className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                    University
                  </dt>
                  <dd className="text-slate-100 font-medium text-right">
                    DPGU School of Technology and Research
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Expected Graduation</dt>
                  <dd className="font-mono text-[#60A5FA] font-medium">
                    {PERSONAL_INFO.graduationYear}
                  </dd>
                </div>
              </dl>
            </GlassCard>

            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <GlassCard key={pillar.title} className="p-5" delay={0.14 + idx * 0.06}>
                  <div className="flex items-start gap-3.5">
                    <div className="p-2 rounded-lg bg-[#2563EB]/15 border border-[#3B82F6]/25 text-[#60A5FA] shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-100">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-sm text-slate-400 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
