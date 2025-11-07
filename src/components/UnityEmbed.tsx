import { Card } from '@/components/ui/card';
import { Play, Maximize2, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UnityEmbed() {
  return (
    <div className="h-full w-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-6">
      <Card className="w-full h-full bg-black/50 backdrop-blur-sm border-cyan-500/30 flex flex-col overflow-hidden">
        {/* Unity VR Embed Area */}
        <div className="flex-1 relative bg-gradient-to-br from-gray-900 via-blue-900/20 to-cyan-900/20 flex items-center justify-center">
          {/* Simulated VR Environment */}
          <div className="text-center space-y-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
              <Play className="h-16 w-16" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">VR Environment Ready</h3>
              <p className="text-gray-400">Unity VR app will be embedded here</p>
            </div>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>VR Connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Treadmill Active</span>
              </div>
            </div>
          </div>

          {/* Overlay Controls */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="bg-gray-900/80 backdrop-blur-sm hover:bg-gray-800"
            >
              <Volume2 className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-gray-900/80 backdrop-blur-sm hover:bg-gray-800"
            >
              <Maximize2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Media Player Controls */}
        <div className="h-20 bg-gray-900/80 backdrop-blur-md border-t border-gray-700/50 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
            >
              <Play className="h-5 w-5 mr-2" />
              Start VR Experience
            </Button>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <div>
              <span className="text-gray-400">Speed:</span>
              <span className="ml-2 font-semibold text-cyan-400">0.0 km/h</span>
            </div>
            <div>
              <span className="text-gray-400">Distance:</span>
              <span className="ml-2 font-semibold text-blue-400">0.0 km</span>
            </div>
            <div>
              <span className="text-gray-400">Time:</span>
              <span className="ml-2 font-semibold text-green-400">00:00</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}