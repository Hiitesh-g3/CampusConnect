import { useState } from 'react';
import {
    Video,
    ChevronLeft,
    Settings,
    Edit3,
    User,
    Calendar,
    MapPin,
    Book,
    Bookmark,
    Users,
    MessageSquare,
    Clock,
    Camera,
    ChevronRight,
    LogOut,
    Shield,
    Bell,X,
Search
} from 'lucide-react';

export default function StudentProfilePage() {
    const [activeTab, setActiveTab] = useState('profile');
    const [editing, setEditing] = useState(false);

    // Mock user data
    const [userData, setUserData] = useState({
        name: "Emma Rodriguez",
        university: "Stanford University",
        major: "Computer Science",
        year: "Junior",
        bio: "CS major passionate about AI and HCI. Looking for study partners for my algorithms course and fellow hackathon enthusiasts!",
        location: "Palo Alto, CA",
        interests: ["Artificial Intelligence", "UX Design", "Hackathons", "Basketball", "Photography"],
        courses: ["CS224N: NLP", "CS231N: Computer Vision", "MATH128: Number Theory"],
        connections: 37,
        badges: ["Early Adopter", "Study Group Leader", "Verified Student"]
    });

    // Mock connection data
    const recentConnections = [
        { id: 1, name: "Alex Turner", university: "UCLA", major: "Computer Science", image: "/api/placeholder/48/48" },
        { id: 2, name: "Maya Patel", university: "UPenn", major: "Biology", image: "/api/placeholder/48/48" },
        { id: 3, name: "Jackson Lee", university: "MIT", major: "Engineering", image: "/api/placeholder/48/48" }
    ];

    // Mock upcoming study sessions
    const upcomingSessions = [
        { id: 1, title: "Algorithms Problem Set", date: "Apr 5, 2025", time: "4:00 PM", participants: 3 },
        { id: 2, title: "ML Project Discussion", date: "Apr 7, 2025", time: "6:30 PM", participants: 4 }
    ];

    // State for privacy settings
    const [privacySettings, setPrivacySettings] = useState({
        profileVisibility: true,
        allowDirectMessages: true,
        showStudyActivity: true,
    });

    const handleProfileUpdate = () => {
        setEditing(false);
        // Would handle actual update logic here
    };

    const handlePrivacyChange = (setting) => {
        setPrivacySettings(prev => ({
            ...prev,
            [setting]: !prev[setting]
        }));
    };

    return (
        <div className="min-h-screen bg-zinc-900 text-white">
            {/* Navigation */}
            <nav className="backdrop-blur-lg bg-zinc-900/70 sticky top-0 z-50 border-b border-zinc-800 py-4 px-6 flex justify-between items-center">
                <div className="flex items-center">
                    <a href="#" className="flex items-center space-x-2">
                        <Video className="text-emerald-400" size={24} />
                        <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
                    </a>
                </div>
                <div className="hidden md:flex space-x-8 text-sm">
                    <a href="#" className="text-zinc-300 hover:text-white">Dashboard</a>
                    <a href="#" className="text-zinc-300 hover:text-white">Connect</a>
                    <a href="#" className="text-zinc-300 hover:text-white">Study Groups</a>
                    <a href="#" className="text-zinc-300 hover:text-white">Messages</a>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700">
                        <Bell size={18} />
                    </button>
                    <div className="flex items-center space-x-2">
                        <img src="/api/placeholder/36/36" alt="Profile" className="rounded-full border-2 border-emerald-400" />
                        <span className="hidden md:inline text-sm font-medium">Emma R.</span>
                    </div>
                </div>
            </nav>

            {/* Profile Header */}
            <div className="bg-gradient-to-b from-zinc-800 to-zinc-900 border-b border-zinc-800">
                <div className="max-w-6xl mx-auto px-6 py-8">
                    <div className="flex items-center mb-6">
                        <a href="#" className="flex items-center text-sm text-zinc-400 hover:text-white">
                            <ChevronLeft size={16} className="mr-1" /> Back to Dashboard
                        </a>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="relative">
                            <img src="/api/placeholder/120/120" alt="Profile" className="rounded-full border-4 border-zinc-800" />
                            {!editing && (
                                <button
                                    onClick={() => setEditing(true)}
                                    className="absolute bottom-0 right-0 bg-emerald-500 p-2 rounded-full hover:bg-emerald-600"
                                >
                                    <Camera size={16} />
                                </button>
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-3">
                                        <h1 className="text-2xl md:text-3xl font-bold">{userData.name}</h1>
                                        <div className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded-full">
                                            <div className="flex items-center">
                                                <Shield size={12} className="mr-1" />
                                                <span>Verified</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center mt-1 text-zinc-400 text-sm">
                                        <span className="flex items-center">
                                            <Book size={14} className="mr-1" /> {userData.major}
                                        </span>
                                        <span className="mx-2">•</span>
                                        <span className="flex items-center">
                                            <MapPin size={14} className="mr-1" /> {userData.university}
                                        </span>
                                    </div>
                                </div>

                                {!editing ? (
                                    <button
                                        onClick={() => setEditing(true)}
                                        className="mt-4 md:mt-0 flex items-center px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-sm"
                                    >
                                        <Edit3 size={14} className="mr-2" /> Edit Profile
                                    </button>
                                ) : (
                                    <div className="flex space-x-3 mt-4 md:mt-0">
                                        <button
                                            onClick={() => setEditing(false)}
                                            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-sm"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleProfileUpdate}
                                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-sm"
                                        >
                                            Save Changes
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-4 mt-6">
                                <div className="flex items-center px-4 py-2 bg-zinc-800/50 rounded-full">
                                    <Users size={16} className="text-emerald-400 mr-2" />
                                    <span className="font-medium">{userData.connections}</span>
                                    <span className="ml-1 text-zinc-400">Connections</span>
                                </div>

                                <div className="flex items-center px-4 py-2 bg-zinc-800/50 rounded-full">
                                    <Book size={16} className="text-emerald-400 mr-2" />
                                    <span className="font-medium">{userData.courses.length}</span>
                                    <span className="ml-1 text-zinc-400">Courses</span>
                                </div>

                                <div className="hidden md:flex items-center px-4 py-2 bg-zinc-800/50 rounded-full">
                                    <Clock size={16} className="text-emerald-400 mr-2" />
                                    <span className="font-medium">2</span>
                                    <span className="ml-1 text-zinc-400">Upcoming Sessions</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Profile Tabs */}
                    <div className="mt-8 border-b border-zinc-800">
                        <div className="flex space-x-6">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`py-3 px-1 relative ${activeTab === 'profile' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                            >
                                Profile
                                {activeTab === 'profile' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"></div>}
                            </button>

                            <button
                                onClick={() => setActiveTab('connections')}
                                className={`py-3 px-1 relative ${activeTab === 'connections' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                            >
                                Connections
                                {activeTab === 'connections' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"></div>}
                            </button>

                            <button
                                onClick={() => setActiveTab('sessions')}
                                className={`py-3 px-1 relative ${activeTab === 'sessions' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                            >
                                Study Sessions
                                {activeTab === 'sessions' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"></div>}
                            </button>

                            <button
                                onClick={() => setActiveTab('settings')}
                                className={`py-3 px-1 relative ${activeTab === 'settings' ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                            >
                                Settings
                                {activeTab === 'settings' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"></div>}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-6 py-8">
                {activeTab === 'profile' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Left Column */}
                        <div className="md:col-span-2 space-y-6">
                            {/* About */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-lg font-bold">About</h2>
                                    {editing && (
                                        <button className="text-sm text-emerald-400 hover:text-emerald-300">Edit</button>
                                    )}
                                </div>

                                {editing ? (
                                    <textarea
                                        className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                        value={userData.bio}
                                        onChange={(e) => setUserData({...userData, bio: e.target.value})}
                                        rows={4}
                                    />
                                ) : (
                                    <p className="text-zinc-300">{userData.bio}</p>
                                )}
                            </div>

                            {/* Courses */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-lg font-bold">Current Courses</h2>
                                    {editing && (
                                        <button className="text-sm text-emerald-400 hover:text-emerald-300">Edit</button>
                                    )}
                                </div>

                                {editing ? (
                                    <div className="space-y-3">
                                        {userData.courses.map((course, index) => (
                                            <div key={index} className="flex items-center">
                                                <input
                                                    type="text"
                                                    className="flex-1 bg-zinc-700 border border-zinc-600 rounded-lg p-2 text-white"
                                                    value={course}
                                                    onChange={(e) => {
                                                        const updatedCourses = [...userData.courses];
                                                        updatedCourses[index] = e.target.value;
                                                        setUserData({...userData, courses: updatedCourses});
                                                    }}
                                                />
                                                <button className="ml-2 p-2 bg-zinc-700 rounded-lg text-zinc-400 hover:text-white">
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ))}
                                        <button className="w-full p-2 border border-dashed border-zinc-600 rounded-lg text-zinc-400 hover:text-white hover:border-zinc-500">
                                            + Add Course
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {userData.courses.map((course, index) => (
                                            <div key={index} className="flex items-center py-2 px-3 bg-zinc-700/50 rounded-lg">
                                                <Book size={16} className="text-emerald-400 mr-2" />
                                                <span>{course}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Interests */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-lg font-bold">Interests</h2>
                                    {editing && (
                                        <button className="text-sm text-emerald-400 hover:text-emerald-300">Edit</button>
                                    )}
                                </div>

                                {editing ? (
                                    <div className="space-y-3">
                                        <div className="flex flex-wrap gap-2">
                                            {userData.interests.map((interest, index) => (
                                                <div key={index} className="flex items-center bg-zinc-700 rounded-full px-3 py-1">
                                                    <span>{interest}</span>
                                                    <button className="ml-2 text-zinc-400 hover:text-white">
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex mt-3">
                                            <input
                                                type="text"
                                                placeholder="Add new interest"
                                                className="flex-1 bg-zinc-700 border border-zinc-600 rounded-l-lg p-2 text-white"
                                            />
                                            <button className="bg-emerald-500 hover:bg-emerald-600 rounded-r-lg px-4">
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {userData.interests.map((interest, index) => (
                                            <span key={index} className="bg-zinc-700/50 text-zinc-300 rounded-full px-3 py-1 text-sm">
                                                {interest}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Profile Stats */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <h2 className="text-lg font-bold mb-4">Profile Stats</h2>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-2 border-b border-zinc-700">
                                        <span className="text-zinc-400">Profile Completion</span>
                                        <span className="font-medium">85%</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2 border-b border-zinc-700">
                                        <span className="text-zinc-400">Profile Views</span>
                                        <span className="font-medium">42 this week</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2 border-b border-zinc-700">
                                        <span className="text-zinc-400">Connection Rate</span>
                                        <span className="font-medium">76%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-zinc-400">Member Since</span>
                                        <span className="font-medium">Jan 2025</span>
                                    </div>
                                </div>
                            </div>

                            {/* Badges */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <h2 className="text-lg font-bold mb-4">Badges</h2>
                                <div className="space-y-3">
                                    {userData.badges.map((badge, index) => (
                                        <div key={index} className="flex items-center bg-zinc-700/50 rounded-lg p-3">
                                            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mr-3">
                                                {index === 0 && <Clock size={16} className="text-emerald-400" />}
                                                {index === 1 && <Users size={16} className="text-emerald-400" />}
                                                {index === 2 && <Shield size={16} className="text-emerald-400" />}
                                            </div>
                                            <span>{badge}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Connections */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-lg font-bold">Recent Connections</h2>
                                    <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300">See All</a>
                                </div>
                                <div className="space-y-3">
                                    {recentConnections.map((connection) => (
                                        <div key={connection.id} className="flex items-center">
                                            <img src={connection.image} alt={connection.name} className="w-10 h-10 rounded-full mr-3" />
                                            <div>
                                                <p className="font-medium">{connection.name}</p>
                                                <p className="text-xs text-zinc-400">{connection.university}, {connection.major}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'connections' && (
                    <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">Your Connections</h2>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search connections..."
                                    className="bg-zinc-700 border border-zinc-600 rounded-full py-2 px-4 pr-10 text-sm"
                                />
                                <div className="absolute right-3 top-2 text-zinc-400">
                                    <Search size={16} />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[...Array(9)].map((_, i) => (
                                <div key={i} className="bg-zinc-700/50 rounded-xl p-4 flex items-start">
                                    <img src="/api/placeholder/64/64" alt="Connection" className="w-16 h-16 rounded-full mr-4" />
                                    <div className="flex-1">
                                        <h3 className="font-bold">{["Alex", "Maya", "Jackson", "Sarah", "Raj", "Li", "Olivia", "Ethan", "Zoe"][i]}</h3>
                                        <p className="text-sm text-zinc-400">{["UCLA", "UPenn", "MIT", "Harvard", "Berkeley", "Stanford", "NYU", "Georgia Tech", "Oxford"][i]}</p>
                                        <div className="text-xs text-zinc-500 mt-1">{["Computer Science", "Biology", "Engineering", "Economics", "Mathematics", "Psychology", "Chemistry", "Physics", "Literature"][i]}</div>
                                        <div className="mt-3 flex space-x-2">
                                            <button className="flex-1 py-1 bg-zinc-600 hover:bg-zinc-500 rounded text-xs font-medium">Message</button>
                                            <button className="flex-1 py-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded text-xs font-medium">Video Chat</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex justify-center">
                            <button className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-full text-sm flex items-center">
                                Load More <ChevronRight size={16} className="ml-1" />
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'sessions' && (
                    <div className="space-y-6">
                        {/* Upcoming Sessions */}
                        <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Upcoming Study Sessions</h2>
                                <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-sm">
                                    Create New Session
                                </button>
                            </div>

                            {upcomingSessions.length > 0 ? (
                                <div className="space-y-4">
                                    {upcomingSessions.map((session) => (
                                        <div key={session.id} className="bg-zinc-700/50 rounded-xl p-4">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="font-bold text-lg">{session.title}</h3>
                                                    <div className="flex items-center text-zinc-400 text-sm mt-1">
                                                        <Calendar size={14} className="mr-1" />
                                                        <span>{session.date}</span>
                                                        <span className="mx-2">•</span>
                                                        <Clock size={14} className="mr-1" />
                                                        <span>{session.time}</span>
                                                    </div>
                                                </div>
                                                <div className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs">
                                                    Upcoming
                                                </div>
                                            </div>

                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex items-center">
                                                    <div className="flex -space-x-2">
                                                        {[...Array(session.participants)].map((_, i) => (
                                                            <img
                                                                key={i}
                                                                src="/api/placeholder/28/28"
                                                                alt="Participant"
                                                                className="w-7 h-7 rounded-full border-2 border-zinc-700"
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="ml-3 text-sm text-zinc-400">
                                                        {session.participants} participants
                                                    </span>
                                                </div>

                                                <div className="flex space-x-2">
                                                    <button className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 rounded text-xs">
                                                        Edit
                                                    </button>
                                                    <button className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 rounded text-xs">
                                                        Join Now
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-zinc-400">
                                    <Calendar size={48} className="mx-auto mb-3 opacity-30" />
                                    <p>You don't have any upcoming study sessions.</p>
                                    <button className="mt-4 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-sm text-white">
                                        Create Your First Session
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Past Sessions */}
                        <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Past Study Sessions</h2>
                                <button className="text-sm text-emerald-400 hover:text-emerald-300">
                                    View All
                                </button>
                            </div>

                            <div className="space-y-4">
                                {[...Array(2)].map((_, i) => (
                                    <div key={i} className="bg-zinc-700/20 rounded-xl p-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-zinc-300">{["Linear Algebra Review", "Database Systems Quiz Prep"][i]}</h3>
                                                <div className="flex items-center text-zinc-500 text-sm mt-1">
                                                    <Calendar size={14} className="mr-1" />
                                                    <span>{["Mar 28, 2025", "Mar 22, 2025"][i]}</span>
                                                    <span className="mx-2">•</span>
                                                    <Clock size={14} className="mr-1" />
                                                    <span>{["2:00 PM", "5:30 PM"][i]}</span>
                                                    <span className="mx-2">•</span>
                                                    <span>{["90 min", "60 min"][i]}</span>
                                                </div>
                                            </div>
                                            <div className="text-zinc-500 text-xs">
                                                Completed
                                            </div>
                                        </div>

                                        <div className="mt-3 flex justify-between items-center">
                                            <span className="text-sm text-zinc-400">
                                                {[4, 3][i]} participants
                                            </span>
                                            <button className="px-3 py-1 bg-zinc-600 hover:bg-zinc-500 rounded text-xs">
                                                View Notes
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Left Column - Account Settings */}
                        <div className="md:col-span-2 space-y-6">
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <h2 className="text-xl font-bold mb-6">Account Settings</h2>

                                <div className="space-y-6">
                                    {/* Personal Information */}
                                    <div>
                                        <h3 className="text-zinc-400 text-sm mb-3">Personal Information</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    value={userData.name}
                                                    className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                                />
                                            </div>


                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm mb-2">University</label>
                                                    <input
                                                        type="text"
                                                        value={userData.university}
                                                        className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                                        disabled
                                                    />
                                                    <p className="text-xs text-zinc-500 mt-1">University cannot be changed</p>
                                                </div>

                                                <div>
                                                    <label className="block text-sm mb-2">Year</label>
                                                    <select className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white">
                                                        <option>Freshman</option>
                                                        <option>Sophomore</option>
                                                        <option selected>Junior</option>
                                                        <option>Senior</option>
                                                        <option>Graduate Student</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm mb-2">Major</label>
                                                <input
                                                    type="text"
                                                    value={userData.major}
                                                    className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm mb-2">Location</label>
                                                <input
                                                    type="text"
                                                    value={userData.location}
                                                    className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Account Settings */}
                                <div className="mt-8">
                                    <h3 className="text-zinc-400 text-sm mb-3">Account Settings</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                value="emma.rodriguez@stanford.edu"
                                                className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                                disabled
                                            />
                                            <p className="text-xs text-zinc-500 mt-1">University email cannot be changed</p>
                                        </div>

                                        <div>
                                            <label className="block text-sm mb-2">Phone Number</label>
                                            <input
                                                type="tel"
                                                placeholder="(XXX) XXX-XXXX"
                                                className="w-full bg-zinc-700 border border-zinc-600 rounded-lg p-3 text-white"
                                            />
                                        </div>

                                        <div>
                                            <button className="text-sm text-emerald-400 hover:text-emerald-300">
                                                Change Password
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div className="flex justify-end mt-6">
                                    <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-sm">
                                        Save Changes
                                    </button>
                                </div>
                            </div>

                            {/* Privacy Settings */}
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <h2 className="text-xl font-bold mb-6">Privacy & Visibility</h2>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between py-3 border-b border-zinc-700">
                                        <div>
                                            <label htmlFor="profileVisibility" className="text-sm font-medium">
                                                Profile Visibility
                                            </label>
                                            <p className="text-xs text-zinc-400 mt-1">Control who can see your public profile.</p>
                                        </div>
                                        <label htmlFor="profileVisibility" className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                id="profileVisibility"
                                                className="sr-only peer"
                                                checked={privacySettings.profileVisibility}
                                                onChange={() => handlePrivacyChange('profileVisibility')}
                                            />
                                            <div className="w-11 h-6 bg-zinc-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-emerald-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:border-zinc-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between py-3 border-b border-zinc-700">
                                        <div>
                                            <label htmlFor="allowDirectMessages" className="text-sm font-medium">
                                                Allow Direct Messages
                                            </label>
                                            <p className="text-xs text-zinc-400 mt-1">Receive messages from other students.</p>
                                        </div>
                                        <label htmlFor="allowDirectMessages" className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                id="allowDirectMessages"
                                                className="sr-only peer"
                                                checked={privacySettings.allowDirectMessages}
                                                onChange={() => handlePrivacyChange('allowDirectMessages')}
                                            />
                                            <div className="w-11 h-6 bg-zinc-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-emerald-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:border-zinc-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between py-3">
                                        <div>
                                            <label htmlFor="showStudyActivity" className="text-sm font-medium">
                                                Show Study Session Activity
                                            </label>
                                            <p className="text-xs text-zinc-400 mt-1">Display your participation in study sessions on your profile.</p>
                                        </div>
                                        <label htmlFor="showStudyActivity" className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                id="showStudyActivity"
                                                className="sr-only peer"
                                                checked={privacySettings.showStudyActivity}
                                                onChange={() => handlePrivacyChange('showStudyActivity')}
                                            />
                                            <div className="w-11 h-6 bg-zinc-700 rounded-full peer peer-focus:ring-2 peer-focus:ring-emerald-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border after:border-zinc-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                                        </label>
                                    </div>
                                </div>

                                <div className="flex justify-end mt-6">
                                    <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-full text-sm">
                                        Save Privacy Settings
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Other Settings */}
                        <div className="space-y-6">
                            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
                                <h2 className="text-xl font-bold mb-6">Other Settings</h2>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-3 border-b border-zinc-700">
                                        <div>
                                            <h3 className="font-medium">Notifications</h3>
                                            <p className="text-sm text-zinc-400">Manage email and in-app notifications.</p>
                                        </div>
                                        <button className="text-emerald-400 hover:text-emerald-300 text-sm">Manage</button>
                                    </div>
                                    <div className="flex justify-between items-center pb-3 border-b border-zinc-700">
                                        <div>
                                            <h3 className="font-medium">Blocked Users</h3>
                                            <p className="text-sm text-zinc-400">View and unblock users.</p>
                                        </div>
                                        <button className="text-emerald-400 hover:text-emerald-300 text-sm">View</button>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <h3 className="font-medium">Log Out</h3>
                                            <p className="text-sm text-zinc-400">Securely log out from all devices.</p>
                                        </div>
                                        <button className="text-red-500 hover:text-red-400 text-sm flex items-center">
                                            <LogOut size={16} className="mr-1" /> Log Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}