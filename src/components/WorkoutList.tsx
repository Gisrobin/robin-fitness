import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Target, 
  Play, 
  Plus,
  Search,
  Filter,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { WorkoutRoutine } from '../types';
import { getRoutines, saveRoutine } from '../utils/storage';
import { sampleRoutines } from '../utils/sampleData';

interface WorkoutListProps {
  onStartWorkout: (routine: WorkoutRoutine) => void;
}

const WorkoutList: React.FC<WorkoutListProps> = ({ onStartWorkout }) => {
  const [routines, setRoutines] = useState<WorkoutRoutine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    let storedRoutines = getRoutines();
    
    // Initialize with sample data if no routines exist
    if (storedRoutines.length === 0) {
      sampleRoutines.forEach(routine => saveRoutine(routine));
      storedRoutines = sampleRoutines;
    }
    
    setRoutines(storedRoutines);
  }, []);

  const categories = ['All', ...Array.from(new Set(routines.map(r => r.category)))];

  const filteredAndSortedRoutines = routines
    .filter(routine => {
      const matchesSearch = routine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          routine.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'All' || routine.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'duration':
          return a.duration - b.duration;
        case 'difficulty':
          const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        default:
          return 0;
      }
    });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-50';
      case 'Intermediate': return 'text-orange-600 bg-orange-50';
      case 'Advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const WorkoutCard = ({ routine }: { routine: WorkoutRoutine }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{routine.name}</h3>
          <p className="text-gray-600 text-sm mb-3">{routine.description}</p>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">{routine.duration} min</span>
            </div>
            <div className="flex items-center text-gray-500">
              <Target className="w-4 h-4 mr-1" />
              <span className="text-sm">{routine.exercises.length} exercises</span>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(routine.difficulty)}`}>
              {routine.difficulty}
            </span>
          </div>

          {routine.lastPerformed && (
            <div className="flex items-center text-gray-400 text-sm mb-4">
              <Calendar className="w-4 h-4 mr-1" />
              Last performed: {new Date(routine.lastPerformed).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={() => onStartWorkout(routine)}
          className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <Play className="w-4 h-4" />
          <span>Start Workout</span>
        </button>
        <button className="px-4 py-3 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <TrendingUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Your Workouts</h1>
          <p className="text-gray-600 mt-1">Choose a routine and start training</p>
        </div>
        <button className="bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Create Routine</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search workouts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="duration">Sort by Duration</option>
              <option value="difficulty">Sort by Difficulty</option>
            </select>
          </div>
        </div>
      </div>

      {/* Workout Grid */}
      {filteredAndSortedRoutines.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAndSortedRoutines.map(routine => (
            <WorkoutCard key={routine.id} routine={routine} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No workouts found</h3>
          <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
          <button className="bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Create Your First Routine
          </button>
        </div>
      )}
    </div>
  );
};

export default WorkoutList;