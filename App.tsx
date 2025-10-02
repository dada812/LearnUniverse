import React, { useState, useEffect, useMemo } from 'react';
import { View, type Topic, type UserState, type Achievement, type Progress, LeaderboardUser } from './types';
import { TOPICS, HOMEWORK_QUESTIONS, ACHIEVEMENTS, AVATARS } from './constants';
import TopBar from './components/Header';
import TopicCard from './components/TopicCard';
import LearningPath from './components/LearningPath';
import HomeworkItem from './components/HomeworkItem';
import AiTutor from './components/AiTutor';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import Achievements from './components/Achievements';
import Profile from './components/Profile';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import Leaderboard from './components/Leaderboard';
import SplashScreen from './components/SplashScreen';

// Helper to get all accounts from localStorage
const getAccounts = () => {
  try {
    const accounts = localStorage.getItem('learniverseAccounts');
    return accounts ? JSON.parse(accounts) : {};
  } catch (e) {
    console.error("Failed to parse accounts from localStorage", e);
    return {};
  }
};

// Helper to get the currently logged-in user's email
const getCurrentUserEmail = () => localStorage.getItem('learniverseCurrentUserEmail');


const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true); // For splash screen
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>(View.Login);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string | undefined>(undefined);
  const [unlockedAchievement, setUnlockedAchievement] = useState<Achievement | null>(null);
  const [signupSuccessMessage, setSignupSuccessMessage] = useState('');
  const [accounts, setAccounts] = useState(getAccounts());

  const defaultUserState: UserState = { username: '', xp: 0, streak: 0, lastLogin: '', achievements: new Set(), avatarId: 'avatar1', friends: [], submittedHomework: {} };

  // These states are now initialized empty and populated on login.
  const [progress, setProgress] = useState<Record<string, Set<string>>>({});
  const [userState, setUserState] = useState<UserState>(defaultUserState);

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('learniverse-darkMode');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('learniverse-darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Check for a logged-in user on initial app load
  useEffect(() => {
    const currentUserEmail = getCurrentUserEmail();
    if (currentUserEmail) {
      const currentAccounts = getAccounts();
      const userData = currentAccounts[currentUserEmail];

      if (userData) {
        // Load user-specific data
        const progressSets: Record<string, Set<string>> = {};
        for (const topicId in userData.progress) {
          progressSets[topicId] = new Set(userData.progress[topicId]);
        }
        setProgress(progressSets);
        
        const loadedUserState = {
            ...userData.userState,
            achievements: new Set(userData.userState.achievements || []),
            friends: userData.userState.friends || [],
            submittedHomework: userData.userState.submittedHomework || {},
        };
        setUserState(loadedUserState);

        setIsAuthenticated(true);
        setCurrentView(View.Dashboard);
        checkStreak(loadedUserState); // Pass loaded state to check streak accurately
      } else {
        // Data inconsistency, log out the user
        handleLogout();
      }
    }
  }, []);

  // Save progress and userState whenever they change for the current user
  useEffect(() => {
    const currentUserEmail = getCurrentUserEmail();
    if (!currentUserEmail || !isAuthenticated) return;

    const currentAccounts = getAccounts();
    if (currentAccounts[currentUserEmail]) {
      const progressToSave: Progress = {};
      for (const topicId in progress) {
        progressToSave[topicId] = Array.from(progress[topicId]);
      }

      const stateToSave = { 
        ...userState, 
        achievements: Array.from(userState.achievements) 
      };

      currentAccounts[currentUserEmail].progress = progressToSave;
      currentAccounts[currentUserEmail].userState = stateToSave;
      
      try {
        localStorage.setItem('learniverseAccounts', JSON.stringify(currentAccounts));
      } catch (e) {
        console.error("Failed to save data:", e);
      }
    }
  }, [progress, userState, isAuthenticated]);

  const allUsersForLeaderboard = useMemo<LeaderboardUser[]>(() => {
      const currentAccounts = accounts;
      const currentUser = currentAccounts[getCurrentUserEmail() || ''];
  
      return Object.values(currentAccounts).map((acc: any) => ({
        id: acc.userState.username,
        name: acc.userState.username,
        avatarId: acc.userState.avatarId,
        xp: acc.userState.xp,
        isFriend: currentUser ? currentUser.userState.friends.includes(acc.userState.username) : false,
        isCurrentUser: currentUser ? currentUser.userState.username === acc.userState.username : false,
      }));
  }, [accounts, userState.friends, isAuthenticated]);


  const checkStreak = (currentState: UserState) => {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      setUserState(prev => {
          // Use the freshest state from the argument for comparison
          const lastLogin = currentState.lastLogin; 
          if (lastLogin === today) return prev; 
          
          let newStreak;
          if (lastLogin === yesterday) {
              newStreak = prev.streak + 1; // Continue streak
          } else {
              newStreak = 1; // New or broken streak
          }
          return { ...prev, streak: newStreak, lastLogin: today };
      });
  };

  const checkForNewAchievements = (newProgress: Record<string, Set<string>>) => {
    ACHIEVEMENTS.forEach(achievement => {
      if (!userState.achievements.has(achievement.id) && achievement.check(newProgress, TOPICS)) {
        setUserState(prev => ({ ...prev, achievements: new Set(prev.achievements).add(achievement.id) }));
        setUnlockedAchievement(achievement);
        setTimeout(() => setUnlockedAchievement(null), 5000);
      }
    });
  };

  const handleNavigate = (view: View) => setCurrentView(view);
  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setCurrentView(View.LearningPath);
  };
  const handleBack = () => {
    setSelectedTopic(null);
    setCurrentView(View.Discover);
  };
  const handleAskTutor = (question: string) => {
    setTutorInitialPrompt(`Can you help me with this homework problem? Don't give me the answer, but guide me through it. Here's the question: "${question}"`);
    setCurrentView(View.Tutor);
  };

  const handleModuleComplete = (topicId: string, moduleId: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      const topicProgress = new Set(newProgress[topicId] || []);
      
      if (!topicProgress.has(moduleId)) {
        setUserState(prevUserState => ({...prevUserState, xp: prevUserState.xp + 100}));
      }

      topicProgress.add(moduleId);
      newProgress[topicId] = topicProgress;
      checkForNewAchievements(newProgress);
      return newProgress;
    });
  };

  const handleLogin = (email: string, pass: string): boolean => {
    const currentAccounts = getAccounts();
    const userData = currentAccounts[email];

    if (userData && userData.password === pass) {
        localStorage.setItem('learniverseCurrentUserEmail', email);
        
        const progressSets: Record<string, Set<string>> = {};
        for (const topicId in userData.progress) {
          progressSets[topicId] = new Set(userData.progress[topicId]);
        }
        setProgress(progressSets);

        const loadedUserState: UserState = {
            ...userData.userState,
            achievements: new Set(userData.userState.achievements || []),
            friends: userData.userState.friends || [],
            submittedHomework: userData.userState.submittedHomework || {}
        };
        setUserState(loadedUserState);
        setAccounts(currentAccounts);
        setIsAuthenticated(true);
        setCurrentView(View.Dashboard);
        checkStreak(loadedUserState);
        setSignupSuccessMessage('');
        return true;
    }
    return false;
  };

  const handleSignup = (email: string, username: string, pass: string): string => {
    const currentAccounts = getAccounts();
    if (currentAccounts[email]) {
      return 'An account with this email already exists.';
    }
    const usernameExists = Object.values(currentAccounts).some((acc: any) => acc.userState.username.toLowerCase() === username.toLowerCase());
    if (usernameExists) {
        return 'This username is already taken.';
    }

    const newUserState = { ...defaultUserState, username: username, achievements: [] };
    currentAccounts[email] = {
      password: pass,
      progress: {},
      userState: newUserState,
    };
    localStorage.setItem('learniverseAccounts', JSON.stringify(currentAccounts));
    
    setSignupSuccessMessage('Account created successfully! Please log in.');
    setCurrentView(View.Login);
    return '';
  };
  
  const handleLogout = () => {
    localStorage.removeItem('learniverseCurrentUserEmail');
    setIsAuthenticated(false);
    setCurrentView(View.Login);
    // Reset state to default for the next user
    setProgress({});
    setUserState(defaultUserState);
  };

  const handleAvatarChange = (avatarId: string) => {
    setUserState(prev => ({...prev, avatarId}));
  };
  
  const handleHomeworkSubmit = (homeworkId: string, answer: string) => {
    setUserState(prev => ({
        ...prev,
        submittedHomework: {
            ...prev.submittedHomework,
            [homeworkId]: answer,
        }
    }));
  };

  const handleAddFriend = (friendUsername: string): string => {
    const currentAccounts = getAccounts();
    if (friendUsername.toLowerCase() === userState.username.toLowerCase()) {
      return "You can't add yourself as a friend!";
    }
    if (userState.friends.map(f => f.toLowerCase()).includes(friendUsername.toLowerCase())) {
      return `${friendUsername} is already your friend.`;
    }
    const friendExists = Object.values(currentAccounts).some((acc: any) => acc.userState.username.toLowerCase() === friendUsername.toLowerCase());
    if (!friendExists) {
      return `User "${friendUsername}" not found.`;
    }
    
    setUserState(prev => ({ ...prev, friends: [...prev.friends, friendUsername]}));
    return `Successfully added ${friendUsername}!`;
  };

  const handleRemoveFriend = (friendUsername: string) => {
    setUserState(prev => ({...prev, friends: prev.friends.filter(f => f.toLowerCase() !== friendUsername.toLowerCase())}));
  };


  const renderContent = () => {
    switch (currentView) {
      case View.Dashboard: return <Dashboard userState={userState} progress={progress} onNavigate={handleNavigate} />;
      case View.Discover: return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {TOPICS.map((t) => <TopicCard key={t.id} topic={t} onSelect={() => handleSelectTopic(t)} />)}
        </div>
      );
      case View.LearningPath:
        return selectedTopic ? <LearningPath topic={selectedTopic} onBack={handleBack} completedModules={progress[selectedTopic.id] || new Set()} onModuleComplete={(mId) => handleModuleComplete(selectedTopic.id, mId)} /> : null;
      case View.Homework: return (
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6">Homework Helper</h2>
          {HOMEWORK_QUESTIONS.map(item => (
            <HomeworkItem 
              key={item.id} 
              item={item} 
              isSubmitted={!!userState.submittedHomework[item.id]}
              onSubmit={(answer) => handleHomeworkSubmit(item.id, answer)}
              onAskTutor={handleAskTutor} 
            />
          ))}
        </div>
      );
      case View.Tutor: return <AiTutor initialPrompt={tutorInitialPrompt} />;
      case View.Achievements: return <Achievements unlockedAchievements={userState.achievements} />;
      case View.Leaderboard: return <Leaderboard allUsers={allUsersForLeaderboard} currentUser={userState} onAddFriend={handleAddFriend} onRemoveFriend={handleRemoveFriend} />;
      case View.Profile: return <Profile userState={userState} onAvatarChange={handleAvatarChange} onLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} />;
      default: return null;
    }
  };

  if (isLoading) {
    return <SplashScreen onFinish={() => setIsLoading(false)} />;
  }

  if (!isAuthenticated) {
    if (currentView === View.Signup) {
      return <Signup onSignup={handleSignup} onNavigateToLogin={() => setCurrentView(View.Login)} />;
    }
    return <Login 
              onLogin={handleLogin} 
              onNavigateToSignup={() => {
                setSignupSuccessMessage('');
                setCurrentView(View.Signup);
              }}
              successMessage={signupSuccessMessage}
           />;
  }

  return (
    <div className={`flex flex-col min-h-screen ${darkMode ? 'dark' : ''}`}>
      <TopBar currentView={currentView} onNavigate={handleNavigate} avatarId={userState.avatarId} />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        {renderContent()}
      </main>
      <BottomNav currentView={currentView} onNavigate={handleNavigate} />
      {unlockedAchievement && <Toast achievement={unlockedAchievement} />}
    </div>
  );
};

export default App;