import React, { createContext, useContext, useReducer } from 'react';

// ایجاد و export کردن AppContext
export const AppContext = createContext();

const initialState = {
  user: null,
  teams: [],
  projects: [],
  tasks: [],
  sprints: [],
  codeRepositories: [],
  deployments: [],
  currentPage: 'home',
  notifications: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'SET_TEAMS':
      return { ...state, teams: action.payload };
    
    case 'ADD_TEAM_MEMBER':
      return {
        ...state,
        teams: state.teams.map(team =>
          team.id === action.payload.teamId
            ? { ...team, members: [...team.members, action.payload.member] }
            : team
        )
      };

    case 'CREATE_TEAM':
      return { ...state, teams: [...state.teams, action.payload] };

    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    
    case 'UPDATE_PROJECT_STATUS':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.projectId
            ? { ...project, status: action.payload.status, currentPhase: action.payload.phase }
            : project
        )
      };

    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    
    case 'ASSIGN_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? { ...task, assignedTo: action.payload.userId, status: 'assigned' }
            : task
        )
      };

    case 'UPDATE_TASK_STATUS':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? { ...task, status: action.payload.status }
            : task
        )
      };

    case 'SET_SPRINTS':
      return { ...state, sprints: action.payload };
    
    case 'CREATE_SPRINT':
      return { ...state, sprints: [...state.sprints, action.payload] };

    case 'SET_REPOSITORIES':
      return { ...state, codeRepositories: action.payload };
    
    case 'ADD_REPOSITORY':
      return { ...state, codeRepositories: [...state.codeRepositories, action.payload] };

    case 'SET_DEPLOYMENTS':
      return { ...state, deployments: action.payload };
    
    case 'ADD_DEPLOYMENT':
      return { ...state, deployments: [action.payload, ...state.deployments] };

    case 'ADD_NOTIFICATION':
      return { 
        ...state, 
        notifications: [action.payload, ...state.notifications].slice(0, 5)
      };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      };
    
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    
    default:
      return state;
  }
}

// AppProvider اصلی
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = {
    state,
    dispatch
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Hook استفاده از context
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}