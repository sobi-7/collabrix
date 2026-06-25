import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { authAPI, teamAPI } from '../services/api';
import api from '../services/api';
import MembersList from '../components/MembersList';
import DeleteTeamModal from '../components/DeleteTeamModal';

const TeamPage = () => {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [teams, setTeams] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showInviteMember, setShowInviteMember] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [memberPassword, setMemberPassword] = useState('');
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

 useEffect(() => {
  if (!teamId) return;

  loadUser();
  loadTeam();
  loadProjects();
}, [teamId]);

  const loadUser = async () => {
    try {
      const response = await authAPI.getMe();
      setUser(response.data);
    } catch (err) {
      console.error('Failed to load user:', err);
    }
  };

  const loadTeam = async () => {
     console.log("🔥 loadTeams called");
    try {
      const response = await api.get(`/api/teams/${teamId}`);
       console.log("✅ response:", response.data);
      console.log(response.data);
      setTeams(response.data);
    } catch (err) {
      console.error('Failed to load team:', err);
    }
  };

  const loadProjects = async () => {
    try {
      const response = await api.get(`/api/projects/team/${teamId}`);
      setProjects(response.data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };
  const handleCreateProject = async (e) => {
    e.preventDefault();
    setError('');

    if (!projectName.trim()) {
      setError('Project name required');
      return;
    }

    try {
      await api.post('/api/projects', {
        team_id: teamId,
        name: projectName,
        description: '',
      });

      setProjectName('');
      setShowCreateProject(false);
      loadProjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  const handleInviteMember = async (e) => {
    e.preventDefault();
    setError('');

   if (!inviteEmail.trim() || !memberPassword.trim()) {
    setError('Email and password are required');
    return;
  }

    try {
    await api.post(`/api/teams/${teamId}/members/invite`, { teamId,
      email: inviteEmail, 
      memberPassword 
    });
      setInviteEmail('');
      setShowInviteMember(false);
      loadTeam(); // Reload to show new member
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to invite member');
    }
  };

  // Check if current user is admin
  const isAdmin = teams?.members?.some(
    (member) => {
      const userId = typeof member.user_id === 'string'
        ? member.user_id
        : member.user_id._id;
      return userId === user?._id && member.role === 'admin';
    }
  );

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* Header */}
{/* Header */}
<nav className="bg-white shadow-sm">
  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
    <div>
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold">{teams?.name}</h1>
        {isAdmin ? (
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
            👑 You are Admin
          </span>
        ) : (
          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-bold">
            👤 You are Member
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500">
        {teams?.members?.length || 0} members
      </p>
    </div>
    <div className="flex gap-2">
      {isAdmin && (
        <button
          onClick={() => setShowDeleteModal(true)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition font-medium"
          title="Only admins can delete teams"
        >
          🗑️ Delete Team
        </button>
      )}
      <button
        onClick={() => navigate('/dashboard')}
        className="text-gray-600 hover:text-gray-900 font-medium"
      >
        ← Back
      </button>
    </div>
  </div>
</nav>
{/* Permissions Section */}
<div className="mb-8 bg-white p-6 rounded shadow-sm">
  <h3 className="text-lg font-bold mb-4">Your Permissions</h3>
  
  {isAdmin ? (
    <div className="bg-blue-50 border border-blue-200 rounded p-4">
      <p className="text-blue-900 font-semibold mb-3">👑 Admin Permissions:</p>
      <ul className="text-sm text-blue-800 space-y-2">
        <li>✅ Invite members to team</li>
        <li>✅ Remove members from team</li>
        <li>✅ Create projects</li>
        <li>✅ Create tasks</li>
        <li>✅ Edit tasks</li>
        <li>✅ Delete tasks</li>
        <li>✅ Delete entire team</li>
      </ul>
    </div>
  ) : (
    <div className="bg-gray-50 border border-gray-200 rounded p-4">
      <p className="text-gray-900 font-semibold mb-3">👤 Member Permissions:</p>
      <ul className="text-sm text-gray-800 space-y-2">
        <li>✅ View team members</li>
        <li>✅ View projects</li>
        <li>✅ Create tasks</li>
        <li>✅ Edit tasks</li>
        <li>✅ Delete tasks</li>
        <li>❌ Cannot invite members</li>
        <li>❌ Cannot remove members</li>
        <li>❌ Cannot delete team</li>
      </ul>
    </div>
  )}
</div>
{/* Delete Modal */}
{showDeleteModal && (
  <DeleteTeamModal
    team={teams}
    onClose={() => setShowDeleteModal(false)}
    onSuccess={() => navigate('/dashboard')}
  />
)}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Members Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {isAdmin && (
              <button
                onClick={() => setShowInviteMember(true)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                + Invite Member
              </button>
            )}
          </div>

         {showInviteMember && (
  <div className="bg-white p-6 rounded shadow-sm mb-6">
    <form onSubmit={handleInviteMember}>
      {/* Email Input */}
      <label htmlFor="invite-email" className="block text-sm font-medium mb-1">Email</label>
      <input
        id="invite-email"
        name="email"
        type="email"
        placeholder="member@example.com"
        value={inviteEmail}
        onChange={(e) => setInviteEmail(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded mb-2"
        required
        autoComplete="email"
      />

      {/* Password Input */}
      <label htmlFor="invite-password" className="block text-sm font-medium mb-1">Password</label>
      <input
        id="invite-password"
        name="new-password"
        type="password"
        placeholder="Enter temporary password"
        value={memberPassword}
        onChange={(e) => setMemberPassword(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded mb-2"
        required
        autoComplete="new-password"
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      
      <div className="flex gap-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Invite
        </button>
        <button type="button" onClick={() => setShowInviteMember(false)} className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400">
          Cancel
        </button>
      </div>
    </form>
  </div>
)}

          <MembersList
            team={teams}
            currentUserId={user?._id}
            onMemberRemoved={loadTeam}
          />
        </div>

        {/* Projects Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Projects</h2>
            <button
              onClick={() => setShowCreateProject(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + New Project
            </button>
          </div>

          {showCreateProject && (
            <div className="bg-white p-6 rounded shadow-sm mb-6">
              <form onSubmit={handleCreateProject}>
                <input
                  type="text"
                  placeholder="Project name"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded mb-2"
                />
                {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateProject(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length > 0 ? (
              projects.map((project) => (
                <div
                  key={project._id}
                  onClick={() => navigate(`/project/${project._id}`)}
                  className="bg-white p-6 rounded shadow-sm hover:shadow-md cursor-pointer transition"
                >
                  <h3 className="text-lg font-bold mb-2">{project.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {project.description || 'No description'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Created {new Date(project.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No projects yet. Create one to get started!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeamPage;