import React, { useState, useMemo } from 'react';
import { type UserState, type LeaderboardUser } from '../types';
import { AVATARS } from '../constants';

interface LeaderboardProps {
  allUsers: LeaderboardUser[];
  currentUser: UserState;
  onAddFriend: (username: string) => string;
  onRemoveFriend: (username: string) => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ allUsers, currentUser, onAddFriend, onRemoveFriend }) => {
  const [activeTab, setActiveTab] = useState<'global' | 'friends' | 'manage'>('global');
  const [friendUsername, setFriendUsername] = useState('');
  const [friendMessage, setFriendMessage] = useState({ type: '', text: '' });

  const rankedUsers = useMemo(() => {
    const sorted = [...allUsers].sort((a, b) => b.xp - a.xp);
    if (activeTab === 'friends') {
      return sorted.filter(user => user.isFriend || user.isCurrentUser);
    }
    return sorted;
  }, [allUsers, activeTab]);

  const currentUserRank = rankedUsers.findIndex(user => user.isCurrentUser) + 1;
  const currentUserData = rankedUsers.find(user => user.isCurrentUser);

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friendUsername) return;
    const resultMsg = onAddFriend(friendUsername);
    if (resultMsg.startsWith('Successfully')) {
        setFriendMessage({ type: 'success', text: resultMsg });
    } else {
        setFriendMessage({ type: 'error', text: resultMsg });
    }
    setFriendUsername('');
    setTimeout(() => setFriendMessage({ type: '', text: '' }), 3000);
  };

  const getMedal = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return <span className="font-bold text-slate-500 dark:text-slate-400">{rank}</span>;
  };

  const TabButton: React.FC<{ tab: 'global' | 'friends' | 'manage'; label: string }> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`w-full py-3 text-sm font-bold transition-colors rounded-t-lg ${
        activeTab === tab 
          ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-500' 
          : 'bg-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
      }`}
    >
      {label}
    </button>
  );
  
  const UserRow: React.FC<{ user: LeaderboardUser; rank: number }> = ({ user, rank }) => {
      const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
      return (
          <div className={`flex items-center p-4 rounded-lg transition-colors ${
              user.isCurrentUser ? 'bg-indigo-100 dark:bg-indigo-500/20 border-2 border-indigo-500' : 'bg-white dark:bg-slate-800'
          }`}>
              <div className="w-10 text-center text-lg">{getMedal(rank)}</div>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${avatar.color} mx-4`}>
                  {avatar.emoji}
              </div>
              <div className="flex-grow">
                  <p className="font-bold text-slate-800 dark:text-slate-100">{user.name}</p>
              </div>
              <div className="text-right">
                  <p className="font-bold text-lg text-amber-500">{user.xp.toLocaleString()} <span className="text-sm">XP</span></p>
              </div>
          </div>
      );
  };

  const ManageFriendsContent = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-b-lg shadow-inner">
        <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 mb-4">Add a Friend</h3>
        <form onSubmit={handleAddFriend} className="flex items-center space-x-2 mb-6">
            <input
                type="text"
                value={friendUsername}
                onChange={(e) => setFriendUsername(e.target.value)}
                placeholder="Enter username"
                className="flex-1 p-2 border bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-white"
            />
            <button type="submit" className="bg-indigo-600 text-white font-bold p-2 px-4 rounded-lg hover:bg-indigo-700">Add</button>
        </form>
        {friendMessage.text && <p className={`text-sm text-center mb-4 ${friendMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>{friendMessage.text}</p>}

        <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 mb-4">Your Friends</h3>
        <div className="space-y-3">
            {currentUser.friends.length > 0 ? (
                currentUser.friends.map(friendName => (
                    <div key={friendName} className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{friendName}</span>
                        <button onClick={() => onRemoveFriend(friendName)} className="text-red-500 hover:text-red-700 font-bold text-sm">Remove</button>
                    </div>
                ))
            ) : (
                <p className="text-slate-500 dark:text-slate-400 text-center">You haven't added any friends yet.</p>
            )}
        </div>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Leaderboard</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">See how you stack up against the competition!</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="grid grid-cols-3 bg-slate-200 dark:bg-slate-900 rounded-t-lg">
            <TabButton tab="global" label="Global" />
            <TabButton tab="friends" label="Friends" />
            <TabButton tab="manage" label="Manage Friends" />
        </div>
        
        {activeTab === 'manage' ? <ManageFriendsContent /> : (
            <>
                <div className="bg-slate-100 dark:bg-slate-800/50 p-4 space-y-3 rounded-b-lg shadow-inner">
                    {rankedUsers.slice(0, 10).map((user, index) => (
                        <UserRow key={user.id} user={user} rank={index + 1} />
                    ))}
                    {rankedUsers.length === 0 && <p className="text-center text-slate-500 dark:text-slate-400 py-4">No one to show here yet!</p>}
                </div>
                
                {currentUserData && currentUserRank > 10 && (
                    <div className="sticky bottom-20 md:bottom-4 mt-4 z-10">
                        <UserRow user={currentUserData} rank={currentUserRank} />
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;