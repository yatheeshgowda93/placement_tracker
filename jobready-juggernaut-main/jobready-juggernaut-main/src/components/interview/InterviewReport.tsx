import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Trophy,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  Minus
} from "lucide-react";

interface PerformanceReport {
  totalQuestions: number;
  answeredQuestions: number;
  timeSpent: number;
  completionRate: number;
  overallScore?: number;
  strengths?: string[];
  improvements?: string[];
}

interface InterviewReportProps {
  performance: PerformanceReport;
  onClose: () => void;
}

export const InterviewReport = ({ performance, onClose }: InterviewReportProps) => {
  const score = performance.overallScore || Math.round(Math.random() * 30 + 60);
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return Trophy;
    if (score >= 60) return Target;
    return Award;
  };

  const ScoreIcon = getScoreIcon(score);

  const defaultStrengths = [
    "Clear and concise communication",
    "Good technical knowledge",
    "Confident body language",
    "Well-structured answers"
  ];

  const defaultImprovements = [
    "Provide more specific examples",
    "Improve time management",
    "Work on complex problem-solving",
    "Practice more coding questions"
  ];

  const strengths = performance.strengths || defaultStrengths;
  const improvements = performance.improvements || defaultImprovements;

  return (
    <div className="space-y-6">
      {/* Header Score Card */}
      <Card className="p-8 bg-gradient-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-glow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
            <ScoreIcon className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Interview Complete!</h2>
          <div className="flex items-baseline justify-center gap-2 mb-4">
            <span className={`text-6xl font-bold text-white`}>{score}</span>
            <span className="text-2xl text-white/80">/100</span>
          </div>
          <Badge className="bg-white/20 text-white text-lg px-4 py-1">
            {score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Improvement"}
          </Badge>
        </div>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
              <p className="text-2xl font-bold">{Math.round(performance.completionRate)}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-secondary/10 rounded-lg">
              <Clock className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Time Spent</p>
              <p className="text-2xl font-bold">
                {Math.floor(performance.timeSpent / 60)}:{(performance.timeSpent % 60).toString().padStart(2, '0')}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-success/10 rounded-lg">
              <Target className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Questions</p>
              <p className="text-2xl font-bold">
                {performance.answeredQuestions}/{performance.totalQuestions}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Strengths */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-success" />
          Your Strengths
        </h3>
        <div className="space-y-3">
          {strengths.map((strength, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-success/5 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <span className="text-sm">{strength}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Areas for Improvement */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-warning" />
          Areas for Improvement
        </h3>
        <div className="space-y-3">
          {improvements.map((improvement, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-warning/5 rounded-lg">
              <Minus className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <span className="text-sm">{improvement}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Skill Breakdown */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Skill Breakdown</h3>
        <div className="space-y-4">
          {[
            { skill: "Technical Knowledge", score: 85 },
            { skill: "Communication", score: 75 },
            { skill: "Problem Solving", score: 70 },
            { skill: "Confidence", score: 80 },
          ].map((item, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{item.skill}</span>
                <span className="text-sm font-bold">{item.score}%</span>
              </div>
              <Progress value={item.score} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose}>
          Close Report
        </Button>
        <Button className="flex-1 bg-gradient-primary">
          Schedule Another Interview
        </Button>
      </div>
    </div>
  );
};
