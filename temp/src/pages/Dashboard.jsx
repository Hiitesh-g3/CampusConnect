import { useState } from 'react';
import { 
  Video, 
  BarChart2, 
  Users, 
  Settings,
  MessageSquare,
  Bell,
  Search,
  User,
  Calendar,
  Clock,
  BookOpen,
  Zap,
  ChevronRight,
  ChevronDown,
  LogOut
} from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  
  // Mock data for charts and stats
  const recentConnections = [
    { name: 'Emma Watson', university: 'UCLA', major: 'Psychology', time: '2h ago' },
    { name: 'Michael Chen', university: 'MIT', major: 'Computer Science', time: '3h ago' },
    { name: 'Sophia Rodriguez', university: 'Stanford', major: 'Biology', time: 'Yesterday' },
    { name: 'James Wilson', university: 'Harvard', major: 'Economics', time: 'Yesterday' }
  ];
  
  const upcomingStudySessions = [
    { subject: 'Advanced Algorithms', time: 'Today, 3:00 PM', participants: 3 },
    { subject: 'Organic Chemistry', time: 'Tomorrow, 4:30 PM', participants: 5 },
    { subject: 'Macroeconomics', time: 'Apr 05, 2:00 PM', participants: 2 }
  ];
  
  const academicInterests = [
    { name: 'Computer Science', percentage: 75 },
    { name: 'Business', percentage: 60 },
    { name: 'Engineering', percentage: 45 },
    { name: 'Liberal Arts', percentage: 30 }
  ];
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Navigation */}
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
          <button className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 relative">
            <Bell size={18} />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-emerald-400"></span>
          </button>
          <div className="flex items-center space-x-2">
            <img src="/api/placeholder/32/32" alt="Profile" className="rounded-full w-8 h-8" />
            <span className="hidden md:inline text-sm font-medium">Jamie Edwards</span>
          </div>
        </div>
      </nav>
      
      <div className="flex">
        {/* Sidebar */}
        <div className="w-16 md:w-60 border-r border-zinc-800 h-screen sticky top-16 bg-zinc-900">
          <div className="p-4">
            <div className="space-y-1">
              <button 
                onClick={() => setActiveTab('home')}
                className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg ${activeTab === 'home' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                <BarChart2 size={20} />
                <span className="hidden md:inline ml-3">Dashboard</span>
              </button>
              
              <button 
                onClick={() => setActiveTab('connections')}
                className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg ${activeTab === 'connections' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                <Users size={20} />
                <span className="hidden md:inline ml-3">Connections</span>
              </button>
              
              <button 
                onClick={() => setActiveTab('messages')}
                className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg ${activeTab === 'messages' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                <MessageSquare size={20} />
                <span className="hidden md:inline ml-3">Messages</span>
                <span className="hidden md:inline ml-auto bg-emerald-500 text-white text-xs px-2 py-0.5 rounded-full">3</span>
              </button>
              
              <button 
                onClick={() => setActiveTab('study')}
                className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg ${activeTab === 'study' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                <BookOpen size={20} />
                <span className="hidden md:inline ml-3">Study Sessions</span>
              </button>
              
              <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg ${activeTab === 'settings' ? 'bg-emerald-500/10 text-emerald-400' : 'hover:bg-zinc-800 text-zinc-400 hover:text-white'}`}
              >
                <Settings size={20} />
                <span className="hidden md:inline ml-3">Settings</span>
              </button>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 p-4 mt-auto hidden md:block">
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
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-2xl border border-zinc-700 p-6 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="text-2xl font-bold mb-2">Welcome back, Jamie</h1>
                <p className="text-zinc-400">You have 3 unread messages and 2 upcoming study sessions</p>
              </div>
              <button className="mt-4 md:mt-0 bg-emerald-500 hover:bg-emerald-600 rounded-full px-5 py-2 text-sm font-medium">
                Start Random Chat
              </button>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-zinc-400 text-sm">Total Connections</p>
                  <h3 className="text-2xl font-bold mt-1">128</h3>
                </div>
                <div className="bg-emerald-500/10 p-2 rounded-lg">
                  <Users className="text-emerald-400" size={20} />
                </div>
              </div>
              <div className="flex items-center mt-4 text-xs">
                <span className="text-emerald-400">+12% </span>
                <span className="text-zinc-500 ml-1">from last month</span>
              </div>
            </div>
            
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-zinc-400 text-sm">Study Sessions</p>
                  <h3 className="text-2xl font-bold mt-1">8</h3>
                </div>
                <div className="bg-emerald-500/10 p-2 rounded-lg">
                  <BookOpen className="text-emerald-400" size={20} />
                </div>
              </div>
              <div className="flex items-center mt-4 text-xs">
                <span className="text-emerald-400">+2 </span>
                <span className="text-zinc-500 ml-1">scheduled this week</span>
              </div>
            </div>
            
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-zinc-400 text-sm">Chat Duration</p>
                  <h3 className="text-2xl font-bold mt-1">37 hrs</h3>
                </div>
                <div className="bg-emerald-500/10 p-2 rounded-lg">
                  <Clock className="text-emerald-400" size={20} />
                </div>
              </div>
              <div className="flex items-center mt-4 text-xs">
                <span className="text-emerald-400">+5 hrs </span>
                <span className="text-zinc-500 ml-1">from last week</span>
              </div>
            </div>
            
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-zinc-400 text-sm">Subscription</p>
                  <h3 className="text-2xl font-bold mt-1">Premium</h3>
                </div>
                <div className="bg-emerald-500/10 p-2 rounded-lg">
                  <Zap className="text-emerald-400" size={20} />
                </div>
              </div>
              <div className="flex items-center mt-4 text-xs">
                <span className="text-zinc-500">Renews on </span>
                <span className="text-white ml-1">Apr 23, 2025</span>
              </div>
            </div>
          </div>
          
          {/* Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Connections */}
            <div className="lg:col-span-2 bg-zinc-800 rounded-xl border border-zinc-700 p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-bold">Recent Connections</h2>
                <button className="text-emerald-400 text-sm flex items-center">
                  View All <ChevronRight size={16} />
                </button>
              </div>
              
              <div className="space-y-4">
                {recentConnections.map((connection, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-zinc-700/30 rounded-lg transition-colors">
                    <div className="flex items-center">
                      <img src={`/api/placeholder/${40 + index}/${40 + index}`} alt={connection.name} className="w-10 h-10 rounded-full" />
                      <div className="ml-3">
                        <p className="font-medium">{connection.name}</p>
                        <p className="text-xs text-zinc-400">{connection.university} • {connection.major}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xs text-zinc-500 mr-2">{connection.time}</span>
                      <button className="p-1 hover:bg-zinc-700 rounded-full">
                        <MessageSquare size={16} className="text-zinc-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Upcoming Study Sessions */}
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-bold">Upcoming Study Sessions</h2>
                <button className="text-emerald-400 text-sm flex items-center">
                  <Calendar size={16} className="mr-1" /> Schedule
                </button>
              </div>
              
              <div className="space-y-4">
                {upcomingStudySessions.map((session, index) => (
                  <div key={index} className="p-3 border border-zinc-700 rounded-lg hover:border-zinc-600 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{session.subject}</h3>
                      <span className="bg-zinc-700 text-xs px-2 py-0.5 rounded-full">{session.participants} people</span>
                    </div>
                    <div className="flex items-center text-sm text-zinc-400">
                      <Clock size={14} className="mr-1" />
                      {session.time}
                    </div>
                    <button className="mt-3 w-full py-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/20">
                      Join Room
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Academic Interests */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-bold">Academic Interests</h2>
                <button className="text-emerald-400 text-sm flex items-center">
                  Edit <ChevronRight size={16} />
                </button>
              </div>
              
              <div className="space-y-4">
                {academicInterests.map((interest, index) => (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">{interest.name}</span>
                      <span className="text-xs text-zinc-400">{interest.percentage}%</span>
                    </div>
                    <div className="w-full bg-zinc-700 rounded-full h-2">
                      <div 
                        className="bg-emerald-500 h-2 rounded-full" 
                        style={{ width: `${interest.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recommended Connections */}
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-bold">Recommended Connections</h2>
                <button className="text-zinc-400 text-sm flex items-center">
                  <ChevronDown size={16} className="mr-1" /> Filter
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border border-zinc-700 rounded-lg p-4 hover:border-zinc-600 transition-colors">
                  <img src="/api/placeholder/50/50" alt="Profile" className="w-12 h-12 rounded-full mb-3" />
                  <h3 className="font-medium">David Kim</h3>
                  <p className="text-xs text-zinc-400">UC Berkeley</p>
                  <p className="text-xs text-zinc-400 mb-3">Computer Science</p>
                  <button className="w-full py-1.5 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">
                    Connect
                  </button>
                </div>
                
                <div className="border border-zinc-700 rounded-lg p-4 hover:border-zinc-600 transition-colors">
                  <img src="/api/placeholder/51/51" alt="Profile" className="w-12 h-12 rounded-full mb-3" />
                  <h3 className="font-medium">Leila Jackson</h3>
                  <p className="text-xs text-zinc-400">Princeton</p>
                  <p className="text-xs text-zinc-400 mb-3">Economics</p>
                  <button className="w-full py-1.5 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">
                    Connect
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}