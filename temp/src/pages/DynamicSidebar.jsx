import { useState } from 'react';
import { 
  Video, 
  BarChart2, 
  Users, 
  Settings,
  MessageSquare,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LogOut
} from 'lucide-react';

export function DynamicSidebar() {
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  
  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: BarChart2, badge: null },
    { id: 'connections', label: 'Connections', icon: Users, badge: null },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 3 },
    { id: 'study', label: 'Study Sessions', icon: BookOpen, badge: null },
    { id: 'settings', label: 'Settings', icon: Settings, badge: null },
  ];
  
  return (
    <div className={`${expanded ? 'w-60' : 'w-16'} border-r border-zinc-800 h-screen sticky top-16 bg-zinc-900 transition-all duration-300`}>
      <div className="p-4">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-center ${expanded ? 'justify-start' : ''} p-3 rounded-lg ${
                activeTab === item.id 
                  ? 'bg-emerald-500/10 text-emerald-400' 
                  : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {expanded && <span className="ml-3">{item.label}</span>}
              {expanded && item.badge && (
                <span className="ml-auto bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      
      {expanded && (
        <div className="border-t border-zinc-800 p-4 mt-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="bg-emerald-500 h-2 w-2 rounded-full"></span>
              <span className="text-xs text-zinc-400 ml-2">Premium Active</span>
            </div>
            <span className="text-xs text-zinc-400">20 days left</span>
          </div>
          
          <button className="mt-4 w-full flex items-center justify-center p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 text-sm">
            <LogOut size={16} className="mr-2" />
            Sign Out
          </button>
        </div>
      )}
      
      {/* Toggle button */}
      <button 
        onClick={() => setExpanded(!expanded)}
        className="absolute -right-3 top-6 bg-zinc-800 p-1 rounded-full border border-zinc-700 text-zinc-400 hover:text-white"
      >
        {expanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    </div>
  );
}