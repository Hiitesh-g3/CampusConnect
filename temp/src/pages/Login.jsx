import { useState } from 'react';
import { 
  Video, 
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronLeft,
} from 'lucide-react';

/*export default function CampusChatAuth() {
  // State to toggle between login and signup
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  
  return (
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col">
      {authMode === 'login' ? <LoginPage setAuthMode={setAuthMode} /> : <SignupPage setAuthMode={setAuthMode} />}
    </div>
  );*/
//}

function Login(/*{ setAuthMode }*/) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  return (
    <>
    <div className="min-h-screen bg-zinc-900 text-white flex flex-col">
      {/* Header/Nav */}
      <nav className="backdrop-blur-lg bg-zinc-900/70 border-b border-zinc-800 py-4 px-6 flex justify-between items-center">
        <a href="/" className="flex items-center space-x-2">
          <Video className="text-emerald-400" size={24} />
          <span className="text-lg font-bold">campus<span className="text-emerald-400">chat</span></span>
        </a>
        <a href="/" className="text-zinc-400 hover:text-white text-sm flex items-center">
          <ChevronLeft size={16} className="mr-1" /> Back to Home
        </a>
      </nav>
      
      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        {/* Background gradient elements */}
        <div className="absolute top-0 left-1/2 w-1/3 h-1/3 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/4 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-md z-10">
          <div className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
              <p className="text-zinc-400">Sign in to continue to campuschat</p>
            </div>
            
            <form>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" htmlFor="email">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="E-mail or username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <Mail size={18} className="absolute left-3 top-3.5 text-zinc-500" />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="block text-sm font-medium" htmlFor="password">Password</label>
                    <a href="#" className="text-sm text-emerald-400 hover:text-emerald-300">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 px-4 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <Lock size={18} className="absolute left-3 top-3.5 text-zinc-500" />
                    <button 
                      type="button" 
                      className="absolute right-3 top-3.5 text-zinc-500 hover:text-zinc-300"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-emerald-500 focus:ring-emerald-500"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-400">
                    Remember me for 30 days
                  </label>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-colors"
                >
                  Sign in
                </button>
              </div>
            </form>
            
            <div className="mt-8 pt-6 border-t border-zinc-700 text-center">
              <p className="text-zinc-400 text-sm">
                Don't have an account?{' '}
                <button 
                  className="text-emerald-400 hover:text-emerald-300 font-medium"
                  onClick={() => navigate('/signup')}
                >
                  Sign up
                </button>
              </p>
            </div>
          </div>
          
          <p className="text-center text-zinc-500 text-xs mt-8">
            By signing in, you agree to our <a href="#" className="underline hover:text-zinc-400">Terms of Service</a> and <a href="#" className="underline hover:text-zinc-400">Privacy Policy</a>.
          </p>
        </div>
      </div>
      </div>
    </>
  );
}

export default Login;