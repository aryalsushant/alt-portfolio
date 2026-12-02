import React, { useEffect } from 'react';
import { FaLinkedin, FaEnvelope, FaMoon, FaSun } from 'react-icons/fa';
import useAppliedTheme from '../hooks/useAppliedTheme';

// Unlisted page for the QR code on the SitePulse showcase deck's last slide.
// Not linked from anywhere on the site and kept out of search results.

const TEAM = [
  { name: 'Sushant Aryal', major: 'Computer Science', photo: 'sushant', linkedin: 'https://www.linkedin.com/in/sushant-aryal/', email: 'sushant.aryal@usm.edu' },
  { name: 'Bipul Adhikari', major: 'Computer Science', photo: 'bipul', linkedin: 'https://www.linkedin.com/in/bipul-adhikari/', email: 'bipul.adhikari@usm.edu' },
  { name: 'Jeevan Karki', major: 'Accounting & Economics', photo: 'jeevan', linkedin: 'https://www.linkedin.com/in/jeevankarki0/', email: 'jeevan.karki@usm.edu' },
  { name: 'Prastab Ghimire', major: 'Mathematics & Computer Science', photo: 'prastab', linkedin: 'https://www.linkedin.com/in/prastabg/', email: 'prastab.ghimire@usm.edu' },
];

function useNoIndex() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (created) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
    }
    const previous = meta.content;
    meta.content = 'noindex, nofollow';
    return () => {
      if (created) meta.remove();
      else meta.content = previous;
    };
  }, []);
}

const linkClass =
  'flex items-center gap-3 rounded-xl border border-line px-4 py-3 text-[14px] font-semibold text-ink hover:border-accent hover:text-accent transition-colors min-w-0';

export default function SitePulse() {
  const [dark, setDark] = useAppliedTheme();
  useNoIndex();

  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-500">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex justify-end">
          <button
            onClick={() => setDark(d => !d)}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-ink-2 hover:text-accent hover:bg-accent-soft transition-colors">
            {dark ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <header className="text-center mb-10">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase font-bold text-accent mb-3">
            Mississippi AI Innovation Hub Showcase
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">Team SitePulse</h1>
          <p className="text-ink-2 text-[15px] leading-relaxed">
            The team building the next generation of intelligent systems for enterprises, with experiences across
            software engineering, AI, healthcare, government, and published research. Please connect with us:
          </p>
        </header>

        <div className="flex flex-col gap-5">
          {TEAM.map(p => (
            <section
              key={p.email}
              className="rounded-2xl border border-line-strong bg-bg-soft px-5 sm:px-6 py-5 shadow-soft dark:shadow-soft-dark">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={`/sitepulse/${p.photo}.jpg`}
                  alt={p.name}
                  width="56"
                  height="56"
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-xl leading-tight">{p.name}</h2>
                  <p className="text-[14px] text-ink-2">{p.major}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <FaLinkedin className="shrink-0 text-[16px]" />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${p.email}`} className={linkClass}>
                  <FaEnvelope className="shrink-0 text-[15px]" />
                  <span className="truncate">{p.email}</span>
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
