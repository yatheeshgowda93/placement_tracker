import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { InterviewQuestion } from "@/types/interview";
import { 
  ChevronRight, 
  ChevronLeft, 
  Lightbulb, 
  CheckCircle2,
  Clock,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import { toast } from "sonner";

interface SessionPerformance {
  totalQuestions: number;
  timeSpent: number;
  answeredQuestions: number;
  completionRate: number;
}

interface InterviewSessionProps {
  questions: InterviewQuestion[];
  onComplete: (performance: SessionPerformance) => void;
}

export const InterviewSession = ({ questions, onComplete }: InterviewSessionProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showHints, setShowHints] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  // Timer only runs when recording and not paused
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (isRecording && !isPaused) {
      timer = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRecording, isPaused]);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowHints(false);
      toast.info("Next Question", {
        description: `Question ${currentQuestion + 2} of ${questions.length}`,
      });
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowHints(false);
    }
  };

  const handleComplete = () => {
    const performance = {
      totalQuestions: questions.length,
      timeSpent,
      answeredQuestions: Object.keys(answers).length,
      completionRate: (Object.keys(answers).length / questions.length) * 100,
    };
    
    toast.success("Interview Completed!", {
      description: "Generating your performance report...",
    });
    
    onComplete(performance);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    toast.info(isRecording ? "Recording Stopped" : "Recording Started", {
      description: isRecording ? "Your response has been saved" : "Start answering the question",
    });
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-primary">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-white" />
            <span className="text-white font-semibold">
              Time: {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePause}
              className="text-white hover:bg-white/20"
            >
              {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTimeSpent(0)}
              className="text-white hover:bg-white/20"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-white/90 text-sm">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>
      </Card>

      {/* Question Card */}
      <Card className="p-8">
        <div className="space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" className="capitalize">
                  {question.category}
                </Badge>
                <Badge 
                  className={
                    question.difficulty === "easy" 
                      ? "bg-success" 
                      : question.difficulty === "medium" 
                      ? "bg-warning" 
                      : "bg-destructive"
                  }
                >
                  {question.difficulty}
                </Badge>
              </div>
              <h3 className="text-2xl font-bold mb-4">{question.question}</h3>
            </div>
          </div>

          {/* Answer Input */}
          <div>
            <label className="block text-sm font-medium mb-2">Your Answer</label>
            <textarea
              placeholder="Type your answer here..."
              value={answers[currentQuestion] || ""}
              onChange={(e) => setAnswers(prev => ({ ...prev, [currentQuestion]: e.target.value }))}
              className="w-full min-h-[120px] p-3 border rounded-md text-sm"
            />
            <div className="flex items-center gap-2 mt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSample(!showSample)}
              >
                {showSample ? "Hide" : "Show"} Sample Answer
              </Button>
              <span className="text-xs text-muted-foreground">Your typed answer will be included in the session report.</span>
            </div>
            {showSample && question.sampleAnswer && (
              <Card className="mt-3 p-4 bg-primary/5">
                <h4 className="font-semibold mb-2">Sample Answer</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{question.sampleAnswer}</p>
              </Card>
            )}
          </div>

          {/* Recording Control */}
          <div className="flex items-center gap-3 p-4 bg-muted rounded-lg">
            <Button
              onClick={toggleRecording}
              className={isRecording ? "bg-destructive" : "bg-gradient-primary"}
            >
              {isRecording ? "Stop Recording" : "Start Recording"}
            </Button>
            {isRecording && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
                Recording in progress...
              </div>
            )}
          </div>

          {/* Hints Section */}
          {question.hints && question.hints.length > 0 && (
            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowHints(!showHints)}
                className="mb-3"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                {showHints ? "Hide" : "Show"} Hints
              </Button>
              {showHints && (
                <Card className="p-4 bg-warning/10 border-warning/20">
                  <ul className="space-y-2">
                    {question.hints.map((hint, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-warning">•</span>
                        <span>{hint}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
          )}

          {/* Evaluation Criteria */}
          {question.evaluationCriteria && (
            <Card className="p-4 bg-primary/5">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                Evaluation Points
              </h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {question.evaluationCriteria.map((criteria, idx) => (
                  <li key={idx}>• {criteria}</li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        
        <Button
          onClick={handleNext}
          className="bg-gradient-primary"
        >
          {currentQuestion === questions.length - 1 ? "Complete" : "Next"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};
