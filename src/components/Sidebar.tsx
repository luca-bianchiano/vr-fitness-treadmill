import { Home, BarChart3, Users, MapPin, UserPlus, Settings, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isRunning: boolean;
}

export default function Sidebar({ activeView, onViewChange, isRunning }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'run', label: 'Run Mode', icon: Play },
    { id: 'places', label: 'Places', icon: MapPin },
    { id: 'friends', label: 'Friends', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  if (isRunning) {
    return null;
  }

  return (
    <div className="w-64 bg-gray-900/80 backdrop-blur-md border-r border-gray-700/50 flex flex-col">
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start gap-3 h-12 transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/50'
                  : 'hover:bg-gray-800/50 text-gray-300 hover:text-white'
              }`}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-700/50">
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-4">
          <p className="text-xs text-gray-400 mb-2">Quick Tip</p>
          <p className="text-sm text-gray-300">
            Invite friends to run together for bonus achievements!
          </p>
        </div>
      </div>
    </div>
  );
}