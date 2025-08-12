import React from 'react';
import { Calendar, TrendingUp, Target, Clock, Award, Activity, Zap, Siren as Fire } from 'lucide-react';
import { User, WorkoutSession } from '../types';
import { getWorkoutSessions } from '../utils/storage';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const recentSessions = getWorkoutSessions()
    .slice(-5)
    .reverse();

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const StatCard = ({ 
    icon: Icon, 
    title, 
    value, 
    subtitle, 
    color = 'blue',
    trend 
  }: {
    icon: React.ComponentType<any>;
    title: string;
    value: string | number;
    subtitle: string;
    color?: string;
    trend?: string;
  }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl bg-${color}-50`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
        {trend && (
          <span className={`text-sm font-medium ${
            trend.startsWith('+') ? 'text-green-600' : 'text-gray-500'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      <p className="text-gray-600 text-sm">{subtitle}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="bg-white bg-opacity-20 rounded-full p-3">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
            <p className="text-blue-100 mt-1">Ready to crush your fitness goals today?</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Target}
          title="Workouts Completed"
          value={user.stats.workoutsCompleted}
          subtitle="Total sessions"
          color="blue"
          trend="+12 this month"
        />
        <StatCard
          icon={Clock}
          title="Total Time"
          value={formatTime(user.stats.totalWorkoutTime)}
          subtitle="Training time"
          color="green"
          trend="+2.5h this week"
        />
        <StatCard
          icon={Fire}
          title="Current Streak"
          value={`${user.stats.currentStreak} days`}
          subtitle="Keep it up!"
          color="orange"
          trend="🔥"
        />
        <StatCard
          icon={Award}
          title="Personal Records"
          value={user.stats.personalRecords}
          subtitle="New PRs set"
          color="purple"
          trend="+3 this month"
        />
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-orange-500" />
              Quick Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                <Activity className="w-4 h-4" />
                <span>Start Workout</span>
              </button>
              <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>View Schedule</span>
              </button>
              <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Progress Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-500" />
              Recent Activity
            </h2>
            {recentSessions.length > 0 ? (
              <div className="space-y-3">
                {recentSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <Activity className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">{session.routineName}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(session.date).toLocaleDateString()} • {formatTime(session.duration)}
                        </p>
                      </div>
                    </div>
                    <div className="text-green-600">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No recent workouts</p>
                <p className="text-sm text-gray-400">Start your first workout to see activity here</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Motivation Quote */}
      <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-6 text-white text-center">
        <blockquote className="text-lg font-medium mb-2">
          "The only bad workout is the one that didn't happen."
        </blockquote>
        <cite className="text-orange-100">— Robin's Fitness Motivation</cite>
      </div>
    </div>
  );
};

export default Dashboard;