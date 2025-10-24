import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target, TrendingUp, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ReadinessScoreProps {
  score: number;
}

export const ReadinessScore = ({ score }: ReadinessScoreProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Improvement";
  };

  const getRecommendations = () => {
    const recommendations = [];
    if (score < 80) {
      recommendations.push({
        title: "Boost Your Score",
        items: [
          "Complete at least 2 mock interviews per week",
          "Practice 50+ aptitude questions daily",
          "Add 2-3 strong projects to your portfolio",
          "Earn industry-recognized certifications"
        ]
      });
    }
    if (score >= 80) {
      recommendations.push({
        title: "Maintain Excellence",
        items: [
          "Stay updated with latest technologies",
          "Network with industry professionals",
          "Apply to top companies regularly",
          "Mentor junior students"
        ]
      });
    }
    return recommendations;
  };

  return (
    <Card className="p-8 shadow-card-hover bg-gradient-primary relative overflow-hidden animate-fade-in">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-glow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Placement Readiness</h2>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className="text-white hover:bg-white/20 hover-scale"
              >
                <Info className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  How to Improve Your Score
                </DialogTitle>
                <DialogDescription>
                  Your placement readiness score is calculated based on multiple factors
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <h4 className="font-semibold mb-2">Score Breakdown</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Resume Strength: 25%</li>
                    <li>• Aptitude Performance: 25%</li>
                    <li>• Coding Skills: 25%</li>
                    <li>• Interview Preparation: 25%</li>
                  </ul>
                </div>
                
                {getRecommendations().map((rec, idx) => (
                  <div key={idx}>
                    <h4 className="font-semibold mb-2">{rec.title}</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {rec.items.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>
        
        <div className="flex items-end gap-6 mb-6">
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-7xl font-bold text-white">{score}</span>
              <span className="text-3xl text-white/80">/100</span>
            </div>
            <span className={`text-lg font-semibold ${getScoreColor(score)} bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm`}>
              {getScoreLabel(score)}
            </span>
          </div>
        </div>

        <Progress value={score} className="h-3 bg-white/20 mb-4" />
        
        <p className="text-white/90 text-sm">
          Keep improving your skills and preparation to increase your placement chances
        </p>
      </div>
    </Card>
  );
};
