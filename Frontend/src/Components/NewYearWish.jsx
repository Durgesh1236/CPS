import { useId } from 'react';
import newYearImage from '../assets/Happy New year.gif';

const NewYearWish = ({ className = '' }) => {
  const titleId = useId();
  const today = new Date();
  const newYear = today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();

  return (
    <section
      aria-labelledby={titleId}
      className={`new-year-wish relative isolate flex min-h-56 items-end overflow-hidden rounded-3xl border border-amber-200/50 bg-gradient-to-br from-[#06143d] via-[#092b68] to-[#123b7a] p-4 text-white shadow-xl shadow-blue-950/30 md:min-h-40 md:items-center md:p-5 lg:p-6 ${className}`}
    >
      <img
        src={newYearImage}
        alt=""
        aria-hidden="true"
        className="new-year-art block md:hidden"
      />
      <div aria-hidden="true" className="new-year-art-overlay absolute inset-0 z-10 md:hidden" />
      <div className="new-year-copy relative z-20 max-w-full md:max-w-[68%]">
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-200/30 bg-[#06143d]/55 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-amber-200 backdrop-blur-sm md:text-xs md:tracking-[0.2em]">
          <span aria-hidden="true">✦</span>
          CPS New Year Celebration
        </p>
        <h2 id={titleId} className="new-year-title text-[1.65rem] font-black leading-tight tracking-tight drop-shadow-lg md:text-3xl lg:text-4xl">
          Happy New Year <span className="text-amber-300">{newYear}!</span>
        </h2>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-blue-50/95 md:mt-2 md:text-sm">
          Wishing our school family a year filled with joy, growth, and success.
        </p>
      </div>
    </section>
  );
};

export default NewYearWish;
