import { useState } from 'react';
import { 
  Video, 
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronLeft,
  User,
  School,
  Check,
  AlertCircle
} from 'lucide-react';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [university, setUniversity] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Basic info, 2: University verification
  const [isEduEmail, setIsEduEmail] = useState(null);
  
  // Check if email is a .edu email
  const checkEduEmail = (email) => {
    return email.toLowerCase().endsWith('.edu');
  };
  
  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    if (newEmail) {
      setIsEduEmail(checkEduEmail(newEmail));
    } else {
      setIsEduEmail(null);
    }
  };
  
  const handleContinue = (e) => {
    e.preventDefault();
    if (email && password && fullName && isEduEmail) {
      setStep(2);
    }
  };
  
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
      
      {/* Signup Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        {/* Background gradient elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="w-full max-w-md z-10">
          {/* Progress indicator */}
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 1 ? 'bg-emerald-500' : 'bg-zinc-700'}`}>
                {step > 1 ? <Check size={18} /> : <span>1</span>}
              </div>
              <div className={`w-12 h-1 ${step > 1 ? 'bg-emerald-500' : 'bg-zinc-700'}`}></div>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step >= 2 ? 'bg-emerald-500' : 'bg-zinc-700'}`}>
                <span>2</span>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">
                {step === 1 ? 'Create your account' : 'Verify your university'}
              </h2>
              <p className="text-zinc-400">
                {step === 1 
                  ? 'Join the student-only video chat platform' 
                  : 'Let\'s make sure you\'re a student'}
              </p>
            </div>
            
            {step === 1 ? (
              <form onSubmit={handleContinue}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="fullName">Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        id="fullName"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                      <User size={18} className="absolute left-3 top-3.5 text-zinc-500" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="signup-email">University Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        id="signup-email"
                        className={`w-full bg-zinc-900 border rounded-lg py-3 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                          isEduEmail === false ? 'border-red-500' : 
                          isEduEmail === true ? 'border-emerald-500' : 
                          'border-zinc-700'
                        }`}
                        placeholder="your.name@university.edu"
                        value={email}
                        onChange={handleEmailChange}
                        required
                      />
                      <Mail size={18} className="absolute left-3 top-3.5 text-zinc-500" />
                      {isEduEmail === false && (
                        <div className="absolute right-3 top-3.5 text-red-500">
                          <AlertCircle size={18} />
                        </div>
                      )}
                      {isEduEmail === true && (
                        <div className="absolute right-3 top-3.5 text-emerald-500">
                          <Check size={18} />
                        </div>
                      )}
                    </div>
                    {isEduEmail === false && (
                      <p className="text-red-500 text-sm mt-1">Must be a valid university (.edu) email</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="signup-password">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="signup-password"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 px-4 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Choose a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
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
                    <p className="text-zinc-500 text-xs mt-1">Must be at least 8 characters</p>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-colors"
                    disabled={!email || !password || !fullName || isEduEmail === false || isEduEmail === null}
                  >
                    Continue
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div className="mb-6">
                  <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-4">
                    <div className="flex items-center">
                      <Mail size={20} className="text-emerald-400 mr-3" />
                      <div>
                        <p className="font-medium">Verification email sent</p>
                        <p className="text-zinc-400 text-sm">We've sent a verification link to {email}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium mb-2" htmlFor="university">Your University</label>
                    <div className="relative">
                      <input
                        type="text"
                        id="university"
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="e.g. Stanford University"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                      />
                      <School size={18} className="absolute left-3 top-3.5 text-zinc-500" />
                    </div>
                  </div>
                  
                  <button
                    type="button"
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-medium transition-colors"
                  >
                    Complete Sign Up
                  </button>
                  
                  <button
                    type="button"
                    className="w-full py-3 border border-zinc-600 hover:bg-zinc-700 rounded-lg font-medium transition-colors"
                    onClick={() => setStep(1)}
                  >
                    Back to previous step
                  </button>
                </div>
                
                <div className="mt-6 bg-zinc-900/70 border border-zinc-700 rounded-lg p-4">
                  <h4 className="font-medium mb-2 flex items-center">
                    <AlertCircle size={16} className="text-emerald-400 mr-2" />
                    Didn't receive an email?
                  </h4>
                  <p className="text-zinc-400 text-sm mb-3">
                    Check your spam folder or request a new verification email.
                  </p>
                  <button className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
                    Resend verification email
                  </button>
                </div>
              </div>
            )}
            
            <div className="mt-8 pt-6 border-t border-zinc-700 text-center">
              <p className="text-zinc-400 text-sm">
                Already have an account?{' '}
                <button 
                  className="text-emerald-400 hover:text-emerald-300 font-medium"
                  onClick={() => setAuthMode('login')}
                >
                  Sign in
                </button>
              </p>
            </div>
          </div>
          
          <p className="text-center text-zinc-500 text-xs mt-8">
            By signing up, you agree to our <a href="#" className="underline hover:text-zinc-400">Terms of Service</a> and <a href="#" className="underline hover:text-zinc-400">Privacy Policy</a>.
          </p>
        </div>
      </div>
      </div>
      </>
  );
}

