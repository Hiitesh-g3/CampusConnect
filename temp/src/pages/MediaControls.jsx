import { MicOff,Mic,Video,VideoOff,MessageSquare,X } from "lucide-react";

const MediaControls = ({ 
  isMuted, setIsMuted, 
  isVideoOff, setIsVideoOff, 
  onHangUp, 
  toggleChat,
  isChatOpen 
}) => (
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center space-x-4 z-10">
    <button 
      onClick={() => setIsMuted(!isMuted)}
      className={`p-4 rounded-full transition-colors ${isMuted ? 'bg-red-500' : 'bg-zinc-800 hover:bg-zinc-700'}`}
    >
      {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
    </button>
    
    <button 
      onClick={() => setIsVideoOff(!isVideoOff)}
      className={`p-4 rounded-full transition-colors ${isVideoOff ? 'bg-red-500' : 'bg-zinc-800 hover:bg-zinc-700'}`}
    >
      {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
    </button>

    <button 
      onClick={toggleChat}
      className={`p-4 rounded-full transition-colors ${isChatOpen ? 'bg-emerald-500' : 'bg-zinc-800 hover:bg-zinc-700'}`}
    >
      <MessageSquare size={20} />
    </button>

    <button 
      onClick={onHangUp}
      className="p-4 bg-red-600 hover:bg-red-700 rounded-full transition-colors"
    >
      <X size={20} />
    </button>
  </div>
);

export default MediaControls;