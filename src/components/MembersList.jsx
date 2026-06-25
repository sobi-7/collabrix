import { useState } from 'react';
import { teamAPI } from '../services/api';

const MembersList = ({ team, currentUserId, onMemberRemoved }) => {
  const [removing, setRemoving] = useState(null);
  const [error, setError] = useState('');

  // Check if current user is admin
  const isAdmin = team?.members?.some((member) => {
    const userId = typeof member.user_id === 'string' 
      ? member.user_id 
      : member.user_id._id;
    return userId === currentUserId && member.role === 'admin';
  });

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Are you sure you want to remove this member?')) {
      return;
    }

    setRemoving(memberId);
    setError('');

    try {
      await teamAPI.removeMember(team._id, memberId);
      onMemberRemoved();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove member');
    } finally {
      setRemoving(null);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <h3 className="text-lg font-bold mb-4">
        Team Members ({team?.members?.length || 0})
      </h3>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4">
          {error}
        </div>
      )}

      <div className="space-y-2">
        {team?.members && team.members.length > 0 ? (
          team.members.map((member) => {
            const user = typeof member.user_id === 'string'
              ? null
              : member.user_id;

            const userId = typeof member.user_id === 'string'
              ? member.user_id
              : member.user_id._id;

            return (
              <div
                key={member._id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition"
              >
                <div className="flex-1">
                  {user ? (
                    <>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </>
                  ) : (
                    <p className="text-gray-500 italic">Loading user info...</p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {/* Role Badge */}
                  <span
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      member.role === 'admin'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {member.role === 'admin' ? '👑 Admin' : 'Member'}
                  </span>

                  {/* Delete Button - Only for admins, can't delete themselves */}
                  {isAdmin && userId !== currentUserId && (
                    <button
                      onClick={() => handleRemoveMember(userId)}
                      disabled={removing === userId}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 disabled:bg-gray-400"
                    >
                      {removing === userId ? 'Removing...' : 'Remove'}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500">No members in this team</p>
        )}
      </div>
    </div>
  );
};

export default MembersList;