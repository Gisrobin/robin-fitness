import React, { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import WorkoutList from './components/WorkoutList';
import ActiveWorkout from './components/ActiveWorkout';
import Profile from './components/Profile';
import Progress from './components/Progress';
import Schedule from './components/Schedule';
import Navigation from './components/Navigation';
import { User, WorkoutRoutine } from './types';
import { getCurrentUser } from './utils/storage';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeWorkout, setActiveWorkout] = useState<WorkoutRoutine | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
    setActiveWorkout(null);
  };

  const handleUserUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
  };

  const startWorkout = (routine: WorkoutRoutine) => {
    setActiveWorkout(routine);
  };

  const completeWorkout = () => {
    setActiveWorkout(null);
    setActiveTab('dashboard');
  };

  const exitWorkout = () => {
    setActiveWorkout(null);
  };

  const renderContent = () => {
    if (activeWorkout) {
      return (
        <ActiveWorkout
          routine={activeWorkout}
          onComplete={completeWorkout}
          onExit={exitWorkout}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={currentUser!} />;
      case 'workouts':
        return <WorkoutList onStartWorkout={startWorkout} />;
      case 'calendar':
        return <Schedule />;
      case 'progress':
        return <Progress user={currentUser!} />;
      case 'profile':
        return <Profile user={currentUser!} onUserUpdate={handleUserUpdate} />;
      default:
        return <Dashboard user={currentUser!} />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Robin's Fitness...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AuthForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={handleLogout}
        user={currentUser}
      />
      
      {/* Main Content */}
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;