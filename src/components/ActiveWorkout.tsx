import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  CheckCircle, 
  Clock, 
  RotateCcw,
  X,
  Plus,
  Minus,
  Target
} from 'lucide-react';
import { WorkoutRoutine, Exercise, Set, WorkoutSession, CompletedExercise } from '../types';
import { saveWorkoutSession, getCurrentUser } from '../utils/storage';

interface ActiveWorkoutProps {
  routine: WorkoutRoutine;
  onComplete: () => void;
  onExit: () => void;
}

const ActiveWorkout: React.FC<ActiveWorkoutProps> = ({ routine, onComplete, onExit }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [exercises, setExercises] = useState<Exercise[]>(routine.exercises);
  const [isResting, setIsResting] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);
  const [workoutStartTime] = useState(Date.now());
  const [notes, setNotes] = useState('');

  const currentExercise = exercises[currentExerciseIndex];
  const currentSet = currentExercise?.sets[currentSetIndex];
  const totalSets = exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = exercises.reduce((sum, ex) => sum + ex.sets.filter(set => set.completed).length, 0);
  const progressPercentage = (completedSets / totalSets) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimeRemaining > 0) {
      interval = setInterval(() => {
        setRestTimeRemaining(time => {
          if (time <= 1) {
            setIsResting(false);
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeRemaining]);

  const completeSet = () => {
    const updatedExercises = [...exercises];
    updatedExercises[currentExerciseIndex].sets[currentSetIndex].completed = true;
    setExercises(updatedExercises);

    // Start rest timer if not the last set of the exercise
    if (currentSetIndex < currentExercise.sets.length - 1) {
      setRestTimeRemaining(currentExercise.restTime);
      setIsResting(true);
      setCurrentSetIndex(currentSetIndex + 1);
    } else if (currentExerciseIndex < exercises.length - 1) {
      // Move to next exercise
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSetIndex(0);
    }
  };

  const updateSetValue = (field: 'reps' | 'weight', value: number) => {
    const updatedExercises = [...exercises];
    const set = updatedExercises[currentExerciseIndex].sets[currentSetIndex];
    if (field === 'reps') {
      set.reps = Math.max(0, value);
    } else if (field === 'weight') {
      set.weight = Math.max(0, value);
    }
    setExercises(updatedExercises);
  };

  const finishWorkout = () => {
    const user = getCurrentUser();
    if (!user) return;

    const workoutDuration = Math.round((Date.now() - workoutStartTime) / 60000); // in minutes
    
    const completedExercises: CompletedExercise[] = exercises.map(exercise => ({
      exerciseId: exercise.id,
      name: exercise.name,
      sets: exercise.sets
        .filter(set => set.completed)
        .map(set => ({
          reps: set.reps,
          weight: set.weight,
          duration: set.duration
        }))
    }));

    const session: WorkoutSession = {
      id: Date.now().toString(),
      routineId: routine.id,
      routineName: routine.name,
      date: new Date().toISOString(),
      duration: workoutDuration,
      exercises: completedExercises,
      notes: notes.trim() || undefined
    };

    saveWorkoutSession(session);
    onComplete();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isWorkoutComplete = exercises.every(ex => ex.sets.every(set => set.completed));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{routine.name}</h1>
            <p className="text-gray-600">Exercise {currentExerciseIndex + 1} of {exercises.length}</p>
          </div>
          <button
            onClick={onExit}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{completedSets} of {totalSets} sets completed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Rest Timer */}
      {isResting && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 text-center">
          <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <h3 className="text-lg font-semibold text-orange-800 mb-2">Rest Time</h3>
          <div className="text-3xl font-bold text-orange-600 mb-2">
            {formatTime(restTimeRemaining)}
          </div>
          <button
            onClick={() => {
              setIsResting(false);
              setRestTimeRemaining(0);
            }}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Skip Rest
          </button>
        </div>
      )}

      {/* Current Exercise */}
      {!isWorkoutComplete ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentExercise.name}</h2>
            <p className="text-gray-600 mb-4">{currentExercise.instructions}</p>
            <div className="bg-blue-50 rounded-lg p-4 inline-block">
              <div className="text-3xl font-bold text-blue-600">
                Set {currentSetIndex + 1} of {currentExercise.sets.length}
              </div>
            </div>
          </div>

          {/* Set Controls */}
          <div className="max-w-md mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reps</label>
                <div className="flex items-center justify-center space-x-3">
                  <button
                    onClick={() => updateSetValue('reps', currentSet.reps - 1)}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center">
                    {currentSet.reps}
                  </span>
                  <button
                    onClick={() => updateSetValue('reps', currentSet.reps + 1)}
                    className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {currentSet.weight !== undefined && (
                <div className="text-center">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Weight (lbs)</label>
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => updateSetValue('weight', (currentSet.weight || 0) - 5)}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-2xl font-bold text-gray-800 min-w-[3rem] text-center">
                      {currentSet.weight || 0}
                    </span>
                    <button
                      onClick={() => updateSetValue('weight', (currentSet.weight || 0) + 5)}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={completeSet}
              disabled={isResting}
              className="w-full bg-green-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Complete Set</span>
            </button>
          </div>
        </div>
      ) : (
        /* Workout Complete */
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <Target className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-green-800 mb-2">Workout Complete!</h2>
          <p className="text-green-700 mb-6">Great job! You've finished all exercises.</p>
          
          <div className="max-w-md mx-auto mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Workout Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it go? Any notes for next time?"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <button
            onClick={finishWorkout}
            className="bg-green-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Finish Workout
          </button>
        </div>
      )}

      {/* Exercise Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Exercise Overview</h3>
        <div className="space-y-3">
          {exercises.map((exercise, exerciseIndex) => (
            <div
              key={exercise.id}
              className={`flex items-center justify-between p-3 rounded-lg ${
                exerciseIndex === currentExerciseIndex
                  ? 'bg-blue-50 border-2 border-blue-200'
                  : exercise.sets.every(set => set.completed)
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                {exercise.sets.every(set => set.completed) ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : exerciseIndex === currentExerciseIndex ? (
                  <Play className="w-5 h-5 text-blue-600" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                )}
                <span className="font-medium text-gray-800">{exercise.name}</span>
              </div>
              <div className="text-sm text-gray-600">
                {exercise.sets.filter(set => set.completed).length} of {exercise.sets.length} sets
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActiveWorkout;