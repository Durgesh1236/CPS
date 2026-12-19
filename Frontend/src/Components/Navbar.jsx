import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

 const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  return (
     <nav className="fixed inset-x-0 top-0 z-50 flex h-16 w-full items-center justify-between gap-3 border-b border-slate-100 bg-white/95 px-3 py-2 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.45)] backdrop-blur-xl sm:h-20 sm:px-5 lg:px-8">
      <button
        type="button"
        onClick={() => navigate("/")}
         className="flex min-w-0 items-center text-left text-base font-extrabold leading-tight text-slate-900 sm:text-xl lg:text-2xl"
        aria-label="Central Public School home"
      >
         <span className="mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B2A4A] text-sm text-white shadow-md sm:h-11 sm:w-11">CPS</span>
         <span className="hidden sm:inline"><span className="text-[#1B2A4A]">Central</span> <span className="text-[#F5A623]">Public</span> <span>School</span></span>
         <span className="sm:hidden">CPS</span>
      </button>
      <div className="hidden shrink-0 items-center gap-3 md:flex lg:gap-4">
        <a href="/demo" className="rounded border border-blue-500 px-4 py-2 text-blue-700 transition hover:bg-blue-50">
          Live demo
        </a>
        <button onClick={()=> navigate("/login")} className="rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600">
          Login
        </button>
        <a href='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://warehouse.appilix.com/uploads/app-apk-68c30d6f45ceb-1757613423.apk' className="rounded bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600">Install app</a>
      </div>
      <div className="md:hidden">
        <button
          type="button"
          className="rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg className="h-6 w-6 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="absolute right-3 top-full z-50 flex min-w-40 flex-col gap-2 rounded-lg bg-white p-3 shadow-lg md:hidden">
          <a href="/demo" className="rounded px-4 py-2 text-center text-blue-700 bg-blue-500 transition cursor-pointer">Live demo</a>
          <button onClick={()=> { setMenuOpen(false); navigate("/login"); }} className="rounded bg-blue-500 px-4 py-2 text-white transition cursor-pointer hover:bg-blue-600">
            Login
          </button>
          <a href='https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://warehouse.appilix.com/uploads/app-apk-68c30d6f45ceb-1757613423.apk' className="rounded bg-blue-500 px-4 py-2 text-center text-white transition cursor-pointer hover:bg-blue-600">Install app</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;