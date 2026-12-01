import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { EDUCATION } from '../../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-24 bg-[#101827]/35 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Building strong theoretical and practical computer science foundations."
        />

        <div className="space-y-6">
          {EDUCATION.map((edu) => (
            <GlassCard key={edu.institution} className="p-6 sm:p-8 relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#60A5FA] shrink-0">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#60A5FA] mb-1">
                      {edu.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-50">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base text-slate-300 font-medium">
                      {edu.degree}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                        <Calendar className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
                  Core Focus Areas
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-[#080B14]/75 border border-white/10 text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
