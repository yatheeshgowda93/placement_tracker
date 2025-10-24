import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Filter
} from "lucide-react";
import { analyticsData, getLastYearData, getLast6MonthsData, getCurrentYearData, getAnalyticsSummary } from "@/data/analytics";

interface AnalyticsChartProps {
  className?: string;
}

const AnalyticsChart = ({ className }: AnalyticsChartProps) => {
  const [timeRange, setTimeRange] = useState<'6months' | '1year' | '2years'>('1year');
  const [chartType, setChartType] = useState<'interviews' | 'aptitude' | 'resumes' | 'scores'>('interviews');
  const [currentData, setCurrentData] = useState(analyticsData);
  const [summary, setSummary] = useState(getAnalyticsSummary());

  useEffect(() => {
    let data;
    switch (timeRange) {
      case '6months':
        data = getLast6MonthsData();
        break;
      case '1year':
        data = getLastYearData();
        break;
      case '2years':
        data = analyticsData;
        break;
    }
    setCurrentData(data);
  }, [timeRange]);

  const getChartData = () => {
    return currentData.map(item => ({
      month: `${item.month} ${item.year}`,
      value: chartType === 'interviews' ? item.data.interviewsCompleted :
              chartType === 'aptitude' ? item.data.aptitudeTests :
              chartType === 'resumes' ? item.data.resumeUploads :
              item.data.averageScore
    }));
  };

  const getMaxValue = () => {
    const data = getChartData();
    return Math.max(...data.map(d => d.value));
  };

  const getChartColor = () => {
    switch (chartType) {
      case 'interviews':
        return 'bg-gradient-primary';
      case 'aptitude':
        return 'bg-gradient-success';
      case 'resumes':
        return 'bg-gradient-warning';
      case 'scores':
        return 'bg-gradient-to-r from-purple-500 to-pink-500';
      default:
        return 'bg-gradient-primary';
    }
  };

  const getChartTitle = () => {
    switch (chartType) {
      case 'interviews':
        return 'Interview Sessions';
      case 'aptitude':
        return 'Aptitude Tests';
      case 'resumes':
        return 'Resume Uploads';
      case 'scores':
        return 'Average Scores';
      default:
        return 'Activity';
    }
  };

  const getChartIcon = () => {
    switch (chartType) {
      case 'interviews':
        return <Target className="w-4 h-4" />;
      case 'aptitude':
        return <BarChart3 className="w-4 h-4" />;
      case 'resumes':
        return <Users className="w-4 h-4" />;
      case 'scores':
        return <TrendingUp className="w-4 h-4" />;
      default:
        return <BarChart3 className="w-4 h-4" />;
    }
  };

  const chartData = getChartData();
  const maxValue = getMaxValue();

  return (
    <Card className={`p-6 bg-gradient-card shadow-card hover:shadow-card-hover transition-smooth ${className}`}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">User Activity Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Track your progress over the last 2 years
              </p>
            </div>
          </div>
          <Badge variant="outline" className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {timeRange === '6months' ? '6 Months' : timeRange === '1year' ? '1 Year' : '2 Years'}
          </Badge>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          {/* Time Range Selector */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Time Range:</span>
            <div className="flex gap-1">
              {[
                { key: '6months', label: '6M' },
                { key: '1year', label: '1Y' },
                { key: '2years', label: '2Y' }
              ].map(({ key, label }) => (
                <Button
                  key={key}
                  variant={timeRange === key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange(key as '6months' | '1year' | '2years')}
                  className="h-8"
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          {/* Chart Type Selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Metric:</span>
            <div className="flex gap-1">
              {[
                { key: 'interviews', label: 'Interviews', icon: <Target className="w-3 h-3" /> },
                { key: 'aptitude', label: 'Aptitude', icon: <BarChart3 className="w-3 h-3" /> },
                { key: 'resumes', label: 'Resumes', icon: <Users className="w-3 h-3" /> },
                { key: 'scores', label: 'Scores', icon: <TrendingUp className="w-3 h-3" /> }
              ].map(({ key, label, icon }) => (
                <Button
                  key={key}
                  variant={chartType === key ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setChartType(key as 'interviews' | 'aptitude' | 'resumes' | 'scores')}
                  className="h-8 flex items-center gap-1"
                >
                  {icon}
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getChartIcon()}
              <span className="font-semibold">{getChartTitle()}</span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">
                {chartData.reduce((sum, item) => sum + item.value, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total {getChartTitle().toLowerCase()}</div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="space-y-3">
            {chartData.map((item, index) => {
              const height = (item.value / maxValue) * 200;
              const isRecent = index >= chartData.length - 3;
              
              return (
                <div key={item.month} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.month}</span>
                    <span className="text-muted-foreground">{item.value}</span>
                  </div>
                  <div className="relative">
                    <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <div
                        className={`h-full ${getChartColor()} rounded-lg transition-all duration-500 ${
                          isRecent ? 'shadow-lg' : ''
                        }`}
                        style={{ width: `${(item.value / maxValue) * 100}%` }}
                      />
                    </div>
                    {isRecent && (
                      <div className="absolute -top-1 -right-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{summary.totalInterviews}</div>
            <div className="text-sm text-muted-foreground">Total Interviews</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{summary.totalAptitudeTests}</div>
            <div className="text-sm text-muted-foreground">Aptitude Tests</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{summary.totalResumeUploads}</div>
            <div className="text-sm text-muted-foreground">Resume Uploads</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{summary.averageScore}%</div>
            <div className="text-sm text-muted-foreground">Avg Score</div>
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <TrendingUp className="w-4 h-4 text-green-600" />
          <span className="text-sm font-medium text-green-700">
            +{summary.averageImprovement}% improvement over time
          </span>
        </div>
      </div>
    </Card>
  );
};

export default AnalyticsChart;
