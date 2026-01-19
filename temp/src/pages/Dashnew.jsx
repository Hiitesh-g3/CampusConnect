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
  Music,
  Zap,
  ChevronRight,
  ChevronDown,
  LogOut,
  Play,
  Headphones
} from 'lucide-react';
import { DynamicSidebar } from './DynamicSidebar';
import { NotificationPanel } from './NotificationPanel';
import {DashboardNavigation} from "./DashboardNavigation";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  
  // Mock data for charts and stats
  const recentConnections = [
    { name: 'Emma Watson', university: 'UCLA', major: 'Psychology', time: '2h ago' },
    { name: 'Michael Chen', university: 'MIT', major: 'Computer Science', time: '3h ago' },
    { name: 'Sophia Rodriguez', university: 'Stanford', major: 'Biology', time: 'Yesterday' },
    { name: 'James Wilson', university: 'Harvard', major: 'Economics', time: 'Yesterday' }
  ];
  
  const upcomingListeningParties = [
    { album: 'The Dark Side of the Moon', artist: 'Pink Floyd', time: 'Today, 3:00 PM', participants: 3, streams: 42 },
    { album: 'Random Access Memories', artist: 'Daft Punk', time: 'Tomorrow, 4:30 PM', participants: 5, streams: 87 },
    { album: 'To Pimp a Butterfly', artist: 'Kendrick Lamar', time: 'Apr 05, 2:00 PM', participants: 2, streams: 156 }
  ];
  
  const miscInterests = [
    { name: 'Rap Music', percentage: 85 },
    { name: 'Slasher Flicks', percentage: 72 },
    { name: 'Classical Physics', percentage: 58 },
    { name: 'Street Photography', percentage: 41 }
  ];
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Navigation */}
      <DashboardNavigation/>
      
      <div className="flex">
        {/* Sidebar */}
       <DynamicSidebar/>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-2xl border border-zinc-700 p-6 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="text-2xl font-bold mb-2">Welcome back,Jamie</h1>
                <p className="text-zinc-400">You have 3 unread messages and 2 upcoming listening parties</p>
              </div>
              <button className="mt-4 md:mt-0 bg-emerald-500 hover:bg-emerald-600 rounded-full px-5 py-2 text-sm font-medium">
                Start Random Chat
              </button>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                  <p className="text-zinc-400 text-sm">Listening Parties</p>
                  <h3 className="text-2xl font-bold mt-1">8</h3>
                </div>
                <div className="bg-emerald-500/10 p-2 rounded-lg">
                  <Music className="text-emerald-400" size={20} />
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
                      <User/>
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
            
            {/* Upcoming Album Listening Parties */}
            <div className="bg-zinc-800 rounded-xl border border-zinc-700 p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg font-bold">Upcoming Listening Parties</h2>
                <button className="text-emerald-400 text-sm flex items-center">
                  <Calendar size={16} className="mr-1" /> Schedule
                </button>
              </div>
              
              <div className="space-y-4">
                {upcomingListeningParties.map((party, index) => (
                  <div key={index} className="p-3 border border-zinc-700 rounded-lg hover:border-zinc-600 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-medium text-sm leading-tight">{party.album}</h3>
                        <p className="text-xs text-zinc-400 mt-0.5">{party.artist}</p>
                      </div>
                      <div className="flex flex-col items-end ml-2">
                        <span className="bg-zinc-700 text-xs px-2 py-0.5 rounded-full mb-1">{party.participants} people</span>
                        <div className="flex items-center text-xs text-zinc-400">
                          <Headphones size={12} className="mr-1" />
                          {party.streams}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-zinc-400 mb-3">
                      <Clock size={14} className="mr-1" />
                      {party.time}
                    </div>
                    <button className="flex items-center justify-center w-full py-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/20">
                      <Play size={14} className="mr-1" />
                      Join Party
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
                <h2 className="text-lg font-bold">Interests</h2>
                <button className="text-emerald-400 text-sm flex items-center">
                  Edit <ChevronRight size={16} />
                </button>
              </div>
              
              <div className="space-y-4">
                {miscInterests.map((interest, index) => (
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
                 <User/>
                  <h3 className="font-medium">David Kim</h3>
                  <p className="text-xs text-zinc-400">UC Berkeley</p>
                  <p className="text-xs text-zinc-400 mb-3">Computer Science</p>
                  <button className="w-full py-1.5 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600">
                    Connect
                  </button>
                </div>
                
                <div className="border border-zinc-700 rounded-lg p-4 hover:border-zinc-600 transition-colors">
                  <User/>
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