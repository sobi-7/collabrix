import { useState } from 'react';
import { teamAPI } from '../services/api';

const DeleteTeamModal = ({ team, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDeleteTeam = async () => {
    setLoading(true);
    setError('');

    try {
      await teamAPI.deleteTeam(team._id);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete team');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        {/* Warning Icon */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800">Delete Team?</h2>
        </div>

        {/* Warning Message */}
        <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
          <p className="text-red-800 text-sm">
            <strong>Warning:</strong> This action cannot be undone. Deleting this team will also delete:
          </p>
          <ul className="text-red-800 text-sm mt-2 ml-4 list-disc">
            <li>All projects in this team</li>
            <li>All tasks in these projects</li>
            <li>All team member associations</li>
          </ul>
        </div>

        {/* Team Name Display */}
        <div className="bg-gray-100 p-4 rounded mb-6">
          <p className="text-sm text-gray-600">Team to be deleted:</p>
          <p className="text-lg font-bold text-gray-800">{team?.name}</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 disabled:bg-gray-200 font-medium transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDeleteTeam}
            disabled={loading}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:bg-red-400 font-medium transition"
          >
            {loading ? 'Deleting...' : 'Delete Team'}
          </button>
        </div>

        {/* Additional Info */}
        <p className="text-xs text-gray-500 mt-4 text-center">
          Only team admins can delete teams.
        </p>
      </div>
    </div>
  );
};

export default DeleteTeamModal;