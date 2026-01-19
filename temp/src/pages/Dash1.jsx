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
import  Sidebar  from './Sidebar.jsx';
import WelcomeBanner from './WelcomeBanner';
import StatCard from './StatCard';
import DashboardSection from './DashboardSection.jsx';
import { PartyCard } from './PartyCard.jsx';
import ConnectionRow from './ConnectionRow.jsx';
export default function Dash1() {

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
    <div className="flex min-h-screen bg-zinc-950 text-white">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        <WelcomeBanner name="Jamie" />
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Connections" value="128" icon={Users} color="emerald" />
          <StatCard title="Listening Parties" value="8" icon={Music} color="purple" />
          <StatCard title="Chat Duration" value="37 hrs" icon={Clock} color="blue" />
        </div>
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2">
            <DashboardSection title="Recent Connections" actionLabel="View All">
              <div className="space-y-1">
                {recentConnections.map((c, i) => <ConnectionRow key={i} connection={c} />)}
              </div>
            </DashboardSection>
          </div>
          
          <DashboardSection title="Focus Areas" actionLabel="Edit">
             {/* Map Interests here... */}
          </DashboardSection>
        </div>

        {/* Listening Parties */}
        <DashboardSection title="Upcoming Parties" actionLabel="Schedule New">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingListeningParties.map((p, i) => <PartyCard key={i} party={p} />)}
          </div>
        </DashboardSection>
      </div>
    </div>
  );
}
