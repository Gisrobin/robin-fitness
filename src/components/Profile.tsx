import React, { useState } from 'react';
import { User, Mail, Calendar, Edit, Save, Trophy, Target, Clock, Siren as Fire } from 'lucide-react';
import { User as UserType } from '../types';
import { saveUser, setCurrentUser } from '../utils/storage';

interface ProfileProps {
  user: UserType;
  onUserUpdate: (user: UserType) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUserUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
  });

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
    };
    
    saveUser(updatedUser);
    setCurrentUser(updatedUser);
    onUserUpdate(updatedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
    });
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const achievements = [
    {
      title: 'First Workout',
      description: 'Completed your first workout session',
      icon: Target,
      color: 'text-green-600 bg-green-50',
      earned: user.stats.workoutsCompleted > 0,
    },
    {
      title: 'Consistency King',
      description: 'Maintained a 7-day workout streak',
      icon: Fire,
      color: 'text-orange-600 bg-orange-50',
      earned: user.stats.currentStreak >= 7,
    },
    {
      title: 'Century Club',
      description: 'Completed 100 total workouts',
      icon: Trophy,
      color: 'text-purple-600 bg-purple-50',
      earned: user.stats.workoutsCompleted >= 100,
    },
    {
      title: 'Time Master',
      description: 'Accumulated 50+ hours of training',
      icon: Clock,
      color: 'text-blue-600 bg-blue-50',
      earned: user.stats.totalWorkoutTime >= 3000,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="text-2xl font-bold text-gray-800 bg-transparent border-b-2 border-blue-600 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-600"
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{user.name}</h1>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      {user.email}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      Joined {formatDate(user.joinDate)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex space-x-3">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="bg-blue-50 p-3 rounded-xl w-fit mx-auto mb-4">
            <Target className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{user.stats.workoutsCompleted}</h3>
          <p className="text-gray-600">Workouts Completed</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="bg-green-50 p-3 rounded-xl w-fit mx-auto mb-4">
            <Clock className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{formatTime(user.stats.totalWorkoutTime)}</h3>
          <p className="text-gray-600">Total Training Time</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="bg-orange-50 p-3 rounded-xl w-fit mx-auto mb-4">
            <Fire className="w-8 h-8 text-orange-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{user.stats.currentStreak}</h3>
          <p className="text-gray-600">Day Streak</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="bg-purple-50 p-3 rounded-xl w-fit mx-auto mb-4">
            <Trophy className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{user.stats.personalRecords}</h3>
          <p className="text-gray-600">Personal Records</p>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.earned
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-xl ${achievement.color}`}>
                  <achievement.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${
                    achievement.earned ? 'text-gray-800' : 'text-gray-500'
                  }`}>
                    {achievement.title}
                  </h3>
                  <p className={`text-sm ${
                    achievement.earned ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {achievement.description}
                  </p>
                </div>
                {achievement.earned && (
                  <div className="text-green-600">
                    <Trophy className="w-5 h-5" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fitness Goals */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Fitness Goals</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-semibold text-gray-800">Weekly Workout Goal</h3>
              <p className="text-sm text-gray-600">Complete 4 workouts per week</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">3/4</div>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-semibold text-gray-800">Monthly Training Time</h3>
              <p className="text-sm text-gray-600">Target: 20 hours this month</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">16.5h</div>
              <div className="w-20 bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;