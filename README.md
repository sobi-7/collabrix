# COLLABRIX - Frontend

Professional React frontend for **Collabrix** - a real-time collaborative project management platform. Built with React 18, Vite, Tailwind CSS, and Socket.io.

##  Related Repository

**Backend API**: https://github.com/sobi-7/collabrix_BE.git
---

##  Features

###  User Interface
- Modern, responsive design with Tailwind CSS
- Professional gradient backgrounds and glass-morphism effects
- Mobile-friendly layout (desktop, tablet, mobile)
- Dark mode & light mode theme switching with Context API
- Smooth transitions and animations

###  Authentication
- Secure login page with JWT token handling
- Admin-only signup with code verification
- Forgot password with email recovery
- Password reset with secure tokens
- Auto-logout on token expiration
- Protected routes with ProtectedRoute component

###  Team Management
- Create teams (admin only)
- View all teams with member count
- View team members with roles
- Invite members via email
- Remove members from teams
- Delete teams (admin only)
- Team statistics and progress tracking

###  Task Management
- Kanban board with three columns (Todo, In Progress, Done)
- Create tasks with title, description, assignee, due date
- Drag-and-drop task status updates
- Assign tasks to team members
- Update task details
- Delete tasks
- Real-time task synchronization

###  Dashboard & Analytics
- Overview of all teams
- Task statistics (total, completed, in progress, pending)
- Progress percentage visualization
- Pie charts and progress bars (Recharts)
- Team member list with roles
- Role indicators ( Admin,  Member)

###  Real-Time Features
- WebSocket-powered real-time updates via Socket.io
- Instant task changes without page refresh
- Live team member updates
- Automatic reconnection on network loss
- Real-time notification indicators

###  Customization
- Theme switching (Dark/Light mode)
- Professional color scheme
- Customizable gradients and backgrounds
- Consistent component styling

###  Security
- JWT token stored securely in localStorage
- Frontend role-based UI hiding
- Protected routes requiring authentication
- Secure password handling
- CORS-protected API calls
- Request/response interceptors

---

##  Architecture

### Component Structure
```
App.jsx (with ThemeProvider)
├── ProtectedRoute
│   ├── DashboardPage
│   ├── TeamPage
│   │   ├── MembersList
│   │   ├── DeleteTeamModal
│   │   └── InviteForm
│   └── ProjectPage
│       ├── KanbanBoard
│       └── TaskForm
├── LoginPage
├── AdminSignupPage
├── ForgotPasswordPage
└── ResetPasswordPage
```

### Data Flow
```
React Component
    ↓
Event Handler
    ↓
API Service (axios) / Socket.io
    ↓
Express Backend
    ↓
MongoDB Database
    ↓
Response back to Component
    ↓
State Update (Zustand/TanStack Query)
    ↓
UI Re-render
```

---

##  Tech Stack

| Component | Technology |
|-----------|-----------|
| **Library** | React 18.2+ |
| **Build Tool** | Vite 4.0+ |
| **Styling** | Tailwind CSS 3.0+ |
| **State Management** | Zustand 4.0+ |
| **Server State** | TanStack Query 5.0+ |
| **HTTP Client** | Axios 1.0+ |
| **Real-time** | Socket.io Client 4.0+ |
| **Routing** | React Router DOM 6.0+ |
| **Charts** | Recharts |
| **Deployment** | Vercel |

---

##  Quick Start

### Prerequisites
- Node.js v16 or higher
- npm or yarn
- Running backend server (see backend repository)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/team-task-manager-frontend.git
cd team-task-manager-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
cp .env.example .env
```

4. **Configure environment variables**
Edit `.env`:
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

For production:
```
VITE_API_URL=https://your-backend-url.railway.app
VITE_SOCKET_URL=https://your-backend-url.railway.app
```

5. **Start development server**
```bash
npm run dev
```

Application runs on `http://localhost:5173`

---

##  Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Install dependencies
npm install
```

---

##  User Flows

### 1. Admin Signup Flow
```
Admin enters credentials + signup code
    ↓
POST /api/auth/signup
    ↓
Backend verifies code, creates admin account
    ↓
JWT token returned
    ↓
Auto-redirect to Dashboard
```

### 2. Member Invitation Flow
```
Admin clicks "Invite Member"
    ↓
Enters member email & password
    ↓
POST /api/teams/:id/members/invite
    ↓
Backend sends invitation email
    ↓
Member receives email with credentials & link
    ↓
Member clicks link → /login?token=abc123
    ↓
Member logs in with credentials
    ↓
POST /api/auth/login with invitationToken
    ↓
Account created, added to team automatically
```

### 3. Task Creation Flow
```
Member opens project
    ↓
Clicks "Create Task"
    ↓
Fills form (title, description, assignee, due date)
    ↓
POST /api/tasks
    ↓
Backend saves to database
    ↓
Socket.io broadcasts to all team members
    ↓
All browsers receive real-time update
    ↓
Task appears in Kanban board instantly
```

### 4. Task Status Update
```
Member drags task to "In Progress" column
    ↓
PATCH /api/tasks/:id (status: "in_progress")
    ↓
Backend updates database
    ↓
Socket.io broadcasts update
    ↓
All team members see update in real-time
```

---

##  Project Structure

```
frontend/
├── src/
│   ├── hooks/
│   │   ├── useTheme.js             # Custom theme hook
│   │   ├── useSocket.js            # WebSocket connection hook
│   │   └── useUserRole.js          # User role checking hook
│   ├── pages/
│   │   ├── LoginPage.jsx           # Login form
│   │   ├── AdminSignupPage.jsx     # Admin signup
│   │   ├── ForgotPasswordPage.jsx  # Forgot password
│   │   ├── ResetPasswordPage.jsx   # Password reset
│   │   ├── DashboardPage.jsx       # Main dashboard
│   │   ├── TeamPage.jsx            # Team details
│   │   └── ProjectPage.jsx         # Project & tasks
│   ├── components/
│   │   ├── ProtectedRoute.jsx      # Route protection
│   │   ├── KanbanBoard.jsx         # Task Kanban board
│   │   ├── MembersList.jsx         # Team members list
│   │   ├── TeamDashboard.jsx       # Dashboard stats
│   │   ├── DeleteTeamModal.jsx     # Delete confirmation
│   │   └── [Other components]
│   ├── services/
│   │   └── api.js                  # Axios API instance
│   ├── styles/
│   │   └── theme.css               # CSS variables for themes
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles
├── public/
│   └── favicon.ico
├── .env                            # Environment variables
├── .env.example                    # Environment template
├── .gitignore                      # Git ignore rules
├── index.html                      # HTML entry point
├── package.json                    # Dependencies
├── package-lock.json               # Locked dependencies
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind configuration
├── README.md                       # This file
└── LICENSE
```





**Features:**
- Persists theme preference in localStorage
- CSS variables for dynamic theming
- Smooth transitions between themes
- Affects entire application including charts

---

##  Socket.io Integration

Real-time task updates via WebSocket:

```javascript
// Listen for real-time updates
socket.on('task:created', (taskData) => {
  // Update local state
  // Re-render component
})

socket.on('task:updated', (taskData) => {
  // Update task in state
})

socket.on('task:deleted', (taskId) => {
  // Remove task from state
})
```

---

##  Deployment

### Deploying to Vercel

1. **Push to GitHub**
```bash
git add .
git commit -m "Your message"
git push origin main
```

2. **Connect to Vercel**
- Go to https://vercel.com
- Sign up with GitHub
- Click "Add New..."
- Select "Project"
- Import your frontend repository
- Vercel auto-detects Vite

3. **Set Environment Variables**
- Go to Project Settings → Environment Variables
- Add `VITE_API_URL` = Your backend URL (Railway)
- Add `VITE_SOCKET_URL` = Your backend URL (Railway)

4. **Auto-Deploy**
- Vercel automatically deploys on git push
- View deployments in Vercel dashboard
- Access at `https://your-project-name.vercel.app`

### Production Build
```bash
npm run build
# Creates optimized build in dist/ folder
```

---

##  Security Features

### Authentication
- JWT tokens securely stored in localStorage
- Automatic token refresh on expiration
- Secure logout clearing all local data

### Authorization
- ProtectedRoute component prevents unauthorized access
- Frontend role-based UI hiding
- Backend validates all permissions
- Admin operations restricted to admin users only

### API Security
- Axios interceptors add JWT token to all requests
- Error handling for 401 unauthorized responses
- CORS protection via backend configuration
- No sensitive data in localStorage (only JWT token)

---

##  Performance Optimization

- **Code Splitting**: React Router lazy loading
- **State Management**: TanStack Query caching
- **Re-render Optimization**: React.memo, useMemo, useCallback
- **Bundle Size**: Tree-shaking with Vite
- **Image Optimization**: Responsive images
- **CSS Optimization**: Tailwind PurgeCSS

**Performance Metrics:**
- First Contentful Paint (FCP): <1s
- Time to Interactive (TTI): <2s
- Largest Contentful Paint (LCP): <2.5s

---

## Responsive Design

The application is fully responsive:
- **Desktop** (1920px+): Full layout with sidebars
- **Tablet** (768px - 1920px): Optimized column layout
- **Mobile** (< 768px): Single column, touch-friendly buttons

---

##  Testing

### Manual Testing Checklist
- [ ] Admin signup with valid code
- [ ] Login with valid credentials
- [ ] Forgot password flow
- [ ] Reset password with email link
- [ ] Create team
- [ ] Invite member to team
- [ ] Accept invitation from email
- [ ] Create project
- [ ] Create task
- [ ] Drag task between columns (Kanban)
- [ ] Real-time update (open in 2 browser tabs)
- [ ] Delete task
- [ ] Delete team
- [ ] Theme toggle (dark/light mode)
- [ ] Logout

---

##  Environment Variables Template

Create `.env` file in root directory:

```env
# Backend API Configuration
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

For production on Vercel:
```env
VITE_API_URL=https://your-backend-railway-url.railway.app
VITE_SOCKET_URL=https://your-backend-railway-url.railway.app
```

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "Add your feature"`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

---



---

##  Author

**Your Name**
-  GitHub: https://github.com/sobi-7
-  Email: sobikabalaji457@gmail.com

---

##  Acknowledgments

- React.js documentation
- Tailwind CSS documentation
- Socket.io client library
- Recharts for data visualization
- Vercel deployment platform
- React Router DOM for navigation

---

##  Support

For issues, questions, or suggestions:
1. Check existing GitHub issues
2. Create a new GitHub issue with detailed description
3. Contact: your.email@example.com

---

## 🔗 Useful Links

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Socket.io Client Docs](https://socket.io/docs/v4/client-api/)
- [TanStack Query Docs](https://tanstack.com/query/latest)
- [Recharts Docs](https://recharts.org/)
- [Vercel Docs](https://vercel.com/docs)

---

##  Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build

# Version Control
git status              # Check changes
git add .              # Stage all files
git commit -m "msg"    # Create commit
git push               # Push to GitHub

# Dependency Management
npm install            # Install dependencies
npm update             # Update packages
npm list               # List installed packages
```

---



