import { Brain, Database, Layers, Smartphone, Flame, Code2, GitBranch } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

const SKILL_ICON_MAP = {
  Python: Code2,
  'AI / ML': Brain,
  'Data Structures & Algorithms': GitBranch,
  SQL: Database,
  React: Layers,
  Flutter: Smartphone,
  Firebase: Flame,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#101827]/35 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core technologies & engineering stack"
          description="Languages, frameworks, and foundational disciplines I use to build intelligent and responsive software."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <GlassCard key={category.id} className="p-6 sm:p-8" delay={catIndex * 0.1}>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-50">{category.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">{category.description}</p>
              </div>

              <div className="space-y-3.5">
                {category.skills.map((skill) => {
                  const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                  return (
                    <div
                      key={skill.name}
                      className="p-4 rounded-xl bg-[#080B14]/70 border border-white/5 hover:border-[#3B82F6]/35 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-[#2563EB]/15 text-[#60A5FA]">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className="font-semibold text-slate-100">{skill.name}</span>
                        </div>
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#2563EB]/10 text-[#93C5FD] border border-[#2563EB]/25">
                          {skill.level}
                        </span>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-slate-400 pl-11">
                        {skill.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
