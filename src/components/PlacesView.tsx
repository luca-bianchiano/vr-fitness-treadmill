import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { MapPin, Plus, Users, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function PlacesView() {
  const [places] = useState([
    {
      id: '1',
      name: 'Central Park Trail',
      distance: '5 km',
      difficulty: 'Easy',
      participants: 12,
      rating: 4.5,
      description: 'Beautiful scenic route through the park',
    },
    {
      id: '2',
      name: 'Mountain Peak Challenge',
      distance: '10 km',
      difficulty: 'Hard',
      participants: 5,
      rating: 4.8,
      description: 'Challenging uphill climb with stunning views',
    },
    {
      id: '3',
      name: 'Beach Boardwalk',
      distance: '3 km',
      difficulty: 'Easy',
      participants: 20,
      rating: 4.3,
      description: 'Relaxing coastal run with ocean breeze',
    },
    {
      id: '4',
      name: 'Forest Adventure',
      distance: '7 km',
      difficulty: 'Medium',
      participants: 8,
      rating: 4.6,
      description: 'Immersive forest trail with wildlife',
    },
    {
      id: '5',
      name: 'City Lights Sprint',
      distance: '4 km',
      difficulty: 'Medium',
      participants: 15,
      rating: 4.4,
      description: 'Urban route through downtown',
    },
    {
      id: '6',
      name: 'Desert Dunes',
      distance: '8 km',
      difficulty: 'Hard',
      participants: 3,
      rating: 4.7,
      description: 'Exotic desert landscape experience',
    },
  ]);

  const [newPlace, setNewPlace] = useState({
    name: '',
    distance: '',
    difficulty: 'Easy',
    description: '',
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Hard':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="h-full overflow-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Running Places
        </h2>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700">
              <Plus className="h-5 w-5 mr-2" />
              Create Place
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-700">
            <DialogHeader>
              <DialogTitle>Create New Running Place</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Place Name</Label>
                <Input
                  placeholder="Enter place name"
                  value={newPlace.name}
                  onChange={(e) => setNewPlace({ ...newPlace, name: e.target.value })}
                  className="bg-gray-800 border-gray-700"
                />
              </div>
              <div>
                <Label>Distance</Label>
                <Input
                  placeholder="e.g., 5 km"
                  value={newPlace.distance}
                  onChange={(e) => setNewPlace({ ...newPlace, distance: e.target.value })}
                  className="bg-gray-800 border-gray-700"
                />
              </div>
              <div>
                <Label>Difficulty</Label>
                <select
                  value={newPlace.difficulty}
                  onChange={(e) => setNewPlace({ ...newPlace, difficulty: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Describe the place"
                  value={newPlace.description}
                  onChange={(e) => setNewPlace({ ...newPlace, description: e.target.value })}
                  className="bg-gray-800 border-gray-700"
                />
              </div>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
                Create Place
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {places.map((place) => (
          <Card
            key={place.id}
            className="bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-cyan-500/50 transition-all p-6 cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-cyan-400" />
                <h3 className="font-semibold text-lg group-hover:text-cyan-400 transition-colors">
                  {place.name}
                </h3>
              </div>
              <div className="flex items-center gap-1 text-yellow-400">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm">{place.rating}</span>
              </div>
            </div>

            <p className="text-sm text-gray-400 mb-4">{place.description}</p>

            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-300">{place.distance}</span>
              <Badge className={getDifficultyColor(place.difficulty)}>
                {place.difficulty}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Users className="h-4 w-4" />
                <span>{place.participants} active</span>
              </div>
              <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600">
                Join
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}