import React from 'react';
import NavbarTeacher from './TeacherNavbar';
import TeacherSidebar from './TeacherSidebar';
import { useNavigate } from 'react-router-dom';

const TeacherLayout = ({ children }) => {
    const [activeTab, setActiveTab] = React.useState('home');
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
    const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarTeacher
        sidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
      />
      {isSidebarOpen && <TeacherSidebar onClose={() => setIsSidebarOpen(false)} />}
      <div className="flex flex-1">
        {/* <Sidebar sidebarOpen = {sidebarOpen} /> */}
        <main className="flex-1 p-2 bg-gray-200 overflow-auto mb-10 lg:mb-0">
          {children}
        </main>
      </div>
      <div className="md:hidden">
      <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 border-t border-sky-200/20 bg-gradient-to-r from-[#06143d] via-[#092b68] to-[#123b7a] shadow-[0_-8px_24px_-16px_rgba(2,12,40,0.8)]">
          {[
            { id: 'home', emoji: '🏠', label: 'Home', action: () => navigate('/teacher-home') },
            { id: 'students', emoji: '🎓', label: 'Students', action: () => navigate('/student-data') },
            { id: 'fees', emoji: '💰', label: 'Fees', action: () => navigate('/student-fee-submit') },
            { id: 'profile', emoji: '👤', label: 'Profile', action: () => navigate('/teacher-profile') },
          ].map(tab => (
            <div
              key={tab.id}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 cursor-pointer active:opacity-60"
              onClick={() => { setActiveTab(tab.id); tab.action?.(); }}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-xl transition-all duration-200 ${activeTab === tab.id ? 'bg-gradient-to-br from-sky-300 to-blue-500 shadow-lg shadow-sky-300/25' : ''}`}>
                {tab.emoji}
              </div>
              <span className={`text-[10px] font-extrabold transition-colors ${activeTab === tab.id ? 'text-sky-100' : 'text-white/55'}`}>
                {tab.label}
              </span>
            </div>
          ))}
        </div>
        </div>
    </div>
  );
};

export default TeacherLayout;