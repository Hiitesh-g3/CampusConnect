export const VideoGrid = ({ participants, isVideoOff }) => {
  // Determine how many columns to show based on participant count
  const getGridClass = () => {
    const count = participants.length;
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2';
    return 'grid-cols-2'; // For 3 or 4 participants
  };

  return (
    <div className={`grid gap-4 p-4 h-full w-full transition-all duration-500 ${getGridClass()}`}>
      {participants.map((user) => (
        <div 
          key={user.id} 
          className="relative bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 shadow-xl flex items-center justify-center"
        >
          {/* Video Feed or Placeholder */}
          {user.isYou && isVideoOff ? (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-zinc-700 flex items-center justify-center text-xl font-bold">
                {user.name.charAt(0)}
              </div>
              <p className="mt-4 text-zinc-500 text-sm">Your camera is off</p>
            </div>
          ) : (
            <img 
              src={user.avatar || "/api/placeholder/640/360"} 
              alt={user.name} 
              className="w-full h-full object-cover"
            />
          )}

          {/* User Label Overlay */}
          <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
            <div className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-500'}`} />
            <span className="text-sm font-medium">
              {user.name} {user.isYou && "(You)"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};