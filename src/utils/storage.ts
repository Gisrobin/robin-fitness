import { User, WorkoutRoutine, WorkoutSession } from '../types';

const STORAGE_KEYS = {
  currentUser: 'robins_fitness_current_user',
  users: 'robins_fitness_users',
  routines: 'robins_fitness_routines',
  sessions: 'robins_fitness_sessions',
};

// User Management
export const saveUser = (user: User): void => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === user.id);
  
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
};

export const getUsers = (): User[] => {
  const users = localStorage.getItem(STORAGE_KEYS.users);
  return users ? JSON.parse(users) : [];
};

export const getUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find(user => user.email === email);
};

export const setCurrentUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(STORAGE_KEYS.currentUser);
  return user ? JSON.parse(user) : null;
};

export const clearCurrentUser = (): void => {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
};

// Workout Routines
export const saveRoutine = (routine: WorkoutRoutine): void => {
  const routines = getRoutines();
  const existingIndex = routines.findIndex(r => r.id === routine.id);
  
  if (existingIndex >= 0) {
    routines[existingIndex] = routine;
  } else {
    routines.push(routine);
  }
  
  localStorage.setItem(STORAGE_KEYS.routines, JSON.stringify(routines));
};

export const getRoutines = (): WorkoutRoutine[] => {
  const routines = localStorage.getItem(STORAGE_KEYS.routines);
  return routines ? JSON.parse(routines) : [];
};

export const getRoutineById = (id: string): WorkoutRoutine | undefined => {
  const routines = getRoutines();
  return routines.find(routine => routine.id === id);
};

// Workout Sessions
export const saveWorkoutSession = (session: WorkoutSession): void => {
  const sessions = getWorkoutSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(sessions));
};

export const getWorkoutSessions = (): WorkoutSession[] => {
  const sessions = localStorage.getItem(STORAGE_KEYS.sessions);
  return sessions ? JSON.parse(sessions) : [];
};