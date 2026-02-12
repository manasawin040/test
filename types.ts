
export interface User {
  id: string;
  studentId: string;
  name: string;
  score: number;
  department: string;
  level: 'ปวช.' | 'ปวส.';
  year: number;
}

export interface Offense {
  id: string;
  description: string;
  penalty: number;
}

export interface Log {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  offense: string;
  penalty: number;
  remainingScore: number;
}

export interface AdminUser {
  username: string;
  isLoggedIn: boolean;
}

export type ViewType = 'dashboard' | 'users' | 'offenses' | 'logs' | 'leaderboard' | 'settings';
