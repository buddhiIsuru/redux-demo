import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, HelpCircle, Menu } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const pageTitle = location.pathname === '/' 
    ? 'Dashboard' 
    : location.pathname.substring(1).charAt(0).toUpperCase() + location.pathname.slice(2);

  return (
    <header className="flex items-center justify-between px-8 py-1 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
          <Menu size={20} className="text-[#1B2559]" />
        </button>
        <h2 className="text-xl font-bold text-[#1B2559] tracking-tight">
          {pageTitle}
        </h2>
      </div>

      <div className="flex items-center gap-4 bg-[#F4F7FE] p-2 rounded-full px-4 shadow-sm border border-gray-50/50">
        
        <div className="flex items-center gap-2 bg-white rounded-full px-4 py-1.5 shadow-sm border border-gray-50">
          <Search size={18} className="text-[#A3AED0]" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent outline-none text-sm w-32 lg:w-48 text-[#1B2559] placeholder-[#A3AED0]" 
          />
        </div>

        <div className="flex items-center gap-3 px-2 border-r border-gray-200 mr-1">
          <button className="text-[#A3AED0] hover:text-[#4318FF] transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#F4F7FE]"></span>
          </button>
          <button className="text-[#A3AED0] hover:text-[#4318FF] transition-colors">
            <HelpCircle size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end hidden sm:block">
            <span className="text-sm font-bold text-[#1B2559] leading-tight">Buddhi Isuru</span>
            <span className="text-[10px] font-medium text-[#A3AED0] uppercase tracking-wider">Admin</span>
          </div>
          <button className="w-10 h-10 bg-[#4318FF] rounded-full flex items-center justify-center text-white font-bold text-sm hover:shadow-lg transition-all active:scale-95">
            BI
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;