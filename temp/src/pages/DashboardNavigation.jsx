import { useState } from 'react';
import { Video, Search, Bell, User } from 'lucide-react';
import { NotificationPanel } from './NotificationPanel'; // Import the component

export function DashboardNavigation() {
  return (
    <nav className="backdrop-blur-lg bg-zinc-900/70 sticky top-0 z-50 border-b border-zinc-800 py-3 px-6 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <Video className="text-emerald-400" size={24} />
        <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
      </div>
      
      <div className="hidden md:flex relative mx-auto w-1/3">
        <input
          type="text"
          placeholder="Search students, topics..."
          className="w-full bg-zinc-800 border border-zinc-700 rounded-full py-2 px-5 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
        />
        <Search className="absolute left-3 top-2.5 text-zinc-500" size={16} />
      </div>
      
      <div className="flex items-center space-x-3">
        {/* Notification Panel Component */}
        <NotificationPanel />
        
        <div className="flex items-center space-x-2">
          <User/>
          <span className="hidden md:inline text-sm font-medium">Jamie Edwards</span>
        </div>
      </div>
    </nav>
  );
}