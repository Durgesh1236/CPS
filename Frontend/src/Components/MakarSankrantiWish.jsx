import { useId } from 'react';

const MakarSankrantiWish = ({ className = '' }) => {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={`makar-sankranti-wish relative isolate min-h-44 overflow-hidden rounded-3xl border border-amber-200/40 bg-gradient-to-br from-[#172554] via-[#5b21b6] to-[#ea580c] p-5 text-white shadow-xl shadow-indigo-950/20 sm:min-h-48 sm:p-7 ${className}`}
    >
      <div aria-hidden="true" className="makar-sun pointer-events-none absolute right-8 top-5 h-20 w-20 rounded-full bg-gradient-to-br from-yellow-100 via-amber-300 to-orange-500 shadow-[0_0_42px_14px_rgba(251,191,36,0.38)] sm:right-14 sm:h-28 sm:w-28" />

      <div aria-hidden="true" className="makar-cloud pointer-events-none absolute left-[42%] top-6 h-3 w-16 rounded-full bg-white/20 blur-[1px] sm:left-[48%]" />
      <div aria-hidden="true" className="makar-cloud makar-cloud-delayed pointer-events-none absolute bottom-8 right-[35%] h-2 w-12 rounded-full bg-white/15 blur-[1px]" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="makar-kite makar-kite-one">
          <span className="makar-kite-body" />
          <span className="makar-kite-thread" />
        </span>
        <span className="makar-kite makar-kite-two">
          <span className="makar-kite-body" />
          <span className="makar-kite-thread" />
        </span>
        <span className="makar-kite makar-kite-three">
          <span className="makar-kite-body" />
          <span className="makar-kite-thread" />
        </span>
      </div>

      <div className="relative z-10 flex min-h-32 items-center sm:min-h-36">
        <div className="max-w-[78%] sm:max-w-[64%]">
          <p className="mb-2 inline-flex rounded-full border border-amber-200/40 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-amber-100 backdrop-blur-sm sm:text-xs">
            सूर्य संक्रांति • पतंग उत्सव
          </p>
          <h2 id={titleId} className="text-2xl font-black leading-tight tracking-tight text-white drop-shadow-lg sm:text-4xl">
            Happy Makar Sankranti!
          </h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-orange-50/95 sm:text-sm">
            May your life soar high with joy, success, and new beginnings.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MakarSankrantiWish;
