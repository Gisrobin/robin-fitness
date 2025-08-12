import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Clock,
  BarChart3,
  Activity,
  Award
} from 'lucide-react';
import { WorkoutSession, User } from '../types';
import { getWorkoutSessions } from '../utils/storage';

interface ProgressProps {
  user: User;
}

const Progress: React.FC<ProgressProps> = ({ user }) => {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState('7');

  useEffect(() => {
    const workoutSessions = getWorkoutSessions();
    setSessions(workoutSessions);
  }, []);

  const filterSessionsByPeriod = (days: number) => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return sessions.filter(session => new Date(session.date) >= cutoffDate);
  };

  const periodSessions = filterSessionsByPeriod(parseInt(selectedPeriod));
  
  const totalWorkouts = periodSessions.length;
  const totalTime = periodSessions.reduce((sum, session) => sum + session.duration, 0);
  const averageTime = totalWorkouts > 0 ? Math.round(totalTime / totalWorkouts) : 0;
  
  const workoutsByDay = periodSessions.reduce((acc, session) => {
    const day = new Date(session.date).toLocaleDateString();
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostActiveDay = Object.entries(workoutsByDay)
    .sort(([, a], [, b]) => b - a)[0];

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getWeeklyData = () => {
    const today = new Date();
    const weekData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toDateString();
      
      const dayWorkouts = sessions.filter(session => 
        new Date(session.date).toDateString() === dateStr
      ).length;
      
      weekData.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        workouts: dayWorkouts,
        date: dateStr
      });
    }
    
    return weekData;
  };

  const weeklyData = getWeeklyData();
  const maxWorkouts = Math.max(...weeklyData.map(d => d.workouts), 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Progress Tracking</h1>
          <p className="text-gray-600 mt-1">Monitor your fitness journey and achievements</p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 3 months</option>
          <option value="365">Last year</option>
        </select>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-50 p-3 rounded-xl">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{totalWorkouts}</h3>
          <p className="text-gray-600 text-sm">Workouts Completed</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-50 p-3 rounded-xl">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{formatTime(totalTime)}</h3>
          <p className="text-gray-600 text-sm">Total Training Time</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-orange-50 p-3 rounded-xl">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500">Avg</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{formatTime(averageTime)}</h3>
          <p className="text-gray-600 text-sm">Average Workout</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-50 p-3 rounded-xl">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-orange-500">🔥</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800">{user.stats.currentStreak}</h3>
          <p className="text-gray-600 text-sm">Day Streak</p>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
          Weekly Activity
        </h2>
        <div className="space-y-4">
          <div className="flex items-end justify-between space-x-2 h-40">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div className="w-full flex flex-col justify-end h-32">
                  <div
                    className="w-full bg-blue-600 rounded-t-md transition-all duration-300 hover:bg-blue-700"
                    style={{
                      height: `${(day.workouts / maxWorkouts) * 100}%`,
                      minHeight: day.workouts > 0 ? '8px' : '2px'
                    }}
                  ></div>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-semibold text-gray-800">{day.workouts}</div>
                  <div className="text-xs text-gray-600">{day.day}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Workouts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-green-500" />
            Recent Workouts
          </h2>
          {periodSessions.length > 0 ? (
            <div className="space-y-3">
              {periodSessions.slice(-5).reverse().map((session) => (
                <div key={session.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-800">{session.routineName}</h3>
                    <p className="text-sm text-gray-600">
                      {new Date(session.date).toLocaleDateString()} • {formatTime(session.duration)}
                    </p>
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
              <p className="text-gray-500">No workouts in this period</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-500" />
            Insights
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-1">Most Active Day</h3>
              <p className="text-sm text-blue-700">
                {mostActiveDay ? 
                  `${mostActiveDay[0]} with ${mostActiveDay[1]} workout${mostActiveDay[1] > 1 ? 's' : ''}` : 
                  'No data available'
                }
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-800 mb-1">Consistency Rate</h3>
              <p className="text-sm text-green-700">
                {selectedPeriod === '7' ? 
                  `${Math.round((totalWorkouts / 7) * 100)}% of days this week` :
                  `${Math.round((totalWorkouts / parseInt(selectedPeriod)) * 100)}% daily average`
                }
              </p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg">
              <h3 className="font-medium text-orange-800 mb-1">Training Volume</h3>
              <p className="text-sm text-orange-700">
                Average {formatTime(averageTime)} per workout
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-medium text-purple-800 mb-1">Goal Progress</h3>
              <p className="text-sm text-purple-700">
                {totalWorkouts >= 4 ? 'Exceeding weekly goal! 🎉' : 'Keep pushing towards your goal!'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;