import { useState } from 'react';
import { 
  Video, 
  Shield, 
  Users, 
  ChevronRight,
  X,
  Check,
  Globe,
  Book,
  Music,
  Tv,
  Trophy
} from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Navigation */}
      <nav className="backdrop-blur-lg bg-zinc-900/70 sticky top-0 z-50 border-b border-zinc-800 py-4 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Video className="text-emerald-400" size={24} />
          <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm">
          <a href="#features" className="text-zinc-300 hover:text-white">Features</a>
          <a href="#how" className="text-zinc-300 hover:text-white">How It Works</a>
          <a href="#testimonials" className="text-zinc-300 hover:text-white">Testimonials</a>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 rounded-full text-zinc-300 hover:text-white text-sm">Log In</button>
          <button className="px-4 py-2 bg-emerald-500 rounded-full hover:bg-emerald-600 text-sm font-medium">Sign Up</button>
        </div>
      </nav>
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-24 pb-32 px-6 md:px-16">
        {/* Background gradient elements */}
        <div className="absolute top-0 left-1/2 w-1/3 h-1/3 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-xl">
              <div className="inline-flex items-center rounded-full bg-zinc-800 px-3 py-1 text-sm mb-6">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2"></span>
                <span>Students only. Verified spaces.</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Meet students from <span className="text-emerald-400">anywhere</span>, right now</h1>
              <p className="text-zinc-400 text-lg mb-8">Random video chats exclusively for verified college students. Make connections, find study partners, or just hang out - all with people who get student life.</p>
              
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="your.name@university.edu" 
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-full py-4 px-6 pr-36 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="absolute right-2 top-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full px-6 py-2 font-medium">
                  Join Now
                </button>
              </div>
              <p className="text-zinc-500 text-sm mt-3">Join 25,000+ students from 500+ universities</p>
            </div>
            
            <div className="relative w-full md:w-1/2">
              <div className="aspect-video bg-zinc-800 rounded-2xl overflow-hidden shadow-xl relative">
                <img src="/api/placeholder/640/360" alt="Video Chat Interface" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/40 backdrop-blur-sm p-4 rounded-xl">
                    <Video className="text-emerald-400" size={48} />
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -bottom-8 -right-4 bg-zinc-800 p-4 rounded-2xl shadow-lg border border-zinc-700">
                <div className="flex items-center gap-3">
                  <img src="/api/placeholder/40/40" alt="User" className="rounded-full" />
                  <div>
                    <p className="font-medium">James D.</p>
                    <p className="text-xs text-zinc-400">Stanford University</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -left-4 bg-zinc-800 p-4 rounded-2xl shadow-lg border border-zinc-700">
                <div className="flex items-center gap-3">
                  <img src="/api/placeholder/40/40" alt="User" className="rounded-full" />
                  <div>
                    <p className="font-medium">Emma L.</p>
                    <p className="text-xs text-zinc-400">NYU</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Trusted Universities */}
      <div className="py-12 px-6 md:px-16 border-t border-zinc-800 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-zinc-500 mb-6 text-sm">STUDENTS FROM TOP UNIVERSITIES USE CAMPUSCHAT</p>
          <div className="flex flex-wrap justify-center gap-10 opacity-60">
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
            <div className="h-6 w-24 bg-zinc-700 rounded"></div>
          </div>
        </div>
      </div>
      
      {/* Features */}
      <div id="features" className="py-24 px-6 md:px-16 bg-gradient-to-b from-zinc-900 to-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need, <span className="text-emerald-400">nothing you don't</span></h2>
            <p className="text-zinc-400 max-w-xl mx-auto">We've stripped away the distractions to focus on what matters: making meaningful connections with fellow students.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
              <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Shield className="text-emerald-400" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Students</h3>
              <p className="text-zinc-400">Every user is verified with their .edu email, ensuring you're only meeting other students.</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
              <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Globe className="text-emerald-400" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Global Student Network</h3>
              <p className="text-zinc-400">Connect with students from universities worldwide, expanding your perspective beyond campus.</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
              <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <Book className="text-emerald-400" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Academic Filtering</h3>
              <p className="text-zinc-400">Find students in your major or courses for study partners and academic conversations.</p>
            </div>
          </div>
          
          {/* New Features Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-8 text-center">Exciting <span className="text-emerald-400">New Features</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
                <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Music className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Album Listening Parties</h3>
                <p className="text-zinc-400">Host or join synchronized music sessions where you can listen to albums together and chat about your favorite tracks in real-time.</p>
              </div>
              
              <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
                <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Tv className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Match Watching Parties</h3>
                <p className="text-zinc-400">Never watch sports alone again! Sync up with fellow fans to watch and cheer for your school team together with live reactions.</p>
              </div>
              
              <div className="bg-zinc-800/50 border border-zinc-700 p-6 rounded-2xl hover:border-zinc-600 transition-all">
                <div className="bg-emerald-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Trophy className="text-emerald-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Hosting Leaderboard</h3>
                <p className="text-zinc-400">Get recognized for creating engaging spaces. Top hosts earn badges and campus reputation points on our monthly leaderboards.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 flex justify-center">
            <button className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-full font-medium inline-flex items-center">
              Explore All Features <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
      
      {/* How It Works */}
      <div id="how" className="py-24 px-6 md:px-16 bg-zinc-800 relative overflow-hidden">
        {/* Background gradient element */}
        <div className="absolute top-1/2 left-0 w-1/4 h-1/3 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2"></div>
        
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get started in <span className="text-emerald-400">seconds</span></h2>
            <p className="text-zinc-400 max-w-xl mx-auto">No complex setup. Just verify and connect.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="rounded-full w-16 h-16 flex items-center justify-center bg-zinc-700 text-emerald-400 font-bold text-2xl mx-auto mb-6">1</div>
              <h3 className="text-xl font-bold mb-2">Verify Your Email</h3>
              <p className="text-zinc-400">Sign up with your .edu email and get instant access to the platform.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="rounded-full w-16 h-16 flex items-center justify-center bg-zinc-700 text-emerald-400 font-bold text-2xl mx-auto mb-6">2</div>
              <h3 className="text-xl font-bold mb-2">Set Your Preferences</h3>
              <p className="text-zinc-400">Choose your interests, major, or go completely random.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="rounded-full w-16 h-16 flex items-center justify-center bg-zinc-700 text-emerald-400 font-bold text-2xl mx-auto mb-6">3</div>
              <h3 className="text-xl font-bold mb-2">Start Chatting</h3>
              <p className="text-zinc-400">Hit the button and get instantly connected with another student.</p>
            </div>
          </div>
          
          <div className="mt-16 relative bg-zinc-900 rounded-2xl border border-zinc-700 overflow-hidden">
            <div className="aspect-[21/9] w-full">
              <div className="h-full w-full flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="inline-flex items-center bg-zinc-800 rounded-full px-4 py-2 mb-4">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 mr-2"></span>
                    <span className="text-sm">Live Preview</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Experience the interface</h3>
                  <p className="text-zinc-400 mb-4">Clean, intuitive, and focused on connection</p>
                  <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-full font-medium inline-flex items-center">
                    Watch Demo <Video size={16} className="ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* New Feature Showcase */}
      <div className="py-24 px-6 md:px-16 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Connect in <span className="text-emerald-400">new ways</span></h2>
            <p className="text-zinc-400 max-w-xl mx-auto">Explore our newest features designed to bring campus life online.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-500/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="inline-flex items-center bg-emerald-500/10 rounded-full px-3 py-1 text-sm text-emerald-400 mb-4">
                  <span>NEW FEATURE</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Album Listening Party</h3>
                <p className="text-zinc-400 mb-6">Share your music taste with fellow students. Create synchronized listening rooms for new album drops or your personal playlists.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>Synchronized playback for all participants</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>Live reactions and discussion</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>Connect with students who share your music taste</span>
                  </li>
                </ul>
                <div className="aspect-video bg-zinc-900 rounded-xl overflow-hidden">
                  <div className="h-full w-full flex items-center justify-center">
                    <Music size={48} className="text-emerald-400 opacity-40" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <div className="inline-flex items-center bg-emerald-500/10 rounded-full px-3 py-1 text-sm text-emerald-400 mb-4">
                  <span>NEW FEATURE</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Match Watching Party</h3>
                <p className="text-zinc-400 mb-6">Never cheer alone! Rally together with your school's fans to watch games with live video reactions.</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>Synchronized match timers</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>Live reaction cams during key moments</span>
                  </li>
                  <li className="flex items-start">
                    <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                    <span>School-specific watch rooms</span>
                  </li>
                </ul>
                <div className="aspect-video bg-zinc-900 rounded-xl overflow-hidden">
                  <div className="h-full w-full flex items-center justify-center">
                    <Tv size={48} className="text-emerald-400 opacity-40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Hosting Leaderboard Feature */}
          <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-emerald-500/20 rounded-2xl p-8 shadow-xl shadow-emerald-500/5 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-emerald-500/10 rounded-full blur-3xl"></div>
            
            <div className="relative">
              <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                <div className="md:w-1/2">
                  <div className="inline-flex items-center bg-emerald-500/10 rounded-full px-3 py-1 text-sm text-emerald-400 mb-4">
                    <span>TRENDING FEATURE</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Hosting Leaderboard</h3>
                  <p className="text-zinc-400 mb-6">Get recognized for creating engaging spaces. Top hosts earn badges and campus reputation points on our monthly leaderboards.</p>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                      <span>Earn points for every successful event you host</span>
                    </li>
                    <li className="flex items-start">
                      <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                      <span>Win exclusive campus badges and profile flair</span>
                    </li>
                    <li className="flex items-start">
                      <Check size={18} className="text-emerald-400 mr-2 mt-0.5" />
                      <span>Top hosts get featured on school-wide leaderboards</span>
                    </li>
                  </ul>
                </div>
                
                <div className="md:w-1/2">
                  <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4">
                    <h4 className="text-center font-bold mb-4">March Leaderboard</h4>
                    <div className="space-y-4">
                      <div className="flex items-center bg-zinc-700/50 p-3 rounded-lg">
                        <div className="rounded-full bg-emerald-400 w-8 h-8 flex items-center justify-center font-bold mr-3">1</div>
                        <img src="/api/placeholder/32/32" alt="User" className="rounded-full mr-3" />
                        <div className="flex-1">
                          <p className="font-medium">Alex J.</p>
                          <p className="text-xs text-zinc-400">Berkeley</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">2,456</p>
                          <p className="text-xs text-zinc-400">Points</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center bg-zinc-700/30 p-3 rounded-lg">
                        <div className="rounded-full bg-zinc-500 w-8 h-8 flex items-center justify-center font-bold mr-3">2</div>
                        <img src="/api/placeholder/32/32" alt="User" className="rounded-full mr-3" />
                        <div className="flex-1">
                          <p className="font-medium">Sarah T.</p>
                          <p className="text-xs text-zinc-400">MIT</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">2,103</p>
                          <p className="text-xs text-zinc-400">Points</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center bg-zinc-700/20 p-3 rounded-lg">
                        <div className="rounded-full bg-amber-700 w-8 h-8 flex items-center justify-center font-bold mr-3">3</div>
                        <img src="/api/placeholder/32/32" alt="User" className="rounded-full mr-3" />
                        <div className="flex-1">
                          <p className="font-medium">Marcus P.</p>
                          <p className="text-xs text-zinc-400">Duke</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">1,879</p>
                          <p className="text-xs text-zinc-400">Points</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Testimonials */}
      <div id="testimonials" className="py-24 px-6 md:px-16 bg-gradient-to-b from-zinc-900 to-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">From <span className="text-emerald-400">students</span> like you</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">Real experiences from verified students using campuschat.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Alex Turner</p>
                  <p className="text-sm text-zinc-400">UCLA, Computer Science</p>
                </div>
              </div>
              <p className="text-zinc-300">"Found three study partners for my algorithms class through random chats. We've been meeting weekly since and all aced our midterms."</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Maya Patel</p>
                  <p className="text-sm text-zinc-400">UPenn, Biology</p>
                </div>
              </div>
              <p className="text-zinc-300">"As an international student, it was hard to make friends. campuschat helped me connect with people from my home country and locals too."</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Jackson Lee</p>
                  <p className="text-sm text-zinc-400">MIT, Engineering</p>
                </div>
              </div>
              <p className="text-zinc-300">"Started using this for project collaborations. Now I'm working with students from Stanford and Yale on a robotics project we're entering in a competition."</p>
            </div>
          </div>
          
          {/* New Testimonials for New Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Emma Rodriguez</p>
                  <p className="text-sm text-zinc-400">Columbia, Music</p>
                </div>
              </div>
              <p className="text-zinc-300">"The album listening parties are incredible! I hosted one for the new Kendrick release and connected with 15 other hip-hop fans across different schools."</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Tyrone Williams</p>
                  <p className="text-sm text-zinc-400">Duke, Sports Management</p>
                </div>
              </div>
              <p className="text-zinc-300">"Match watching parties changed how I experience games. Sharing that buzzer-beater moment with other Duke fans was electric, even though we were all in different states!"</p>
            </div>
            
            <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
              <div className="flex items-center mb-4">
                <img src="/api/placeholder/40/40" alt="Student" className="rounded-full" />
                <div className="ml-3">
                  <p className="font-bold">Sophia Chen</p>
                  <p className="text-sm text-zinc-400">Stanford, Computer Science</p>
                </div>
              </div>
              <p className="text-zinc-300">"I'm super competitive, so the hosting leaderboard motivates me to create better events. Made it to #2 last month and the profile badge gets me so many connection requests!"</p>
            </div>
          </div>
        </div>
      </div>
      
         {/* CTA */}
         <div className="py-20 px-6 md:px-16 bg-zinc-900 relative overflow-hidden">
        {/* Background gradient elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-purple-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to meet your <span className="text-emerald-400">campus match</span>?</h2>
          <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">Join thousands of students already making connections that matter. Start chatting in seconds with your .edu email.</p>
          
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-full font-medium">
              Get Started Free
            </button>
            <button className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-full font-medium">
              Watch Demo
            </button>
          </div>
          
          <p className="mt-6 text-zinc-500 text-sm">No credit card required. Verify with your .edu email.</p>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="py-12 px-6 md:px-16 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-12">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <Video className="text-emerald-400" size={20} />
                <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
              </div>
              <p className="text-zinc-500 max-w-xs mb-6">The safest way to connect with verified college students across the globe.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-zinc-400 hover:text-white">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                    <span className="text-xs">in</span>
                  </div>
                </a>
                <a href="#" className="text-zinc-400 hover:text-white">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                    <span className="text-xs">tw</span>
                  </div>
                </a>
                <a href="#" className="text-zinc-400 hover:text-white">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                    <span className="text-xs">ig</span>
                  </div>
                </a>
                <a href="#" className="text-zinc-400 hover:text-white">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                    <span className="text-xs">tt</span>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold mb-4 text-sm text-zinc-300">Product</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-zinc-500 hover:text-white">Features</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Pricing</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Security</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">For Teams</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-4 text-sm text-zinc-300">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-zinc-500 hover:text-white">Blog</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Help Center</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Guides</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Events</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-4 text-sm text-zinc-300">Company</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-zinc-500 hover:text-white">About</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Careers</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Partners</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Contact</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-4 text-sm text-zinc-300">Legal</h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-zinc-500 hover:text-white">Privacy</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Terms</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Security</a></li>
                  <li><a href="#" className="text-zinc-500 hover:text-white">Cookies</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-zinc-500 text-sm">© 2025 campuschat. All rights reserved.</p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-zinc-500 hover:text-white text-sm">Privacy Policy</a>
              <a href="#" className="text-zinc-500 hover:text-white text-sm">Terms of Service</a>
              <a href="#" className="text-zinc-500 hover:text-white text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}



