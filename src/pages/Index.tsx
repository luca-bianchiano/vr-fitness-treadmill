import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import StatsPanel from '@/components/StatsPanel';
import UnityEmbed from '@/components/UnityEmbed';
import RunMode from '@/components/RunMode';
import PlacesView from '@/components/PlacesView';
import FriendsView from '@/components/FriendsView';
import LoginScreen from '@/components/LoginScreen';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Index() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [isRunning, setIsRunning] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleClose = () => {
    if (window.confirm('Are you sure you want to exit VR Fitness?')) {
      window.close();
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const renderMainContent = () => {
    if (isRunning) {
      return <UnityEmbed />;
    }

    switch (activeView) {
      case 'dashboard':
        return <UnityEmbed />;
      case 'stats':
        return (
          <div className="h-full overflow-auto p-6">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Performance Statistics
            </h2>
            <StatsPanel expanded />
          </div>
        );
      case 'run':
        return <RunMode onStartRun={() => setIsRunning(true)} />;
      case 'places':
        return <PlacesView />;
      case 'friends':
        return <FriendsView />;
      case 'settings':
        return (
          <div className="h-full overflow-auto p-6">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Settings
            </h2>
            <div className="space-y-4">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">VR Settings</h3>
                <p className="text-gray-400">Configure your VR experience settings here.</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4">Account Settings</h3>
                <p className="text-gray-400">Manage your account preferences.</p>
              </div>
            </div>
          </div>
        );
      default:
        return <UnityEmbed />;
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="h-16 bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50 flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold">VR</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            VR Fitness Treadmill
          </h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="hover:bg-red-500/20 hover:text-red-400 transition-colors"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar activeView={activeView} onViewChange={setActiveView} isRunning={isRunning} />

        {/* Center Content */}
        <div className="flex-1 overflow-hidden">
          {renderMainContent()}
        </div>

        {/* Right Stats Panel */}
        {!isRunning && activeView !== 'stats' && (
          <div className="w-80 bg-gray-900/50 backdrop-blur-sm border-l border-gray-700/50 overflow-auto">
            <StatsPanel />
          </div>
        )}
      </div>
    </div>
  );
}