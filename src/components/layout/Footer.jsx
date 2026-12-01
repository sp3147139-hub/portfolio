import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../ui/SocialIcons';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="bg-[#080B14] border-t border-white/10 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#hero" className="font-display font-bold text-lg text-slate-100">
              Suhas <span className="text-[#3B82F6]">Patil</span>
            </a>
            <p className="mt-1 text-xs text-slate-400">
              {PERSONAL_INFO.university} • {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suhas Patil GitHub"
              className="p-2.5 rounded-lg bg-[#101827] border border-white/10 text-slate-300 hover:text-white hover:border-[#3B82F6]/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suhas Patil LinkedIn"
              className="p-2.5 rounded-lg bg-[#101827] border border-white/10 text-slate-300 hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-500">
          &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, Tailwind CSS, and Framer Motion.
        </div>
      </div>
    </footer>
  );
}
