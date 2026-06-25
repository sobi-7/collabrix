import { useEffect, useCallback } from 'react';
import io from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

let socket = null;

export const useSocket = () => {
  useEffect(() => {
    if (!socket) {
      socket = io(SOCKET_URL, {
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        console.log('✅ WebSocket connected');
      });

      socket.on('disconnect', () => {
        console.log('❌ WebSocket disconnected');
      });

      socket.on('error', (error) => {
        console.error('❌ WebSocket error:', error);
      });
    }

    return () => {
      // Don't disconnect on unmount - keep connection alive
    };
  }, []);

  const joinProject = useCallback((projectId) => {
    if (socket) {
      socket.emit('join_project', projectId);
      console.log(`📍 Joined project: ${projectId}`);
    }
  }, []);

  const leaveProject = useCallback((projectId) => {
    if (socket) {
      socket.emit('leave_project', projectId);
      console.log(`📍 Left project: ${projectId}`);
    }
  }, []);

  const createTask = useCallback((taskData) => {
    if (socket) {
      socket.emit('task:create', taskData);
    }
  }, []);

  const updateTask = useCallback((taskData) => {
    if (socket) {
      socket.emit('task:update', taskData);
    }
  }, []);

  const deleteTask = useCallback((projectId, taskId) => {
    if (socket) {
      socket.emit('task:delete', { projectId, taskId });
    }
  }, []);

  const onTaskCreated = useCallback((callback) => {
    if (socket) {
      socket.on('task:created', callback);
    }
  }, []);

  const onTaskUpdated = useCallback((callback) => {
    if (socket) {
      socket.on('task:updated', callback);
    }
  }, []);

  const onTaskDeleted = useCallback((callback) => {
    if (socket) {
      socket.on('task:deleted', callback);
    }
  }, []);

  return {
    socket,
    joinProject,
    leaveProject,
    createTask,
    updateTask,
    deleteTask,
    onTaskCreated,
    onTaskUpdated,
    onTaskDeleted,
  };
};

export default useSocket;