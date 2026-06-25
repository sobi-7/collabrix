import { useNavigate } from 'react-router-dom';
import KanbanBoard from '../components/KanbanBoard';

const ProjectPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Project Board</h1>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
        </div>
      </nav>

      <KanbanBoard />
    </div>
  );
};

export default ProjectPage;