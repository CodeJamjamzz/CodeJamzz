import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { competitions } from '../data';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const arrowClass = "glass size-9 sm:size-11 shrink-0 rounded-full grid place-items-center text-neon-cyan hover:border-neon-cyan/50 focus-visible:outline-2 focus-visible:outline-neon-cyan disabled:opacity-30";

const Competitions = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateControls = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };

    const observer = new ResizeObserver(updateControls);
    observer.observe(track);
    track.addEventListener('scroll', updateControls, { passive: true });
    updateControls();

    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateControls);
    };
  }, []);

  const scrollCards = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.children[0];
    const secondCard = track?.children[1];
    if (!track || !firstCard || !secondCard) return;

    const distance = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left;
    track.scrollBy({ left: direction * distance });
  };

  return (
    <section id="competitions" className="py-24 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Hackathons & <span className="text-gradient">Competitions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Showcasing my competitive spirit and ability to build innovative 
            solutions under pressure.
          </motion.p>
        </div>

        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="Previous competition"
            aria-controls="competition-cards"
            disabled={atStart}
            onClick={() => scrollCards(-1)}
            className={arrowClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>

          <div
            id="competition-cards"
            ref={trackRef}
            role="region"
            aria-label="Competition cards"
            tabIndex={0}
            className="grid grid-flow-col auto-cols-[100%] md:auto-cols-[calc(50%-0.75rem)] lg:auto-cols-[calc((100%-3rem)/3)] gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] motion-safe:scroll-smooth rounded-3xl focus-visible:outline-2 focus-visible:outline-neon-cyan"
          >
            {competitions.map((comp) => (
              <article
                key={comp.id}
                className="glass p-4 sm:p-8 rounded-3xl border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden snap-start min-w-0 flex flex-col"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <comp.icon className="w-7 h-7 text-neon-cyan" />
                    </div>
                    <div className="inline-block px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-[10px] font-bold uppercase tracking-widest">
                      {comp.result}
                    </div>
                  </div>

                  {comp.image && (
                    /* Changed aspect-video to aspect-[3/2] or aspect-[4/3] */
                    <div className="mb-6 rounded-2xl overflow-hidden border border-white/10 aspect-[3/2]">
                      <img
                        src={comp.image}
                        alt={comp.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-cyan transition-colors">
                    {comp.name}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <span className="font-bold text-neon-blue uppercase text-[9px] tracking-widest">Role:</span>
                      {comp.role}
                    </div>
                    {comp.team && (
                      <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <span className="font-bold text-neon-blue uppercase text-[9px] tracking-widest">Team:</span>
                        {comp.team}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                      <span className="font-bold text-neon-blue uppercase text-[9px] tracking-widest">Project:</span>
                      {comp.project}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    {comp.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2 mb-6">
                    {comp.tech.map((t) => (
                      <span key={t} className="text-[10px] font-medium px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  {comp.link && (
                    <motion.a
                      href={comp.link}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ x: 5 }}
                      className="mt-auto inline-flex items-center gap-2 self-start text-sm font-bold text-neon-cyan group/link"
                    >
                      View Competition Post <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </motion.a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next competition"
            aria-controls="competition-cards"
            disabled={atEnd}
            onClick={() => scrollCards(1)}
            className={arrowClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Competitions;
