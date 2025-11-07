import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { UserPlus, Mail, MessageCircle, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function FriendsView() {
  const [friends] = useState([
    { id: '1', name: 'Alex Runner', email: 'alex@example.com', status: 'online', lastRun: 'Today' },
    { id: '2', name: 'Sarah Sprint', email: 'sarah@example.com', status: 'online', lastRun: 'Yesterday' },
    { id: '3', name: 'Mike Marathon', email: 'mike@example.com', status: 'offline', lastRun: '2 days ago' },
    { id: '4', name: 'Emma Endurance', email: 'emma@example.com', status: 'online', lastRun: 'Today' },
    { id: '5', name: 'Chris Cross', email: 'chris@example.com', status: 'offline', lastRun: '3 days ago' },
  ]);

  const [inviteEmail, setInviteEmail] = useState('');
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: string; message: string }[]>([
    { from: 'Alex Runner', message: 'Hey! Ready for a run?' },
    { from: 'You', message: 'Absolutely! Let\'s do the Forest Adventure trail.' },
  ]);

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([...chatMessages, { from: 'You', message: chatMessage }]);
      setChatMessage('');
    }
  };

  return (
    <div className="h-full overflow-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Friends
        </h2>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700">
              <UserPlus className="h-5 w-5 mr-2" />
              Invite Friend
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-700">
            <DialogHeader>
              <DialogTitle>Invite Friend via Email</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label>Email Address</Label>
                <Input
                  type="email"
                  placeholder="friend@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="bg-gray-800 border-gray-700"
                />
              </div>
              <Button className="w-full bg-cyan-500 hover:bg-cyan-600">
                <Mail className="h-4 w-4 mr-2" />
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Friends List */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Your Friends</h3>
          <div className="space-y-3">
            {friends.map((friend) => (
              <Card
                key={friend.id}
                className="bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-cyan-500/50 transition-all p-4 cursor-pointer"
                onClick={() => setSelectedFriend(friend.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{friend.name}</h4>
                      <p className="text-sm text-gray-400">{friend.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={
                        friend.status === 'online'
                          ? 'bg-green-500/20 text-green-400 border-green-500/50'
                          : 'bg-gray-500/20 text-gray-400 border-gray-500/50'
                      }
                    >
                      {friend.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">Last run: {friend.lastRun}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Chat Interface */}
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-cyan-400" />
            Chat
          </h3>
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 h-[500px] flex flex-col">
            {selectedFriend ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-700">
                  <h4 className="font-semibold">
                    {friends.find((f) => f.id === selectedFriend)?.name}
                  </h4>
                  <p className="text-xs text-gray-400">Online</p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-auto p-4 space-y-3">
                  {chatMessages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.from === 'You' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.from === 'You'
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                            : 'bg-gray-700'
                        }`}
                      >
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-700">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Type a message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      className="bg-gray-900/50 border-gray-600 resize-none"
                      rows={2}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button
                      onClick={handleSendMessage}
                      className="bg-cyan-500 hover:bg-cyan-600"
                    >
                      Send
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                Select a friend to start chatting
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}