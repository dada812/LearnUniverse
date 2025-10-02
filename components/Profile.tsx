import React from 'react';
import { type UserState } from '../types';
import { AVATARS } from '../constants';
import Icon from './Icon';

interface ProfileProps {
  userState: UserState;
  onAvatarChange: (avatarId: string) => void;
  onLogout: () => void;
  darkMode: boolean;
  setDarkMode: (enabled: boolean) => void;
}

const Profile: React.FC<ProfileProps> = ({ userState, onAvatarChange, onLogout, darkMode, setDarkMode }) => {
  const selectedAvatar = AVATARS.find(a => a.id === userState.avatarId) || AVATARS[0];

  return (
    <div className="max-w-md mx-auto space-y-8 animate-fade-in">
      <div className="text-center">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center text-6xl ${selectedAvatar.color} mx-auto mb-4 ring-4 ring-offset-4 dark:ring-offset-slate-900 ring-indigo-500`}>
          {selectedAvatar.emoji}
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{userState.username}</h2>
        <p className="text-slate-500 dark:text-slate-400">Your Profile</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border dark:border-slate-700">
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-4">Choose Your Avatar</h3>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {AVATARS.map(avatar => (
            <button
              key={avatar.id}
              onClick={() => onAvatarChange(avatar.id)}
              className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${avatar.color} transition-all transform hover:scale-110 ${userState.avatarId === avatar.id ? 'ring-4 ring-indigo-500' : 'ring-2 ring-transparent'}`}
            >
              {avatar.emoji}
            </button>
          ))}
        </div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border dark:border-slate-700">
        <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-4">Settings</h3>
        <div className="flex items-center justify-between">
            <span className="text-slate-600 dark:text-slate-300">Dark Mode</span>
            <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
                <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
        </div>
      </div>


      <button
        onClick={onLogout}
        className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors"
      >
        <Icon name="logout" className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Profile;