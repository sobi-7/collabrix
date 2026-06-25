import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

 let isLoggingOut = false;
// Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add token to requests
api.interceptors.request.use(
  (config) => {
     if (isLoggingOut) {
      return Promise.reject(new axios.Cancel('Logging out'));
    }
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const setLoggingOut = () => {
  isLoggingOut = true;
};

// export const authAPI = {
//   signup: (email, password, name) => api.post('/api/auth/signup', { email, password, name }),
//   login: (email, password) => api.post('/api/auth/login', { email, password }),
//   getMe: () => api.get('/api/auth/me'),
// };
// Auth API
export const authAPI = {
  signup: (email, password, name, adminSignupCode) => {
    console.log('📝 Signup request:', { email, name });
    return api.post('/api/auth/signup', { 
      email, 
      password, 
      name,
      adminSignupCode  // MUST include this
    });
  },
  
   login: (email, password, invitationToken) => {
    console.log('🔑 Login request:', { email, hasToken: !!invitationToken });
    return api.post('/api/auth/login', { 
      email, 
      password,
      invitationToken  // ← PASS TOKEN
    });
  },
  
  getMe: () => {
    return api.get('/api/auth/me');
  },
};

export const teamAPI = {
  createTeam: (name) => api.post('/api/teams', { name }),
  getTeams: () => api.get('/api/teams'),
  getTeam: (id) => api.get(`/api/teams/${id}`),
  
  // NEW: Invite with email
  inviteMember: (teamId, email) => 
    api.post(`/api/teams/${teamId}/members/invite`, { email ,password}),
  
  removeMember: (teamId, memberId) =>
    api.delete(`/api/teams/${teamId}/members/${memberId}`),
  deleteTeam: (teamId) =>
    api.delete(`/api/teams/${teamId}`),
};

// NEW: Invitation API
export const invitationAPI = {
  acceptInvitation: (token, userId) =>
    api.post(`/api/teams/invitations/accept/${token}`, { user_id: userId }),
};

export const projectAPI = {
  createProject: (teamId, name, description) => 
    api.post('/api/projects', { team_id: teamId, name, description }),
  getProjectsByTeam: (teamId) => 
    api.get(`/api/projects/team/${teamId}`),
  getProject: (id) => api.get(`/api/projects/${id}`),
  updateProject: (id, name, description) => 
    api.patch(`/api/projects/${id}`, { name, description }),
  deleteProject: (id) => api.delete(`/api/projects/${id}`),
};

export const taskAPI = {
  createTask: (projectId, title, description, assignedTo, dueDate) =>
    api.post('/api/tasks', {
      project_id: projectId,
      title,
      description,
      assigned_to: assignedTo,
      due_date: dueDate,
    }),

  getTasksByProject: (projectId) =>
    api.get(`/api/tasks/project/${projectId}`),

  getTask: (id) =>
    api.get(`/api/tasks/${id}`),

  updateTask: (id, updates) =>
    api.patch(`/api/tasks/${id}`, updates),

  deleteTask: (id) =>
    api.delete(`/api/tasks/${id}`),
};
export default api;