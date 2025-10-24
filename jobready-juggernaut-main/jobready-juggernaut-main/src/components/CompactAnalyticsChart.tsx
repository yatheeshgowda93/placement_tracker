import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  Calendar,
  Activity
} from "lucide-react";
import { getChartData, getUserActivity, getPerformanceMetrics } from "@/data/userActivity";

interface CompactAnalyticsChartProps {
  className?: string;
}

const CompactAnalyticsChart = ({ className }: CompactAnalyticsChartProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const currentUser = localStorage.getItem('user');
  const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
  const [chartData, setChartData] = useState(getChartData());
  const [userActivity, setUserActivity] = useState(getUserActivity());
  const [performanceMetrics, setPerformanceMetrics] = useState(getPerformanceMetrics(currentEmail));

  useEffect(() => {
    setIsVisible(true);
    // Refresh data every 5 seconds to show real-time updates
    const interval = setInterval(() => {
      setChartData(getChartData());
      setUserActivity(getUserActivity());
      setPerformanceMetrics(getPerformanceMetrics(currentEmail));
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <Card className={`p-4 bg-gradient-card shadow-card hover:shadow-card-hover transition-all duration-500 hover:scale-105 ${className}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-lg">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-sm">2-Year Activity</h4>
              <p className="text-xs text-muted-foreground">User Engagement</p>
            </div>
          </div>
          <Badge variant="outline" className="text-xs">
            <Calendar className="w-3 h-3 mr-1" />
            24M
          </Badge>
        </div>

        {/* Compact Chart - 5cm height, 10cm width */}
        <div 
          className="relative overflow-hidden rounded-lg"
          style={{ 
            height: '5cm', 
            width: '10cm',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          {/* 3D Chart Container */}
          <div className="absolute inset-2 flex items-end justify-between gap-1">
            {chartData.map((item, index) => {
              const height = (item.value / maxValue) * 100;
              const isRecent = index >= chartData.length - 6;
              const isHovered = hoveredBar === index;
              
              return (
                <div
                  key={`${item.month}-${item.year}`}
                  className="flex-1 flex flex-col items-center group cursor-pointer"
                  onMouseEnter={() => setHoveredBar(index)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* 3D Bar */}
                  <div 
                    className="relative w-full rounded-t-lg transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      height: `${height}%`,
                      background: isRecent 
                        ? 'linear-gradient(180deg, #8b5cf6 0%, #3b82f6 100%)'
                        : 'linear-gradient(180deg, #a855f7 0%, #6366f1 100%)',
                      boxShadow: isHovered 
                        ? '0 8px 25px rgba(139, 92, 246, 0.4), 0 0 0 1px rgba(255,255,255,0.2)'
                        : isRecent
                        ? '0 4px 15px rgba(139, 92, 246, 0.3)'
                        : '0 2px 8px rgba(139, 92, 246, 0.2)',
                      transform: isHovered ? 'translateY(-2px) scale(1.05)' : 'translateY(0)',
                      animation: isVisible ? `slideUp 0.6s ease-out ${index * 0.05}s both` : 'none'
                    }}
                  >
                    {/* 3D Top Surface */}
                    <div 
                      className="absolute inset-0 rounded-t-lg opacity-80"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)',
                        transform: 'skewY(-2deg) translateY(-1px)'
                      }}
                    />
                    
                    {/* Glow Effect */}
                    {isRecent && (
                      <div 
                        className="absolute inset-0 rounded-t-lg animate-pulse"
                        style={{
                          background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, transparent 100%)',
                          boxShadow: '0 0 20px rgba(139, 92, 246, 0.6)'
                        }}
                      />
                    )}
                  </div>
                  
                  {/* Month Label */}
                  <div className="mt-1 text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.month}
                  </div>
                  
                  {/* Value Tooltip */}
                  {isHovered && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded shadow-lg z-10">
                      <div className="font-bold">{item.value}</div>
                      <div className="text-xs opacity-80">sessions</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Grid Lines */}
          <div className="absolute inset-0 pointer-events-none">
            {[0, 25, 50, 75, 100].map((line, index) => (
              <div
                key={index}
                className="absolute w-full border-t border-white/20"
                style={{ bottom: `${line}%` }}
              />
            ))}
          </div>

          {/* Y-axis Labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-muted-foreground">
            <span>{maxValue}</span>
            <span>{Math.round(maxValue * 0.75)}</span>
            <span>{Math.round(maxValue * 0.5)}</span>
            <span>{Math.round(maxValue * 0.25)}</span>
            <span>0</span>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
            <div className="text-lg font-bold text-purple-600">{userActivity.totalSessions}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="p-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
            <div className="text-lg font-bold text-green-600">{userActivity.averageScore}%</div>
            <div className="text-xs text-muted-foreground">Avg Score</div>
          </div>
          <div className="p-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
            <div className="text-lg font-bold text-orange-600">{userActivity.streakDays}</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center justify-center gap-2 p-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg">
          <Activity className="w-4 h-4 text-green-600 animate-pulse" />
          <span className="text-sm font-medium text-green-700">
            Consistent Growth Trend
          </span>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </Card>
  );
};

export default CompactAnalyticsChart;
