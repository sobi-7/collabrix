import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useNavigate, useSearchParams } from 'react-router-dom';

const AdminSignupPage = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [adminSignupCode, setAdminSignupCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Pre-fill code if provided in URL
  useEffect(() => {
    const codeFromUrl = searchParams.get('code');
    if (codeFromUrl) {
      setAdminSignupCode(codeFromUrl);
    }
  }, [searchParams]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('🔄 Creating admin account...');

      if (!name.trim()) {
        setError('Name is required');
        setLoading(false);
        return;
      }

      if (!adminSignupCode.trim()) {
        setError('Admin signup code is required');
        setLoading(false);
        return;
      }

      const response = await authAPI.signup(
        email,
        password,
        name,
        adminSignupCode
      );

      console.log('✅ Admin account created:', response.data.user);

      // Store token
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      setEmail('');
      setPassword('');
      setName('');
      setAdminSignupCode('');
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Signup failed';
      setError(errorMessage);
      console.error('❌ Signup error:', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Task Manager</h1>
          <p className="text-white/70">👑 Admin Signup</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {/* Name Field */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          {/* Email Field */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          {/* Password Field */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          {/* Admin Signup Code Field */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-white/80 text-sm font-semibold">Admin Signup Code</label>
              <button
                type="button"
                onClick={() => setShowCode(!showCode)}
                className="text-white/60 hover:text-white text-xs"
              >
                {showCode ? '🙈 Hide' : '👁️ Show'}
              </button>
            </div>
            <input
              type={showCode ? 'text' : 'password'}
              placeholder="Enter admin signup code"
              value={adminSignupCode}
              onChange={(e) => setAdminSignupCode(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <p className="text-white/50 text-xs mt-1">
              Ask your organization administrator for the signup code
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/30 border border-red-400 text-red-200 px-4 py-2 rounded-lg text-sm">
              ❌ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold bg-purple-700/30 text-white backdrop-blur-md hover:bg-white/40 transition disabled:bg-gray-400 disabled:cursor-not-allowed mt-6"
          >
            {loading ? '⏳ Creating Account...' : '👑 Create Admin Account'}
          </button>
        </form>

        {/* Link to Login */}
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="w-full mt-4 text-white/80 hover:text-white text-sm transition"
        >
          Already have an account? Login
        </button>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-500/20 border border-blue-400 rounded-lg">
          <p className="text-blue-200 text-xs leading-relaxed">
            💡 <strong>Admin accounts</strong> can create teams and invite members. Only use this if you're starting a new organization.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminSignupPage;