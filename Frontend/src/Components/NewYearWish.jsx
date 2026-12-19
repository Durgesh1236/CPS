import { useId } from 'react';

const NewYearWish = ({ className = '' }) => {
  const titleId = useId();
  const newYear = new Date().getFullYear() + 1;

  return (
    <section
      aria-labelledby={titleId}
      className={`new-year-wish relative isolate min-h-44 overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#070b38] via-[#25105f] to-[#9d174d] p-2 text-white shadow-xl shadow-indigo-950/25 sm:p-4 ${className}`}
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="new-year-glow absolute -right-16 -top-20 h-64 w-64 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <div className="new-year-glow-delayed absolute bottom-[-7rem] left-[28%] h-52 w-52 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="new-year-stars absolute inset-0" />
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className={`new-year-confetti new-year-confetti-${(index % 6) + 1}`}
            style={{
              left: `${4 + ((index * 29) % 92)}%`,
              animationDelay: `${(index % 9) * 0.24}s`,
              animationDuration: `${4.2 + (index % 5) * 0.55}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-32 items-center justify-between pl-4 gap-5">
        <div className="max-w-[72%]">
          <p className="mb-2 text-[10px] font-black uppercase tracking-[0.24em] text-cyan-200 sm:text-xs">
            A new chapter begins
          </p>
          <h2 id={titleId} className="new-year-title text-3xl font-black leading-none tracking-tight sm:text-5xl">
            Happy New Year <span className="text-amber-300">{newYear}</span>
          </h2>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-indigo-50/90 sm:text-sm">
            May the year ahead bring success, good health, happiness, and wonderful achievements for everyone.
          </p>
        </div>
        <div aria-hidden="true" className="new-year-badge relative shrink-0">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/30 bg-white/10 text-5xl shadow-[0_0_35px_rgba(251,191,36,0.25)] backdrop-blur-md sm:h-32 sm:w-32 sm:text-6xl">
            🎆
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewYearWish;
