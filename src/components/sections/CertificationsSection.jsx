import { Award, Compass } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { CERTIFICATION_TRACKS } from '../../data/portfolioData';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Learning"
          title="Continuous learning tracks"
          description="Ongoing technical specializations alongside my degree. Verified credentials will be published here as completed."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {CERTIFICATION_TRACKS.map((track, idx) => (
            <GlassCard key={track.title} delay={idx * 0.08} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#60A5FA]">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-[#2563EB]/10 text-[#93C5FD] border border-[#2563EB]/25">
                    <Compass className="w-3 h-3" aria-hidden="true" />
                    {track.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100">{track.title}</h3>
                <p className="text-xs font-mono text-slate-400 mt-1">{track.provider}</p>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {track.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
