export interface User {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  profileImage?: string;
  stats: UserStats;
}

export interface UserStats {
  workoutsCompleted: number;
  totalWorkoutTime: number; // in minutes
  currentStreak: number;
  personalRecords: number;
}

export interface WorkoutRoutine {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  duration: number; // estimated duration in minutes
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  lastPerformed?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  instructions: string;
  sets: Set[];
  restTime: number; // seconds between sets
  image?: string;
}

export interface Set {
  reps: number;
  weight?: number;
  duration?: number; // for time-based exercises
  completed: boolean;
}

export interface WorkoutSession {
  id: string;
  routineId: string;
  routineName: string;
  date: string;
  duration: number;
  exercises: CompletedExercise[];
  notes?: string;
}

export interface CompletedExercise {
  exerciseId: string;
  name: string;
  sets: CompletedSet[];
}

export interface CompletedSet {
  reps: number;
  weight?: number;
  duration?: number;
}