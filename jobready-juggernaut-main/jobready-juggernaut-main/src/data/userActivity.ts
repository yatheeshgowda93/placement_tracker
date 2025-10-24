export interface UserActivity {
  interviewsCompleted: number;
  aptitudeTests: number;
  resumeUploads: number;
  codingChallenges: number;
  totalSessions: number;
  averageScore: number;
  // Per-type averages for more accurate metrics
  aptitudeAvg?: number;
  codingAvg?: number;
  interviewAvg?: number;
  resumeAvg?: number;
  // Last session details to allow dashboard to reflect most recent score immediately
  lastSessionType?: ActivitySession['type'];
  lastSessionScore?: number;
  lastSessionDate?: string;
  lastActivity: string;
  streakDays: number;
  totalTimeSpent: number; // in minutes
}

export interface ActivitySession {
  id: string;
  type: 'interview' | 'aptitude' | 'coding' | 'resume';
  score: number;
  timeSpent: number; // in minutes
  date: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// Persist individual sessions list
const ACTIVITY_SESSIONS_KEY = 'activitySessions';

export const getActivitySessions = (userEmail?: string): ActivitySession[] => {
  try {
    if (userEmail) {
      const key = `activitySessions:${userEmail}`;
      const stored = localStorage.getItem(key);
      if (stored) return JSON.parse(stored);
      return [];
    }
    const stored = localStorage.getItem(ACTIVITY_SESSIONS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    // ignore
  }
  return [];
};

const saveActivitySessionToStorage = (session: ActivitySession, userEmail?: string) => {
  try {
    // global list
    const global = getActivitySessions();
    global.unshift(session);
    localStorage.setItem(ACTIVITY_SESSIONS_KEY, JSON.stringify(global));

    if (userEmail) {
      const key = `activitySessions:${userEmail}`;
      const perUser = getActivitySessions(userEmail);
      perUser.unshift(session);
      localStorage.setItem(key, JSON.stringify(perUser));
    }
  } catch (e) {
    // ignore storage errors
  }
};

// Get user activity from localStorage
export const getUserActivity = (): UserActivity => {
  const stored = localStorage.getItem('userActivity');
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Return initial state with dummy baseline
  return {
    interviewsCompleted: 0,
    aptitudeTests: 0,
    resumeUploads: 0,
    codingChallenges: 0,
    totalSessions: 0,
    averageScore: 0,
    aptitudeAvg: 0,
    codingAvg: 0,
    interviewAvg: 0,
    resumeAvg: 0,
  lastSessionType: undefined,
  lastSessionScore: 0,
  lastSessionDate: undefined,
    lastActivity: new Date().toISOString(),
    streakDays: 0,
    totalTimeSpent: 0
  };
};

// Save user activity to localStorage
export const saveUserActivity = (activity: UserActivity): void => {
  localStorage.setItem('userActivity', JSON.stringify(activity));
};

// Add new activity session
export const addActivitySession = (session: ActivitySession, userEmail?: string): UserActivity => {
  const current = getUserActivity();
  const newActivity: UserActivity = {
    ...current,
    totalSessions: current.totalSessions + 1,
    totalTimeSpent: current.totalTimeSpent + session.timeSpent,
    lastActivity: session.date
  };

  // Update specific activity type
  switch (session.type) {
    case 'interview':
      newActivity.interviewsCompleted += 1;
      break;
    case 'aptitude':
      newActivity.aptitudeTests += 1;
      break;
    case 'coding':
      newActivity.codingChallenges += 1;
      break;
    case 'resume':
      newActivity.resumeUploads += 1;
      break;
  }

  // Calculate new average score
  const totalScore = (current.averageScore * current.totalSessions) + session.score;
  newActivity.averageScore = Math.round(totalScore / newActivity.totalSessions);

  // Update per-type averages
  switch (session.type) {
    case 'interview':
      newActivity.interviewAvg = Math.round(((current.interviewAvg || 0) * (current.interviewsCompleted) + session.score) / (current.interviewsCompleted + 1 || 1));
      break;
    case 'aptitude':
      newActivity.aptitudeAvg = Math.round(((current.aptitudeAvg || 0) * (current.aptitudeTests) + session.score) / (current.aptitudeTests + 1 || 1));
      break;
    case 'coding':
      newActivity.codingAvg = Math.round(((current.codingAvg || 0) * (current.codingChallenges) + session.score) / (current.codingChallenges + 1 || 1));
      break;
    case 'resume':
      newActivity.resumeAvg = Math.round(((current.resumeAvg || 0) * (current.resumeUploads) + session.score) / (current.resumeUploads + 1 || 1));
      break;
    default:
      break;
  }

  // Update streak
  const lastActivityDate = new Date(current.lastActivity);
  const currentDate = new Date(session.date);
  const daysDiff = Math.floor((currentDate.getTime() - lastActivityDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 1) {
    newActivity.streakDays = current.streakDays + 1;
  } else if (daysDiff > 1) {
    newActivity.streakDays = 1;
  }

  saveUserActivity(newActivity);

  // persist individual session
  saveActivitySessionToStorage(session, userEmail);

  // store last session details for quick dashboard reflection
  newActivity.lastSessionType = session.type;
  newActivity.lastSessionScore = session.score;
  newActivity.lastSessionDate = session.date;

  // Also persist per-user activity if email is provided
  if (userEmail) {
    try {
      const key = `userActivity:${userEmail}`;
      const stored = localStorage.getItem(key);
      let userAct: UserActivity | null = null;
      if (stored) {
        userAct = JSON.parse(stored);
      } else {
        userAct = {
          interviewsCompleted: 0,
          aptitudeTests: 0,
          resumeUploads: 0,
          codingChallenges: 0,
          totalSessions: 0,
          averageScore: 0,
          lastActivity: new Date().toISOString(),
          streakDays: 0,
          totalTimeSpent: 0
        };
      }

      const updatedUserAct: UserActivity = {
        ...userAct,
        totalSessions: userAct.totalSessions + 1,
        totalTimeSpent: userAct.totalTimeSpent + session.timeSpent,
        lastActivity: session.date
      };

      switch (session.type) {
        case 'interview':
          updatedUserAct.interviewsCompleted += 1;
          break;
        case 'aptitude':
          updatedUserAct.aptitudeTests += 1;
          break;
        case 'coding':
          updatedUserAct.codingChallenges += 1;
          break;
        case 'resume':
          updatedUserAct.resumeUploads += 1;
          break;
      }

      const totalScore = (userAct.averageScore * userAct.totalSessions) + session.score;
      updatedUserAct.averageScore = Math.round(totalScore / updatedUserAct.totalSessions);

      // per-type averages for per-user record
      switch (session.type) {
        case 'interview':
          updatedUserAct.interviewAvg = Math.round(((userAct.interviewAvg || 0) * (userAct.interviewsCompleted) + session.score) / (userAct.interviewsCompleted + 1 || 1));
          break;
        case 'aptitude':
          updatedUserAct.aptitudeAvg = Math.round(((userAct.aptitudeAvg || 0) * (userAct.aptitudeTests) + session.score) / (userAct.aptitudeTests + 1 || 1));
          break;
        case 'coding':
          updatedUserAct.codingAvg = Math.round(((userAct.codingAvg || 0) * (userAct.codingChallenges) + session.score) / (userAct.codingChallenges + 1 || 1));
          break;
        case 'resume':
          updatedUserAct.resumeAvg = Math.round(((userAct.resumeAvg || 0) * (userAct.resumeUploads) + session.score) / (userAct.resumeUploads + 1 || 1));
          break;
        default:
          break;
      }

      localStorage.setItem(key, JSON.stringify(updatedUserAct));
    } catch (e) {
      // ignore storage errors
    }
  }
  return newActivity;
};

// Get performance metrics based on activity
export const getPerformanceMetrics = (userEmail?: string): {
  resumeStrength: number;
  aptitudeScore: number;
  codingTests: number;
  interviewPrep: number;
} => {
  // If a per-user record exists, use it
  let activity = getUserActivity();
  if (userEmail) {
    try {
      const key = `userActivity:${userEmail}`;
      const stored = localStorage.getItem(key);
      if (stored) {
        activity = JSON.parse(stored);
      }
    } catch (e) {
      // ignore and use global activity
    }
  }
  const now = new Date();
  const lastSessionDate = activity.lastSessionDate ? new Date(activity.lastSessionDate) : null;
  const isRecentSession = lastSessionDate ? Math.abs((now.getTime() - lastSessionDate.getTime()) / (1000 * 60 * 60 * 24)) <= 1 : false;
  
  // Calculate metrics based on activity
  const resumeStrength = Math.min(100, Math.max(0, 
    // If resumeAvg exists, map that directly to resumeStrength (scaled), else compute from activity
    (activity.resumeAvg && activity.resumeAvg > 0 ? Math.round(activity.resumeAvg) : activity.resumeUploads * 20 + 
    (activity.averageScore > 0 ? Math.min(30, activity.averageScore * 0.3) : 0) +
    (activity.streakDays > 0 ? Math.min(20, activity.streakDays * 2) : 0))
  ));

  const aptitudeScore = Math.min(100, Math.max(0,
    // Prefer aptitudeAvg when available (shows real practice score), otherwise compute
    (activity.aptitudeAvg && activity.aptitudeAvg > 0 ? Math.round(activity.aptitudeAvg) : activity.aptitudeTests * 15 +
    (activity.averageScore > 0 ? Math.min(40, activity.averageScore * 0.4) : 0) +
    (activity.streakDays > 0 ? Math.min(15, activity.streakDays * 1.5) : 0))
  ));

  const codingTests = Math.min(100, Math.max(0,
    // Prefer codingAvg when available
    (activity.codingAvg && activity.codingAvg > 0 ? Math.round(activity.codingAvg) : activity.codingChallenges * 12 +
    (activity.averageScore > 0 ? Math.min(35, activity.averageScore * 0.35) : 0) +
    (activity.streakDays > 0 ? Math.min(18, activity.streakDays * 1.8) : 0))
  ));

  const interviewPrep = Math.min(100, Math.max(0,
    // Prefer interviewAvg when available
    (activity.interviewAvg && activity.interviewAvg > 0 ? Math.round(activity.interviewAvg) : activity.interviewsCompleted * 18 +
    (activity.averageScore > 0 ? Math.min(25, activity.averageScore * 0.25) : 0) +
    (activity.streakDays > 0 ? Math.min(12, activity.streakDays * 1.2) : 0))
  ));

  // Override with last session exact score for the relevant metric if recent
  if (isRecentSession && activity.lastSessionType && typeof activity.lastSessionScore === 'number') {
    switch (activity.lastSessionType) {
      case 'resume':
        // resume strength directly from last resume session score
        return {
          resumeStrength: Math.round(Math.min(100, Math.max(0, activity.lastSessionScore))),
          aptitudeScore: Math.round(aptitudeScore),
          codingTests: Math.round(codingTests),
          interviewPrep: Math.round(interviewPrep)
        };
      case 'aptitude':
        return {
          resumeStrength: Math.round(resumeStrength),
          aptitudeScore: Math.round(Math.min(100, Math.max(0, activity.lastSessionScore))),
          codingTests: Math.round(codingTests),
          interviewPrep: Math.round(interviewPrep)
        };
      case 'coding':
        return {
          resumeStrength: Math.round(resumeStrength),
          aptitudeScore: Math.round(aptitudeScore),
          codingTests: Math.round(Math.min(100, Math.max(0, activity.lastSessionScore))),
          interviewPrep: Math.round(interviewPrep)
        };
      case 'interview':
        return {
          resumeStrength: Math.round(resumeStrength),
          aptitudeScore: Math.round(aptitudeScore),
          codingTests: Math.round(codingTests),
          interviewPrep: Math.round(Math.min(100, Math.max(0, activity.lastSessionScore)))
        };
      default:
        break;
    }
  }

  return {
    resumeStrength: Math.round(resumeStrength),
    aptitudeScore: Math.round(aptitudeScore),
    codingTests: Math.round(codingTests),
    interviewPrep: Math.round(interviewPrep)
  };
};

// Generate dummy baseline data for the chart
export const getDummyBaselineData = () => {
  const months = [];
  const currentDate = new Date();
  
  // Generate 24 months of data with realistic progression
  for (let i = 23; i >= 0; i--) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
    const monthName = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear();
    
    // Create realistic dummy baseline that shows growth over time
    const baseValue = 8; // Base activity level
    const growthFactor = (24 - i) * 0.8; // Gradual growth over time
    const seasonalVariation = Math.sin((i / 12) * Math.PI * 2) * 3; // Seasonal pattern
    const randomVariation = (Math.random() - 0.5) * 4; // Random variation
    
    const dummyValue = Math.max(2, Math.floor(baseValue + growthFactor + seasonalVariation + randomVariation));
    
    months.push({
      month: monthName,
      year,
      value: dummyValue,
      isDummy: true
    });
  }
  
  return months;
};

// Get combined real + dummy data for chart
export const getChartData = () => {
  const activity = getUserActivity();
  const dummyData = getDummyBaselineData();
  
  // Always start with dummy data, then overlay real activity
  const chartData = dummyData.map((item, index) => {
    // If user has activity and this is recent data (last 3 months), show real activity
    if (activity.totalSessions > 0 && index >= dummyData.length - 3) {
      const realValue = Math.max(
        item.value, // Don't go below dummy baseline
        Math.floor(activity.totalSessions / 3) + Math.floor(Math.random() * 3)
      );
      return {
        ...item,
        value: realValue,
        isDummy: false
      };
    }
    return item;
  });
  
  return chartData;
};
