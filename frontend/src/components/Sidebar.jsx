import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Package, Settings, 
  LogOut, ChevronLeft, ChevronRight 
} from 'lucide-react';
import LOGO_URL from "../assets/logo-removebg-preview.png"

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Customers', path: '/customers', icon: Users },
  { name: 'Items', path: '/items', icon: Package },
];

const Sidebar = () => {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <aside 
      className={`relative flex flex-col bg-white border-r border-gray-100 transition-all duration-300 ease-in-out shadow-sm
      ${isMinimized ? 'w-20' : 'w-64'}`}
    >
      <div className={`flex items-center h-20 px-4 mb-4 
        ${isMinimized ? 'justify-center' : 'justify-start'}`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`flex-shrink-0 transition-all duration-300 ${isMinimized ? 'w-10 h-10' : 'w-12 h-12'}`}>
            <img 
              src={LOGO_URL} 
              alt="Logo" 
              className="w-full h-full object-contain rounded-xl"
              onError={(e) => { e.target.src = "https://via.placeholder.com/40?text=P"; }}
            />
          </div>
          {!isMinimized && (
            <div className="flex flex-col">
              <span className="text-lg font-black text-[#1B2559] leading-none tracking-tight">
                Primeaxis
              </span>
              <span className="text-[10px] font-bold text-[#A3AED0] uppercase tracking-widest mt-1">
                Digital Group
              </span>
            </div>
          )}
        </div>
      </div>
      <button 
  onClick={() => setIsMinimized(!isMinimized)}
  className={`
    absolute -right-3 top-20 
    w-5 h-5 
    flex items-center justify-center 
    bg-[#27377c] 
    text-white 
    rounded-full 
    shadow-[0px_4px_12px_rgba(67,24,255,0.4)] 
    hover:bg-[#3311CC] 
    hover:scale-110 
    active:scale-95 
    transition-all 
    duration-200 
    z-500
  `}
>
  {isMinimized ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
</button>

      <nav className="flex-1 px-3 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              relative flex items-center gap-3 px-3 py-3.5 rounded-2xl transition-all duration-200 group
              ${isActive 
                ? 'bg-[#F4F7FE] text-[#4318FF]' 
                : 'text-[#A3AED0] hover:bg-gray-50 hover:text-[#1B2559]'}
              ${isMinimized ? 'justify-center' : 'justify-start'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={22} className={`shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                {!isMinimized && (
                  <span className={`font-bold text-sm whitespace-nowrap overflow-hidden transition-opacity ${isMinimized ? 'opacity-0' : 'opacity-100'}`}>
                    {item.name}
                  </span>
                )}
                {isActive && (
                  <div className="absolute right-0 w-1 h-6 bg-[#4318FF] rounded-l-full" />
                )}
                {isMinimized && (
                  <div className="absolute left-16 scale-0 group-hover:scale-100 transition-all bg-[#1B2559] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded-xl pointer-events-none z-50 shadow-xl">
                    {item.name}
                  </div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-50">
        <button
          className={`flex items-center w-full gap-3 px-3 py-4 rounded-2xl text-[#A3AED0] hover:bg-red-50 hover:text-red-600 transition-all font-bold text-sm
          ${isMinimized ? 'justify-center' : 'justify-start'}`}
        >
          <LogOut size={22} className="shrink-0" />
          {!isMinimized && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;