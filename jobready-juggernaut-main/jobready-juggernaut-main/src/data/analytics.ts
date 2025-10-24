export interface AnalyticsData {
  month: string;
  year: number;
  interviewsCompleted: number;
  aptitudeTests: number;
  resumeUploads: number;
  totalSessions: number;
  averageScore: number;
  improvementRate: number;
}

export interface MonthlyData {
  month: string;
  year: number;
  data: AnalyticsData;
}

// Generate realistic analytics data for the last 2 years
export const generateAnalyticsData = (): MonthlyData[] => {
  const currentDate = new Date();
  const twoYearsAgo = new Date(currentDate.getFullYear() - 2, currentDate.getMonth(), 1);
  
  const months = [];
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  // Generate data for each month
  for (let year = twoYearsAgo.getFullYear(); year <= currentDate.getFullYear(); year++) {
    const startMonth = year === twoYearsAgo.getFullYear() ? twoYearsAgo.getMonth() : 0;
    const endMonth = year === currentDate.getFullYear() ? currentDate.getMonth() : 11;
    
    for (let month = startMonth; month <= endMonth; month++) {
      // Simulate growth over time with some randomness
      const monthsFromStart = (year - twoYearsAgo.getFullYear()) * 12 + month - twoYearsAgo.getMonth();
      const baseGrowth = Math.floor(monthsFromStart * 2.5) + 10;
      const seasonalVariation = Math.sin((month / 12) * Math.PI * 2) * 5;
      const randomFactor = (Math.random() - 0.5) * 10;
      
      const interviewsCompleted = Math.max(5, Math.floor(baseGrowth + seasonalVariation + randomFactor));
      const aptitudeTests = Math.max(3, Math.floor(interviewsCompleted * 0.8 + Math.random() * 5));
      const resumeUploads = Math.max(1, Math.floor(interviewsCompleted * 0.3 + Math.random() * 3));
      const totalSessions = interviewsCompleted + aptitudeTests + resumeUploads;
      
      // Simulate improving scores over time
      const baseScore = 65 + (monthsFromStart * 0.8) + (Math.random() - 0.5) * 10;
      const averageScore = Math.min(95, Math.max(45, Math.floor(baseScore)));
      
      // Improvement rate based on consistency
      const improvementRate = Math.min(25, Math.max(0, Math.floor(monthsFromStart * 0.5 + Math.random() * 5)));
      
      months.push({
        month: monthNames[month],
        year,
        data: {
          month: monthNames[month],
          year,
          interviewsCompleted,
          aptitudeTests,
          resumeUploads,
          totalSessions,
          averageScore,
          improvementRate
        }
      });
    }
  }
  
  return months;
};

export const analyticsData = generateAnalyticsData();

// Get data for specific time periods
export const getLastYearData = (): MonthlyData[] => {
  const currentDate = new Date();
  const lastYear = currentDate.getFullYear() - 1;
  return analyticsData.filter(item => item.year >= lastYear);
};

export const getLast6MonthsData = (): MonthlyData[] => {
  const currentDate = new Date();
  const sixMonthsAgo = new Date(currentDate.getFullYear(), currentDate.getMonth() - 6, 1);
  
  return analyticsData.filter(item => {
    const itemDate = new Date(item.year, getMonthIndex(item.month), 1);
    return itemDate >= sixMonthsAgo;
  });
};

export const getCurrentYearData = (): MonthlyData[] => {
  const currentDate = new Date();
  return analyticsData.filter(item => item.year === currentDate.getFullYear());
};

// Helper function to get month index
const getMonthIndex = (monthName: string): number => {
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return monthNames.indexOf(monthName);
};

// Calculate summary statistics
export const getAnalyticsSummary = () => {
  const totalInterviews = analyticsData.reduce((sum, item) => sum + item.data.interviewsCompleted, 0);
  const totalAptitudeTests = analyticsData.reduce((sum, item) => sum + item.data.aptitudeTests, 0);
  const totalResumeUploads = analyticsData.reduce((sum, item) => sum + item.data.resumeUploads, 0);
  const totalSessions = analyticsData.reduce((sum, item) => sum + item.data.totalSessions, 0);
  const averageScore = analyticsData.reduce((sum, item) => sum + item.data.averageScore, 0) / analyticsData.length;
  const averageImprovement = analyticsData.reduce((sum, item) => sum + item.data.improvementRate, 0) / analyticsData.length;
  
  return {
    totalInterviews,
    totalAptitudeTests,
    totalResumeUploads,
    totalSessions,
    averageScore: Math.round(averageScore),
    averageImprovement: Math.round(averageImprovement)
  };
};

// Get trend data for charts
export const getTrendData = (type: 'interviews' | 'aptitude' | 'resumes' | 'scores') => {
  return analyticsData.map(item => ({
    month: `${item.month} ${item.year}`,
    value: type === 'interviews' ? item.data.interviewsCompleted :
            type === 'aptitude' ? item.data.aptitudeTests :
            type === 'resumes' ? item.data.resumeUploads :
            item.data.averageScore
  }));
};



