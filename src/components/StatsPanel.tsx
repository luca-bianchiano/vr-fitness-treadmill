import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, Target, Flame, Clock } from 'lucide-react';

interface StatsPanelProps {
  expanded?: boolean;
}

export default function StatsPanel({ expanded = false }: StatsPanelProps) {
  const stats = {
    dailyGoal: { current: 3.2, target: 5, unit: 'km' },
    weeklyGoal: { current: 18, target: 25, unit: 'km' },
    calories: 450,
    time: 45,
    achievements: 12,
  };

  const recentSessions = [
    { date: 'Today', distance: 3.2, time: 45, calories: 450 },
    { date: 'Yesterday', distance: 5.1, time: 62, calories: 580 },
    { date: '2 days ago', distance: 4.8, time: 58, calories: 540 },
  ];

  return (
    <div className={`${expanded ? 'space-y-6' : 'p-6 space-y-6'}`}>
      {/* Goals Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Target className="h-5 w-5 text-cyan-400" />
          Goals
        </h3>
        <div className="space-y-4">
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Daily Goal</span>
              <span className="text-sm font-semibold text-cyan-400">
                {stats.dailyGoal.current}/{stats.dailyGoal.target} {stats.dailyGoal.unit}
              </span>
            </div>
            <Progress value={(stats.dailyGoal.current / stats.dailyGoal.target) * 100} className="h-2" />
          </Card>
          
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Weekly Goal</span>
              <span className="text-sm font-semibold text-blue-400">
                {stats.weeklyGoal.current}/{stats.weeklyGoal.target} {stats.weeklyGoal.unit}
              </span>
            </div>
            <Progress value={(stats.weeklyGoal.current / stats.weeklyGoal.target) * 100} className="h-2" />
          </Card>
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-yellow-400" />
          Achievements
        </h3>
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/30 p-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-400 mb-1">{stats.achievements}</div>
            <div className="text-sm text-gray-400">Total Unlocked</div>
          </div>
        </Card>
      </div>

      {/* Current Session */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Flame className="h-5 w-5 text-orange-400" />
          Current Session
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-4">
            <div className="text-2xl font-bold text-orange-400 mb-1">{stats.calories}</div>
            <div className="text-xs text-gray-400">Calories</div>
          </Card>
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-4">
            <div className="text-2xl font-bold text-cyan-400 mb-1">{stats.time}</div>
            <div className="text-xs text-gray-400">Minutes</div>
          </Card>
        </div>
      </div>

      {/* Recent Sessions */}
      {expanded && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-400" />
            Recent Sessions
          </h3>
          <div className="space-y-3">
            {recentSessions.map((session, index) => (
              <Card key={index} className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">{session.date}</span>
                  <span className="text-xs text-gray-400">{session.time} min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{session.distance} km</span>
                  <span className="text-orange-400">{session.calories} cal</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}