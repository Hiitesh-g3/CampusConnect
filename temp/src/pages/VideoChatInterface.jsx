import { useState } from 'react';
import { 
  Video, 
  Mic, 
  MicOff,
  VideoOff,
  MessageSquare,
  Users,
  MoreHorizontal,
  X,
  Settings,
  Share,
  UserPlus,
  Image,
  Send,
  ChevronRight,
  Shield,
  Info,
  AlertCircle,
  Maximize,
  Volume2,
  VolumeX
} from 'lucide-react';
import MediaControls from './MediaControls';
import { ChatSidebar } from './ChatSidebar';
import { VideoGrid } from './VideoGrid';

export default function VideoChatInterface() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [messageText, setMessageText] = useState('');
  
  // Mock data
const participants = [
  {
    id: 'u1',
    name: 'You',
    university: 'UCLA',
    isYou: true,
    isActive: true,
    avatar: '/api/placeholder/640/360'
  },
  {
    id: 'u2',
    name: 'Emma Chen',
    university: 'Stanford',
    isActive: true,
    avatar: '/api/placeholder/641/361'
  },
  {
    id: 'u3',
    name: 'Maya Johnson',
    university: 'MIT',
    isActive: true,
    avatar: '/api/placeholder/642/362'
  },
  {
    id: 'u4',
    name: 'Alex Rodriguez',
    university: 'Harvard',
    isActive: false
  }
];
const [messages, setMessages] = useState([
  { id: 1, sender: 'Emma Chen', text: 'Hey everyone!', time: '5:32 PM' },
  { id: 2, sender: 'Maya Johnson', text: 'Thanks for organizing!', time: '5:33 PM' },
  { id: 3, sender: 'me', text: 'Let’s start with formulas.', time: '5:35 PM' }
]);


  const sendMessage = () => {
    if (messageText.trim()) {
      // In a real app, would add message to state
      setMessageText('');
    }
  };
  const handleSendMessage = (text) => {
  const newMessage = {
    id: Date.now(),
    sender: 'me',
    text,
    time: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    })
  };

  setMessages(prev => [...prev, newMessage]);
};


  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
    if (isChatOpen) {
      setIsParticipantsOpen(false);
    }
  };

  const toggleParticipants = () => {
    setIsParticipantsOpen(!isParticipantsOpen);
    if (isParticipantsOpen) {
      setIsChatOpen(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col">
      {/* Header */}
      <nav className="backdrop-blur-lg bg-zinc-900/70 sticky top-0 z-50 border-b border-zinc-800 py-3 px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Video className="text-emerald-400" size={24} />
          <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
        </div>
        
        <div className="flex items-center space-x-1">
          <div className="bg-zinc-800 px-4 py-1 rounded-full flex items-center text-sm">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2"></span>
            <span>Study Session: Advanced Calculus</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700">
            <Share size={18} />
          </button>
          <button className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700">
            <Settings size={18} />
          </button>
          <button className="p-2 rounded-full bg-red-500/20 text-red-500 hover:bg-red-500/30">
            <X size={18} />
          </button>
        </div>
      </nav>
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Grid */}
        <div className={`flex-1 ${isChatOpen || isParticipantsOpen ? 'hidden md:flex' : 'flex'} flex-col`}>
        <VideoGrid participants={participants} isVideoOff={isVideoOff}/>
          
          {/* Controls */}
          <div className="p-4 border-t border-zinc-800 flex items-center justify-center">
          <MediaControls isChatOpen={isChatOpen} toggleChat={toggleChat} isMuted={isMuted} isVideoOff={isVideoOff} setIsMuted={setIsMuted} setIsVideoOff={setIsVideoOff} onHangUp={() => alert("Leaving call")} />
          </div>
        </div>
        
        {/* Chat Panel */}
        {isChatOpen && (<ChatSidebar messages={messages} onSendMessage={handleSendMessage} onClose={()=>{
          setIsChatOpen(false)
        }} />  )}
        
        {/* Participants Panel */}
        {isParticipantsOpen && (
          <div className="w-full md:w-80 border-l border-zinc-800 flex flex-col bg-zinc-800 h-full">
            <div className="p-4 border-b border-zinc-700 flex justify-between items-center">
              <h2 className="font-bold">Participants (4)</h2>
              <button className="p-1 rounded-full hover:bg-zinc-700 md:hidden" onClick={toggleParticipants}>
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 border-b border-zinc-700">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium">In this chat</h3>
                  <button className="text-emerald-400 text-sm flex items-center">
                    Invite <ChevronRight size={16} />
                  </button>
                </div>
              </div>
              
              <div className="divide-y divide-zinc-700">
                {participants.map((participant, index) => (
                  <div key={index} className="flex items-center justify-between p-4 hover:bg-zinc-700/30">
                    <div className="flex items-center">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center">
                          <span className="font-bold">{participant.name.charAt(0)}</span>
                        </div>
                        {participant.isActive && (
                          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 border-2 border-zinc-800"></span>
                        )}
                      </div>
                      <div className="ml-3">
                        <p className="font-medium flex items-center">
                          {participant.name}
                          {participant.isYou && <span className="text-xs text-zinc-500 ml-2">(You)</span>}
                        </p>
                        <p className="text-xs text-zinc-400">{participant.university}</p>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {!participant.isYou && (
                        <>
                          <button className="p-1 rounded-full hover:bg-zinc-700">
                            <Volume2 size={16} className="text-zinc-400" />
                          </button>
                          <button className="p-1 rounded-full hover:bg-zinc-700">
                            <VideoOff size={16} className="text-zinc-400" />
                          </button>
                          <button className="p-1 rounded-full hover:bg-zinc-700">
                            <MoreHorizontal size={16} className="text-zinc-400" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-4 border-t border-zinc-700 bg-zinc-800/80">
              <div className="flex items-center text-sm text-zinc-400 mb-4">
                <Shield className="text-emerald-400 mr-2" size={16} />
                <span>All participants are verified students</span>
              </div>
              <button className="w-full py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/20 flex items-center justify-center">
                <UserPlus size={16} className="mr-2" />
                Invite Students
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Info Banner */}
      <div className="bg-zinc-800/80 backdrop-blur-md border-t border-zinc-700 py-2 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-xs text-zinc-400">
            <Info size={14} className="mr-1" />
            <span>This session is encrypted and limited to verified students only</span>
          </div>
          <div className="text-xs text-zinc-400 flex items-center">
            <AlertCircle size={14} className="mr-1" />
            <span>Report Issue</span>
          </div>
        </div>
      </div>
    </div>
  );
}

