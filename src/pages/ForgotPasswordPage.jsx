import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      console.log('🔄 Requesting password reset for:', email);

      const response = await api.post('/api/password/forgot-password', { email });

      console.log('✅ Password reset email sent');
      setSuccess('✅ Password reset link sent to your email!');

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to send reset email';
      setError(errorMessage);
      console.error('❌ Error:', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Task Manager</h1>
          <p className="text-white/70">🔐 Forgot Password</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
          />

          {error && (
            <div className="bg-red-500/30 border border-red-400 text-red-200 px-4 py-2 rounded-lg text-sm">
              ❌ {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/30 border border-green-400 text-green-200 px-4 py-2 rounded-lg text-sm">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold bg-purple-700/30 text-white backdrop-blur-md hover:bg-white/40 transition disabled:bg-gray-400 disabled:cursor-not-allowed mt-6"
          >
            {loading ? '⏳ Sending...' : '📧 Send Reset Link'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="w-full mt-4 text-white/80 hover:text-white text-sm transition"
        >
          ← Back to Login
        </button>

        <div className="mt-6 p-4 bg-blue-500/20 border border-blue-400 rounded-lg">
          <p className="text-blue-200 text-xs leading-relaxed">
            💡 Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;