import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import api from '../services/api';
import TeamDashboard from '../components/TeamDashboard';
import useUserRole from '../hooks/useUserRole';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateTeam, setShowCreateTeam] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { users, isSystemAdmin } = useUserRole();
  // const { users, isTeamAdmin } = useUserRole();
  const canCreateTeam = user?.can_create_team;
  useEffect(() => {
    loadUser();
    loadTeams();
  }, []);

  const loadUser = async () => {
    try {
      const response = await authAPI.getMe();
      setUser(response.data);
    } catch (error) {
      console.error('Failed to load user:', error);
      navigate('/login');
    }
  };

  const loadTeams = async () => {
    try {
      const response = await api.get('/api/teams');
      setTeams(response.data);
      if (response.data.length > 0) {
        setSelectedTeam(response.data[0]);
      }
    } catch (error) {
      console.error('Failed to load teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    setError('');

    if (!teamName.trim()) {
      setError('Team name required');
      return;
    }

    try {
      await api.post('/api/teams', { name: teamName });
      setTeamName('');
      setShowCreateTeam(false);
      loadTeams();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create team');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setTimeout(() => {
      navigate('/login');
    }, 100);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Task Manager</h1>
          <div className="flex items-center gap-4">
             <div>
              <span className="text-gray-700 font-medium">{user?.name}</span>
              {/* NEW: Show user role */}
              <div className="text-sm text-gray-500">
                {isSystemAdmin ? (
                  <span className="text-blue-600 font-semibold">👑 Admin</span>
                ) : (
                  <span className="text-gray-600">👤 Member</span>
                )}
              </div>
              </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs for Teams */}
        <div className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {teams.map((team) => (
              <button
                key={team._id}
                onClick={() => setSelectedTeam(team)}
                className={`px-6 py-3 rounded-lg font-medium transition whitespace-nowrap ${
                  selectedTeam?._id === team._id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {team.name}
              </button>
            ))}
             {!showCreateTeam && isSystemAdmin && (
              <button
                onClick={() => setShowCreateTeam(true)}
                className="px-6 py-3 rounded-lg font-medium bg-green-600 text-white hover:bg-green-700 transition whitespace-nowrap"
              >
                + New Team
              </button>
            )}
             {/* Message for users without permission */}
          {!isSystemAdmin && teams.length === 0 && (   
             <div className="px-6 py-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-sm">
              💡 You're a member. Contact an admin to create a team.
            </div>
          )}
          </div>

             {showCreateTeam && isSystemAdmin && (
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
              <form onSubmit={handleCreateTeam}>
                <input
                  type="text"
                  placeholder="Team name"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded mb-2"
                  autoFocus
                />
                {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateTeam(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
           {showCreateTeam && !canCreateTeam && (
          <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
            <p className="text-red-800 font-semibold">❌ Permission Denied</p>
            <p className="text-red-700 text-sm">
              Only administrators can create teams. Please contact your admin to create a team.
            </p>
            <button
              onClick={() => setShowCreateTeam(false)}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Close
            </button>
          </div>
        )}
        </div>

        {/* Dashboard */}
        {selectedTeam ? (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">{selectedTeam.name} Statistics</h2>
              <button
                onClick={() => navigate(`/team/${selectedTeam._id}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Manage Team
              </button>
            </div>
            <TeamDashboard stats={selectedTeam.stats} />
          </div>
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-sm text-center">
            <p className="text-gray-500 text-lg">No teams yet. Create one to get started!</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;