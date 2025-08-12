import { WorkoutRoutine, User } from '../types';

export const sampleRoutines: WorkoutRoutine[] = [
  {
    id: '1',
    name: 'Full Body Strength',
    description: 'Complete full-body workout focusing on compound movements',
    duration: 60,
    difficulty: 'Intermediate',
    category: 'Strength Training',
    exercises: [
      {
        id: '1',
        name: 'Squats',
        category: 'Legs',
        instructions: 'Stand with feet shoulder-width apart. Lower down as if sitting in a chair, keeping your chest up and knees tracking over toes.',
        sets: [
          { reps: 12, weight: 135, completed: false },
          { reps: 10, weight: 155, completed: false },
          { reps: 8, weight: 175, completed: false }
        ],
        restTime: 90
      },
      {
        id: '2',
        name: 'Bench Press',
        category: 'Chest',
        instructions: 'Lie on bench, grip bar slightly wider than shoulders. Lower to chest, then press up.',
        sets: [
          { reps: 12, weight: 135, completed: false },
          { reps: 10, weight: 155, completed: false },
          { reps: 8, weight: 175, completed: false }
        ],
        restTime: 120
      },
      {
        id: '3',
        name: 'Deadlifts',
        category: 'Back',
        instructions: 'Stand with feet hip-width apart, bar over mid-foot. Hinge at hips and knees to grab bar, then stand up tall.',
        sets: [
          { reps: 8, weight: 185, completed: false },
          { reps: 6, weight: 205, completed: false },
          { reps: 4, weight: 225, completed: false }
        ],
        restTime: 150
      }
    ]
  },
  {
    id: '2',
    name: 'HIIT Cardio Blast',
    description: 'High-intensity interval training for maximum calorie burn',
    duration: 30,
    difficulty: 'Advanced',
    category: 'Cardio',
    exercises: [
      {
        id: '4',
        name: 'Burpees',
        category: 'Full Body',
        instructions: 'Drop into squat, jump back to plank, do push-up, jump feet forward, then jump up.',
        sets: [
          { reps: 15, duration: 45, completed: false },
          { reps: 15, duration: 45, completed: false },
          { reps: 15, duration: 45, completed: false }
        ],
        restTime: 15
      },
      {
        id: '5',
        name: 'Mountain Climbers',
        category: 'Core',
        instructions: 'Start in plank position, alternate bringing knees to chest rapidly.',
        sets: [
          { reps: 30, duration: 45, completed: false },
          { reps: 30, duration: 45, completed: false },
          { reps: 30, duration: 45, completed: false }
        ],
        restTime: 15
      }
    ]
  },
  {
    id: '3',
    name: 'Upper Body Focus',
    description: 'Target chest, back, shoulders, and arms',
    duration: 45,
    difficulty: 'Beginner',
    category: 'Strength Training',
    exercises: [
      {
        id: '6',
        name: 'Push-ups',
        category: 'Chest',
        instructions: 'Start in plank, lower chest to ground, push back up. Modify on knees if needed.',
        sets: [
          { reps: 15, completed: false },
          { reps: 12, completed: false },
          { reps: 10, completed: false }
        ],
        restTime: 60
      },
      {
        id: '7',
        name: 'Dumbbell Rows',
        category: 'Back',
        instructions: 'Bend over with dumbbell in one hand, pull elbow back squeezing shoulder blade.',
        sets: [
          { reps: 12, weight: 25, completed: false },
          { reps: 12, weight: 25, completed: false },
          { reps: 12, weight: 25, completed: false }
        ],
        restTime: 60
      }
    ]
  }
];

export const createSampleUser = (name: string, email: string): User => ({
  id: Date.now().toString(),
  name,
  email,
  joinDate: new Date().toISOString(),
  stats: {
    workoutsCompleted: Math.floor(Math.random() * 50) + 10,
    totalWorkoutTime: Math.floor(Math.random() * 2000) + 500,
    currentStreak: Math.floor(Math.random() * 20) + 1,
    personalRecords: Math.floor(Math.random() * 15) + 5
  }
});