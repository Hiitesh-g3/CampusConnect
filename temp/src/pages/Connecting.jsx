import { useState, useEffect } from 'react';
import { 
  Video, 
  Mic, 
  MicOff,
  VideoOff,
  MessageSquare,
  Settings,
  Users,
  X,
  Send,
  ChevronLeft,
  BookOpen,
  Clock,
  School,
  RefreshCw
} from 'lucide-react';

export default function CampusChatConnectionPage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', name: 'Emily Chen', text: 'Hi there! I\'m studying Computer Science at UC Berkeley.', time: '2:34 PM' },
    { id: 2, sender: 'me', name: 'You', text: 'Hey! Nice to meet you. I\'m a Business major at Michigan State.', time: '2:35 PM' },
    { id: 3, sender: 'other', name: 'Emily Chen', text: 'Cool! I\'m actually taking some business electives this semester. How are you liking your program?', time: '2:36 PM' },
  ]);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [micEnabled, setMicEnabled] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes in seconds
  const [connecting, setConnecting] = useState(true);
  
  useEffect(() => {
    // Simulate connection after 3 seconds
    const timer = setTimeout(() => {
      setConnecting(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (!connecting && timeRemaining > 0) {
      const interval = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [connecting, timeRemaining]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };
  
  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: 'me',
          name: 'You',
          text: message,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setMessage('');
      
      // Simulate reply after 2 seconds
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: prev.length + 1,
            sender: 'other',
            name: 'Emily Chen',
            text: 'That sounds interesting! I\'d love to hear more about your experience.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 2000);
    }
  };
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col">
      {/* Navigation */}
      <nav className="backdrop-blur-lg bg-zinc-900/70 sticky top-0 z-50 border-b border-zinc-800 py-3 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Video className="text-emerald-400" size={24} />
          <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="bg-zinc-800 text-zinc-300 py-1 px-3 rounded-full text-sm flex items-center">
            <Clock size={14} className="mr-1" />
            <span>{formatTime(timeRemaining)}</span>
          </div>
          <button className="bg-zinc-800 hover:bg-zinc-700 p-2 rounded-full">
            <Settings size={18} />
          </button>
        </div>
      </nav>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Video Chat Area */}
        <div className="flex-1 relative">
          {connecting ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-800">
              <div className="flex items-center justify-center h-16 w-16 mb-4">
                <RefreshCw size={32} className="text-emerald-400 animate-spin" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Finding you a connection...</h2>
              <p className="text-zinc-400">Looking for students with similar interests</p>
            </div>
          ) : (
            <>
              {/* Video containers */}
              <div className="h-full flex flex-col md:flex-row relative overflow-hidden">
                {/* Other person's video (larger) */}
                <div className="md:flex-1 h-full relative">
                  <div className="absolute inset-0">
                    <img src="/api/placeholder/1280/720" alt="Video Chat" className="w-full h-full object-cover" />
                  </div>
                  
                  {/* User info overlay */}
                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg flex items-center">
                    <img src="/api/placeholder/40/40" alt="Emily" className="rounded-full h-10 w-10" />
                    <div className="ml-2">
                      <p className="font-medium">Emily Chen</p>
                      <div className="flex items-center text-xs text-zinc-300">
                        <School size={12} className="mr-1" />
                        <span>UC Berkeley</span>
                        <span className="mx-1">•</span>
                        <BookOpen size={12} className="mr-1" />
                        <span>Computer Science</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Your video (smaller) */}
                <div className="absolute top-4 right-4 w-48 h-32 rounded-lg overflow-hidden shadow-lg border border-zinc-700">
                  <img src="/api/placeholder/320/180" alt="Your Video" className="w-full h-full object-cover" />
                  {!videoEnabled && (
                    <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                      <Video className="text-zinc-500" size={32} />
                    </div>
                  )}
                </div>
              </div>
              
              {/* Controls */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
                <button 
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${micEnabled ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-red-500/80 hover:bg-red-600'}`}
                  onClick={() => setMicEnabled(!micEnabled)}
                >
                  {micEnabled ? <Mic size={20} /> : <MicOff size={20} />}
                </button>
                
                <button 
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${videoEnabled ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-red-500/80 hover:bg-red-600'}`}
                  onClick={() => setVideoEnabled(!videoEnabled)}
                >
                  {videoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
                </button>
                
                <button 
                  className="w-12 h-12 bg-zinc-800 hover:bg-zinc-700 rounded-full flex items-center justify-center"
                  onClick={() => setChatOpen(!chatOpen)}
                >
                  <MessageSquare size={20} />
                </button>
                
                <button className="w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center">
                  <X size={20} />
                </button>
              </div>
            </>
          )}
        </div>
        
        {/* Chat Sidebar */}
        <div className={`w-full md:w-80 bg-zinc-800 border-l border-zinc-700 flex flex-col transition-all duration-300 ${chatOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
          {/* Chat Header */}
          <div className="p-4 border-b border-zinc-700 flex items-center justify-between">
            <div className="flex items-center">
              <button 
                className="md:hidden mr-2 p-1 rounded-full hover:bg-zinc-700"
                onClick={() => setChatOpen(false)}
              >
                <ChevronLeft size={18} />
              </button>
              <h3 className="font-semibold">Chat</h3>
            </div>
            <div className="text-xs text-zinc-400">
              {messages.length} messages
            </div>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs ${msg.sender === 'me' ? 'bg-emerald-500/20 text-white' : 'bg-zinc-700 text-white'} rounded-lg p-3`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-xs font-medium ${msg.sender === 'me' ? 'text-emerald-300' : 'text-zinc-300'}`}>{msg.name}</span>
                    <span className="text-xs text-zinc-400">{msg.time}</span>
                  </div>
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Message Input */}
          <div className="p-4 border-t border-zinc-700">
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Type a message..."
                className="bg-zinc-700 border-none rounded-l-full py-2 px-4 flex-1 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-r-full p-2 px-4"
                onClick={handleSendMessage}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Connection Info Panel */}
      {!connecting && (
        <div className="bg-zinc-800 border-t border-zinc-700 p-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="bg-emerald-500/10 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                <Users className="text-emerald-400" size={18} />
              </div>
              <div>
                <p className="text-sm text-zinc-400">You matched based on</p>
                <p className="font-medium">Interest in Technology & Business</p>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button className="bg-zinc-700 hover:bg-zinc-600 text-white py-2 px-4 rounded-full text-sm">
                Skip
              </button>
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white py-2 px-4 rounded-full text-sm flex items-center">
                <span className="mr-1">Add to Favorites</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}