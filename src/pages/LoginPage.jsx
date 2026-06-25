// import { useState } from 'react';
// import { authAPI } from '../services/api';
// import { useNavigate } from 'react-router-dom';
// import { useSearchParams } from 'react-router-dom';

// const LoginPage = ({ setIsAuthenticated }) => {
//   const [searchParams] = useSearchParams();
//   const invitationToken = searchParams.get('token');
//   const [isSignup, setIsSignup] = useState(false);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   // SEPARATE SIGNUP FUNCTION
//   // const handleSignup = async (e) => {
//   //   e.preventDefault();
//   //   setError('');
//   //   setLoading(true);

//   //   try {
//   //     console.log('🔄 Calling SIGNUP API...');

//   //     if (!name.trim()) {
//   //       setError('Name is required');
//   //       setLoading(false);
//   //       return;
//   //     }

//   //     const response = await authAPI.signup(email, password, name, invitationToken);
//   //     console.log('✅ Signup successful:', response.data.user);

//   //     localStorage.setItem('token', response.data.token);
//   //     localStorage.setItem('user', JSON.stringify(response.data.user));

//   //     setEmail('');
//   //     setPassword('');
//   //     setName('');
//   //     setIsAuthenticated(true);
//   //     navigate('/dashboard');
//   //   } catch (err) {
//   //     const errorMessage = err.response?.data?.message || 'Signup failed';
//   //     setError(errorMessage);
//   //     console.error('❌ Signup error:', errorMessage);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // SEPARATE LOGIN FUNCTION
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       console.log('🔄 Calling LOGIN API...');
//       const response = await authAPI.login(email, password,   invitationToken);
//       console.log('✅ Login successful:', response.data.user);

//       localStorage.setItem('token', response.data.token);
//       localStorage.setItem('user', JSON.stringify(response.data.user));

//       setEmail('');
//       setPassword('');
//       setIsAuthenticated(true);
//       navigate('/dashboard');
//     } catch (err) {
//       const errorMessage = err.response?.data?.message || 'Login failed';
//       setError(errorMessage);
//       console.error('❌ Login error:', errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ROUTER FUNCTION
//   // const handleSubmit = (e) => {
//   //   if (isSignup) {
//   //     handleSignup(e);
//   //   } else {
//   //     handleLogin(e);
//   //   }
//   // };
// const isFromInvitation = !!invitationToken;
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center p-4">
// //       <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
// //         <h1 className="text-3xl font-bold text-center mb-8 text-white">Task Manager</h1>

// //         <form onSubmit={handleSubmit} className="space-y-4">
// //           {isSignup && (
// //             <input
// //               type="text"
// //               placeholder="Full Name"
// //               value={name}
// //               onChange={(e) => setName(e.target.value)}
// //               className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
// //               required={isSignup}
// //             />
// //           )}

// //           <input
// //             type="email"
// //             placeholder="Email"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
// //             required
// //           />

// //           <input
// //             type="password"
// //             placeholder="Password"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
// //             required
// //           />

// //           {error && (
// //             <div className="bg-red-500/30 border border-red-400 text-red-200 px-4 py-2 rounded-lg text-sm">
// //               ❌ {error}
// //             </div>
// //           )}

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full py-2 rounded-lg font-semibold bg-purple-700/30 text-white backdrop-blur-md hover:bg-white/40 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
// //           >
// //             {loading ? 'Loading...' : isSignup ? 'Sign Up' : 'Login'}
// //           </button>
// //         </form>

// //         <button
// //           type="button"
// //           onClick={() => {
// //             setIsSignup(!isSignup);
// //             setError('');
// //             setEmail('');
// //             setPassword('');
// //             setName('');
// //           }}
// //           className="w-full mt-4 text-white/80 hover:text-white text-sm transition"
// //         >
// //           {isSignup ? '👤 Already have an account? Login' : "Don't have an account? Sign up"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };



//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center p-4">
//       <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
//         <h1 className="text-3xl font-bold text-center mb-2 text-white">Task Manager</h1>

//         <p className="text-center text-white/70 text-sm mb-8">
//           {isFromInvitation ? '🎉 Welcome! Login to join your team' : 'Login to your account'}
//         </p>

//         <form onSubmit={handleLogin} className="space-y-4">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
//           />

//           {error && (
//             <div className="bg-red-500/30 border border-red-400 text-red-200 px-4 py-2 rounded-lg text-sm">
//               ❌ {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full py-2 rounded-lg font-semibold bg-purple-700/30 text-white backdrop-blur-md hover:bg-white/40 transition disabled:bg-gray-400"
//           >
//             {loading ? '⏳ Loading...' : '🔑 Login'}
//           </button>
//         </form>

//         {/* NO signup link - members can't signup */}
//         {!isFromInvitation && (
//           <p className="text-center text-white/60 text-xs mt-6">
//             💼 Need an account? Ask your administrator for an invitation
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };
// export default LoginPage;

import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useNavigate, useSearchParams } from 'react-router-dom';

const LoginPage = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // GET INVITATION TOKEN FROM URL
  const invitationToken = searchParams.get('token');

  // Pre-fill email from URL if coming from invitation
  useEffect(() => {
    if (invitationToken) {
      console.log('🎫 Invitation token detected:', invitationToken.substring(0, 20) + '...');
    }
  }, [invitationToken]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('🔄 Calling login API...');
      console.log('📧 Email:', email);
      console.log('🔐 Has token:', !!invitationToken);

      // PASS INVITATION TOKEN TO LOGIN
      const response = await authAPI.login(
        email,
        password,
        invitationToken  // ← THIS IS CRITICAL
      );

      console.log('✅ Login successful:', response.data.user);

      // Store token
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      console.log('💾 User stored:', response.data.user);

      setEmail('');
      setPassword('');
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      console.error('❌ Login error:', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2 text-white">
          Task Manager
        </h1>

        <p className="text-center text-white/70 text-sm mb-8">
          {invitationToken ? '🎉 Welcome! Login to join your team' : 'Welcome back'}
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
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
            className="w-full py-2 rounded-lg font-semibold bg-purple-700/30 text-white backdrop-blur-md hover:bg-white/40 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? '⏳ Loading...' : '🔑 Login'}
          </button>
        </form>

        {/* Info */}
        {!invitationToken && (
          <p className="text-center text-white/60 text-xs mt-6">
            💼 Need an account? Ask your administrator for an invitation
          </p>
        )}
        {/* Forgot Password Link */}
        <button
          type="button"
          onClick={() => navigate('/forgot-password')}
          className="w-full mt-2 text-white/60 hover:text-white text-xs transition"
        >
          🔐 Forgot Password?
        </button>
      </div>
    </div>
  );
};

export default LoginPage;