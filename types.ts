import React from 'react';

export enum View {
  Dashboard,
  Discover,
  LearningPath,
  Homework,
  Tutor,
  Achievements,
  Profile,
  Login,
  Signup,
  Leaderboard,
}

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface ModuleData {
  id: string;
  title: string;
  content: string;
  quiz: Question[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  modules: ModuleData[];
}

export interface Homework {
  id: string;
  subject: string;
  question: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (progress: Record<string, Set<string>>, topics: Topic[]) => boolean;
}

export interface UserState {
  username: string;
  xp: number;
  streak: number;
  lastLogin: string; // YYYY-MM-DD
  achievements: Set<string>;
  avatarId: string;
  friends: string[]; // array of usernames
  submittedHomework: Record<string, string>; // { [homeworkId]: answer }
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatarId: string;
  xp: number;
  isFriend: boolean;
  isCurrentUser?: boolean;
}

export type Progress = Record<string, string[]>;