import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, User, Mail, Play } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface RunModeProps {
  onStartRun: () => void;
}

export default function RunMode({ onStartRun }: RunModeProps) {
  const [mode, setMode] = useState<'alone' | 'together'>('alone');
  const [email, setEmail] = useState('');
  const [invitedFriends, setInvitedFriends] = useState<string[]>([]);
  const [selectedPlace, setSelectedPlace] = useState('');

  const places = [
    { id: '1', name: 'Central Park Trail', distance: '5 km', difficulty: 'Easy' },
    { id: '2', name: 'Mountain Peak Challenge', distance: '10 km', difficulty: 'Hard' },
    { id: '3', name: 'Beach Boardwalk', distance: '3 km', difficulty: 'Easy' },
    { id: '4', name: 'Forest Adventure', distance: '7 km', difficulty: 'Medium' },
  ];

  const handleInvite = () => {
    if (email && !invitedFriends.includes(email)) {
      setInvitedFriends([...invitedFriends, email]);
      setEmail('');
    }
  };

  const handleStart = () => {
    if (mode === 'alone' || (mode === 'together' && selectedPlace)) {
      onStartRun();
    }
  };

  return (
    <div className="h-full overflow-auto p-6">
      <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Choose Your Run Mode
      </h2>

      {/* Mode Selection */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card
          className={`p-6 cursor-pointer transition-all ${
            mode === 'alone'
              ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500'
              : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
          }`}
          onClick={() => setMode('alone')}
        >
          <User className="h-12 w-12 mb-4 text-cyan-400" />
          <h3 className="text-xl font-semibold mb-2">Run Alone</h3>
          <p className="text-sm text-gray-400">Solo training session at your own pace</p>
        </Card>

        <Card
          className={`p-6 cursor-pointer transition-all ${
            mode === 'together'
              ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500'
              : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
          }`}
          onClick={() => setMode('together')}
        >
          <Users className="h-12 w-12 mb-4 text-blue-400" />
          <h3 className="text-xl font-semibold mb-2">Run Together</h3>
          <p className="text-sm text-gray-400">Join friends for a social run</p>
        </Card>
      </div>

      {/* Run Together Options */}
      {mode === 'together' && (
        <div className="space-y-6">
          {/* Invite Friends */}
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Mail className="h-5 w-5 text-cyan-400" />
              Invite Friends
            </h3>
            <div className="flex gap-2 mb-4">
              <Input
                type="email"
                placeholder="Enter friend's email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-900/50 border-gray-600"
                onKeyPress={(e) => e.key === 'Enter' && handleInvite()}
              />
              <Button onClick={handleInvite} className="bg-cyan-500 hover:bg-cyan-600">
                Invite
              </Button>
            </div>
            {invitedFriends.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {invitedFriends.map((friend, index) => (
                  <Badge key={index} variant="secondary" className="bg-cyan-500/20 text-cyan-400">
                    {friend}
                  </Badge>
                ))}
              </div>
            )}
          </Card>

          {/* Select Place */}
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-6">
            <h3 className="text-lg font-semibold mb-4">Select Running Place</h3>
            <div className="grid grid-cols-2 gap-3">
              {places.map((place) => (
                <Card
                  key={place.id}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedPlace === place.id
                      ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500'
                      : 'bg-gray-900/50 border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => setSelectedPlace(place.id)}
                >
                  <h4 className="font-semibold mb-2">{place.name}</h4>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>{place.distance}</span>
                    <Badge variant="outline" className="text-xs">
                      {place.difficulty}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Start Button */}
      <div className="mt-8 flex justify-center">
        <Button
          size="lg"
          onClick={handleStart}
          disabled={mode === 'together' && !selectedPlace}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-lg px-12 py-6"
        >
          <Play className="h-6 w-6 mr-2" />
          Start Running
        </Button>
      </div>
    </div>
  );
}