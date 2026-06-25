import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import useSocket from '../hooks/useSocket';

const KanbanBoard = () => {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const { socket, joinProject, leaveProject, onTaskCreated, onTaskUpdated, onTaskDeleted } = useSocket();

  useEffect(() => {
    loadTasks();
    joinProject(projectId);

    return () => {
      leaveProject(projectId);
    };
  }, [projectId]);

  // Real-time listeners
  useEffect(() => {
    onTaskCreated((newTask) => {
      if (newTask.project_id === projectId) {
        setTasks((prev) => [...prev, newTask]);
      }
    });

    onTaskUpdated((updatedTask) => {
      if (updatedTask.project_id === projectId) {
        setTasks((prev) =>
          prev.map((task) => (task._id === updatedTask._id ? updatedTask : task))
        );
      }
    });

    onTaskDeleted((deletedTask) => {
      if (deletedTask.project_id === projectId) {
        setTasks((prev) => prev.filter((task) => task._id !== deletedTask.taskId));
      }
    });
  }, [projectId]);

  const loadTasks = async () => {
    try {
      const response = await api.get(`/api/tasks/project/${projectId}`);
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!taskTitle.trim()) return;

    try {
      const response = await api.post('/api/tasks', {
        project_id: projectId,
        title: taskTitle,
        description: '',
      });

      // Emit WebSocket event
      if (socket) {
        socket.emit('task:create', response.data.task);
      }

      setTaskTitle('');
      setShowCreateTask(false);
      loadTasks();
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleChangeStatus = async (taskId, newStatus) => {
    try {
      const response = await api.patch(`/api/tasks/${taskId}`, {
        
        status: newStatus,
      });loadTeams();

      // Emit WebSocket event
      if (socket) {
        socket.emit('task:update', response.data);
      }

      loadTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/api/tasks/${taskId}`);

      // Emit WebSocket event
      if (socket) {
        socket.emit('task:delete', { projectId, taskId });
      }

      loadTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  const todoTasks = tasks.filter((task) => task.status === 'todo');
  const inProgressTasks = tasks.filter((task) => task.status === 'in_progress');
  const doneTasks = tasks.filter((task) => task.status === 'done');

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Create Task Section */}
      <div className="mb-8">
        {!showCreateTask ? (
          <button
            onClick={() => setShowCreateTask(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + New Task
          </button>
        ) : (
          <div className="bg-white p-4 rounded shadow-sm">
            <form onSubmit={handleCreateTask}>
              <input
                type="text"
                placeholder="Task title..."
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded mb-2"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateTask(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* To Do Column */}
        <div className="bg-gray-200 rounded p-4">
          <h3 className="font-bold mb-4 text-lg">To Do ({todoTasks.length})</h3>
          <div className="space-y-2">
            {todoTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onChangeStatus={handleChangeStatus}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="bg-yellow-100 rounded p-4">
          <h3 className="font-bold mb-4 text-lg">In Progress ({inProgressTasks.length})</h3>
          <div className="space-y-2">
            {inProgressTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onChangeStatus={handleChangeStatus}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </div>

        {/* Done Column */}
        <div className="bg-green-100 rounded p-4">
          <h3 className="font-bold mb-4 text-lg">Done ({doneTasks.length})</h3>
          <div className="space-y-2">
            {doneTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onChangeStatus={handleChangeStatus}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TaskCard = ({ task, onChangeStatus, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="bg-white p-3 rounded shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-semibold text-sm flex-1">{task.title}</h4>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="text-gray-400 hover:text-gray-600 text-lg"
        >
          ⋮
        </button>
      </div>

      {showMenu && (
        <div className="mb-2 border-t pt-2 space-y-1">
          {task.status !== 'todo' && (
            <button
              onClick={() => onChangeStatus(task._id, 'todo')}
              className="block w-full text-left text-xs text-gray-600 hover:text-gray-900 px-2 py-1"
            >
              Move to To Do
            </button>
          )}
          {task.status !== 'in_progress' && (
            <button
              onClick={() => onChangeStatus(task._id, 'in_progress')}
              className="block w-full text-left text-xs text-gray-600 hover:text-gray-900 px-2 py-1"
            >
              Move to In Progress
            </button>
          )}
          {task.status !== 'done' && (
            <button
              onClick={() => onChangeStatus(task._id, 'done')}
              className="block w-full text-left text-xs text-gray-600 hover:text-gray-900 px-2 py-1"
            >
              Mark Done
            </button>
          )}
          <button
            onClick={() => {
              onDelete(task._id);
              setShowMenu(false);
            }}
            className="block w-full text-left text-xs text-red-600 hover:text-red-900 px-2 py-1"
          >
            Delete
          </button>
        </div>
      )}

      {task.assigned_to && (
        <p className="text-xs text-gray-500">Assigned to: {task.assigned_to.name}</p>
      )}
    </div>
  );
};

export default KanbanBoard;