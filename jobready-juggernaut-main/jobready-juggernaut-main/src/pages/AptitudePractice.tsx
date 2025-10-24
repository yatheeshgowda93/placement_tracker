import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Play,
  Pause,
  Lightbulb,
  Target,
  BookOpen
} from "lucide-react";
import { toast } from "sonner";
import { aptitudeQuestions, getQuestionsByCategory, getQuestionsByDifficulty, getMixedQuestions } from "@/data/aptitudeQuestions";

interface AptitudeSession {
  questions: typeof aptitudeQuestions;
  currentQuestionIndex: number;
  answers: Record<number, number>;
  timeSpent: number;
  startTime: Date;
  isCompleted: boolean;
  score: number;
}

const AptitudePractice = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<AptitudeSession | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("mixed");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("mixed");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isPaused, setIsPaused] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    if (session && !isPaused) {
      const timer = setInterval(() => {
        setSession(prev => prev ? {
          ...prev,
          timeSpent: prev.timeSpent + 1
        } : null);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [session, isPaused]);

  const startSession = () => {
    let questions = aptitudeQuestions;
    
    if (selectedCategory !== "mixed") {
      questions = getQuestionsByCategory(selectedCategory as "quantitative" | "logical" | "verbal" | "technical" | "general");
    }
    
    if (selectedDifficulty !== "mixed") {
      questions = questions.filter(q => q.difficulty === selectedDifficulty);
    }
    
    // Shuffle and take the requested number
    const shuffled = questions.sort(() => 0.5 - Math.random()).slice(0, questionCount);
    
    const newSession: AptitudeSession = {
      questions: shuffled,
      currentQuestionIndex: 0,
      answers: {},
      timeSpent: 0,
      startTime: new Date(),
      isCompleted: false,
      score: 0
    };
    
    setSession(newSession);
    setShowResults(false);
    console.log('Aptitude session started', { questionCount, selectedCategory, selectedDifficulty });
    toast.success("Aptitude practice started!", {
      description: `Starting with ${questionCount} questions`
    });
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (!session) return;
    
    setSession(prev => prev ? {
      ...prev,
      answers: {
        ...prev.answers,
        [prev.currentQuestionIndex]: answerIndex
      }
    } : null);
  };

  const handleNext = () => {
    if (!session) return;
    
    if (session.currentQuestionIndex < session.questions.length - 1) {
      setSession(prev => prev ? {
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      } : null);
      setShowHints(false);
      console.log('Moved to next question', session.currentQuestionIndex + 1);
    } else {
      console.log('Last question reached, starting completion');
      toast('Completing test...', { duration: 2000 });
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (!session || session.currentQuestionIndex === 0) return;
    
    setSession(prev => prev ? {
      ...prev,
      currentQuestionIndex: prev.currentQuestionIndex - 1
    } : null);
    setShowHints(false);
    console.log('Moved to previous question', session.currentQuestionIndex - 1);
  };

  const handleToggleHints = () => {
    setShowHints(prev => !prev);
    console.log('Toggled hints ->', !showHints);
    toast((!showHints) ? 'Hints shown' : 'Hints hidden');
  };

  const handlePauseToggle = () => {
    setIsPaused(prev => !prev);
    console.log('Toggled pause ->', !isPaused);
    toast((!isPaused) ? 'Paused' : 'Resumed');
  };

  const handleComplete = () => {
    if (!session) return;
    if (isCompleting) return;
    setIsCompleting(true);
    console.log('handleComplete called');

    try {
      let correctAnswers = 0;
    session.questions.forEach((question, index) => {
      const userAnswer = session.answers[index];
      if (userAnswer === question.correctAnswer) {
        correctAnswers++;
      }
    });
    
    // Calculate weighted score based on difficulty and time spent
    let totalPossiblePoints = 0;
    let earnedPoints = 0;
    
    session.questions.forEach((question, index) => {
      const userAnswer = session.answers[index];
      const difficultyWeight = 
        question.difficulty === 'hard' ? 1.5 :
        question.difficulty === 'medium' ? 1.2 : 1.0;
      
      const possiblePoints = 100 * difficultyWeight;
      totalPossiblePoints += possiblePoints;
      
      if (userAnswer === question.correctAnswer) {
        // Time bonus: If answered within optimal time, get full points
        const timePerQuestion = session.timeSpent / session.questions.length;
        const timeBonus = Math.max(0.7, Math.min(1, 120 / timePerQuestion)); // 120 seconds considered optimal
        earnedPoints += possiblePoints * timeBonus;
      }
    });
    
    let score = Math.round((earnedPoints / totalPossiblePoints) * 100);

    setSession(prev => prev ? {
      ...prev,
      isCompleted: true,
      score
    } : null);

    // Get current user's email
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const userEmail = userData.email;

  if (userEmail) {
      // Update user's activity data
      const activityKey = `userActivity:${userEmail}`;
      const storedActivity = localStorage.getItem(activityKey);
      const currentActivity = storedActivity ? JSON.parse(storedActivity) : {
        aptitudeTests: 0,
        aptitudeScore: 0,
        totalSessions: 0,
        averageScore: 0,
        lastActivity: new Date().toISOString(),
        scores: [],
        categoryScores: {
          quantitative: 0,
          logical: 0,
          verbal: 0,
          technical: 0,
          general: 0
        },
        difficultyScores: {
          easy: 0,
          medium: 0,
          hard: 0
        }
      };

      // Calculate category-wise scores
      const categoryScores: Record<string, { total: number; count: number }> = {};
      const difficultyScores: Record<string, { total: number; count: number }> = {};
      
      session.questions.forEach((question, index) => {
        const isCorrect = session.answers[index] === question.correctAnswer;
        const points = isCorrect ? 100 : 0;
        
        // Update category scores
        if (!categoryScores[question.category]) {
          categoryScores[question.category] = { total: 0, count: 0 };
        }
        categoryScores[question.category].total += points;
        categoryScores[question.category].count++;
        
        // Update difficulty scores
        if (!difficultyScores[question.difficulty]) {
          difficultyScores[question.difficulty] = { total: 0, count: 0 };
        }
        difficultyScores[question.difficulty].total += points;
        difficultyScores[question.difficulty].count++;
      });

      // Calculate new averages including latest test
      const newActivity = {
        ...currentActivity,
        aptitudeTests: currentActivity.aptitudeTests + 1,
        totalSessions: currentActivity.totalSessions + 1,
        lastActivity: new Date().toISOString(),
        scores: [...(currentActivity.scores || []), score].slice(-5), // Keep last 5 scores
        categoryScores: {
          quantitative: updateAverage(currentActivity.categoryScores.quantitative, categoryScores.quantitative),
          logical: updateAverage(currentActivity.categoryScores.logical, categoryScores.logical),
          verbal: updateAverage(currentActivity.categoryScores.verbal, categoryScores.verbal),
          technical: updateAverage(currentActivity.categoryScores.technical, categoryScores.technical),
          general: updateAverage(currentActivity.categoryScores.general, categoryScores.general)
        },
        difficultyScores: {
          easy: updateAverage(currentActivity.difficultyScores.easy, difficultyScores.easy),
          medium: updateAverage(currentActivity.difficultyScores.medium, difficultyScores.medium),
          hard: updateAverage(currentActivity.difficultyScores.hard, difficultyScores.hard)
        }
      };
      
      // Calculate overall aptitude score with weightage
      const overallScore = Math.round(
        (newActivity.categoryScores.quantitative * 0.25) +
        (newActivity.categoryScores.logical * 0.25) +
        (newActivity.categoryScores.verbal * 0.2) +
        (newActivity.categoryScores.technical * 0.2) +
        (newActivity.categoryScores.general * 0.1)
      );
      
      newActivity.aptitudeScore = overallScore;

      // Save the new activity data
      localStorage.setItem(activityKey, JSON.stringify(newActivity));

      // Update the session score with the weighted overall score
      score = overallScore;

      // Ensure the session state reflects the final computed score
      setSession(prev => prev ? ({
        ...prev,
        isCompleted: true,
        score
      }) : null);
    }

    // Debugging: show computed values before rendering results
    console.log('Computed completion values', { earnedPoints, totalPossiblePoints, score });
    toast.info(`Computed score: ${score}%`);

    setShowResults(true);

  } catch (err) {
    console.error('Error during completion:', err);
    toast.error('Error computing results — check console');
  } finally {
    setIsCompleting(false);
    // Ensure results show even if partial failure occurred
    if (!showResults) setShowResults(true);
  }
  };

  function updateAverage(currentScore: number, newScore: { total: number; count: number }) {
    if (!newScore || newScore.count === 0) return currentScore;
    const scoreFromThisTest = Math.round(newScore.total / newScore.count);
    return currentScore === 0 ? scoreFromThisTest : Math.round((currentScore + scoreFromThisTest) / 2);
  }

  const resetSession = () => {
    setSession(null);
    setShowResults(false);
    setShowHints(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults && session) {
    const correctAnswers = session.questions.filter((question, index) => 
      session.answers[index] === question.correctAnswer
    ).length;
    
    return (
      <div className="min-h-screen bg-gradient-main p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={resetSession}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Practice
            </Button>
          </div>

          <Card className="p-8 text-center">
            <div className="space-y-6">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              
              <div>
                <h2 className="text-3xl font-bold mb-2">Practice Complete!</h2>
                <p className="text-muted-foreground">
                  You've completed {session.questions.length} aptitude questions
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-1">{session.score}%</div>
                  <div className="text-sm text-muted-foreground">Overall Score</div>
                </div>
                <div className="p-4 bg-success/5 rounded-lg">
                  <div className="text-3xl font-bold text-success mb-1">{correctAnswers}</div>
                  <div className="text-sm text-muted-foreground">Correct Answers</div>
                </div>
                <div className="p-4 bg-warning/5 rounded-lg">
                  <div className="text-3xl font-bold text-warning mb-1">{formatTime(session.timeSpent)}</div>
                  <div className="text-sm text-muted-foreground">Time Taken</div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Question Review</h3>
                <div className="space-y-3">
                  {session.questions.map((question, index) => {
                    const userAnswer = session.answers[index];
                    const isCorrect = userAnswer === question.correctAnswer;
                    
                    return (
                      <Card key={question.id} className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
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
                              <Badge variant="outline">{question.topic}</Badge>
                            </div>
                            <p className="font-medium mb-2">{question.question}</p>
                            <div className="space-y-1">
                              {question.options.map((option, optionIndex) => (
                                <div 
                                  key={optionIndex}
                                  className={`p-2 rounded text-sm ${
                                    optionIndex === question.correctAnswer 
                                      ? "bg-green-100 text-green-800" 
                                      : optionIndex === userAnswer && !isCorrect
                                      ? "bg-red-100 text-red-800"
                                      : "bg-gray-50"
                                  }`}
                                >
                                  {optionIndex === question.correctAnswer && <CheckCircle2 className="w-4 h-4 inline mr-1" />}
                                  {optionIndex === userAnswer && !isCorrect && <XCircle className="w-4 h-4 inline mr-1" />}
                                  {option}
                                </div>
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              <strong>Explanation:</strong> {question.explanation}
                            </p>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <Button onClick={resetSession} className="bg-gradient-primary">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Practice Again
                </Button>
                <Button variant="outline" onClick={() => navigate("/")}>
                  Back to Dashboard
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-main p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>

          <Card className="p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Aptitude Practice</h1>
              <p className="text-muted-foreground">
                Practice quantitative, logical, verbal, and technical reasoning questions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="space-y-3">
                <label className="text-sm font-medium">Category</label>
                <select 
                  className="w-full p-3 border rounded-lg"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="mixed">Mixed Questions</option>
                  <option value="quantitative">Quantitative</option>
                  <option value="logical">Logical Reasoning</option>
                  <option value="verbal">Verbal Reasoning</option>
                  <option value="technical">Technical</option>
                  <option value="general">General Knowledge</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Difficulty</label>
                <select 
                  className="w-full p-3 border rounded-lg"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                >
                  <option value="mixed">Mixed Difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium">Number of Questions</label>
                <select 
                  className="w-full p-3 border rounded-lg"
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                  <option value={30}>30 Questions</option>
                </select>
              </div>
            </div>

            <div className="text-center">
              <Button 
                onClick={startSession}
                className="bg-gradient-primary hover:opacity-90 px-8 py-3"
                size="lg"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Practice Session
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = session.questions[session.currentQuestionIndex];
  const progress = ((session.currentQuestionIndex + 1) / session.questions.length) * 100;
  const userAnswer = session.answers[session.currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-main p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={resetSession}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Setup
          </Button>
        </div>

        {/* Progress Header */}
        <Card className="p-6 mb-6 bg-gradient-primary">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">
                Time: {formatTime(session.timeSpent)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePauseToggle}
                className="text-white hover:bg-white/20"
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-white/90 text-sm">
              <span>Question {session.currentQuestionIndex + 1} of {session.questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2 bg-white/20" />
          </div>
        </Card>

        {/* Question Card */}
        <Card className="p-8 mb-6">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="capitalize">
                    {currentQuestion.category}
                  </Badge>
                  <Badge 
                    className={
                      currentQuestion.difficulty === "easy" 
                        ? "bg-success" 
                        : currentQuestion.difficulty === "medium" 
                        ? "bg-warning" 
                        : "bg-destructive"
                    }
                  >
                    {currentQuestion.difficulty}
                  </Badge>
                  <Badge variant="outline">{currentQuestion.topic}</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-4">{currentQuestion.question}</h3>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    userAnswer === index
                      ? "border-primary bg-primary/5"
                      : "border-gray-200 hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      userAnswer === index
                        ? "border-primary bg-primary text-white"
                        : "border-gray-300"
                    }`}>
                      {userAnswer === index && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Hints */}
            {currentQuestion.hints && currentQuestion.hints.length > 0 && (
              <div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleToggleHints}
                  className="mb-3"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  {showHints ? "Hide" : "Show"} Hints
                </Button>
                {showHints && (
                  <Card className="p-4 bg-warning/10 border-warning/20">
                    <ul className="space-y-2">
                      {currentQuestion.hints.map((hint, idx) => (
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
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={session.currentQuestionIndex === 0}
          >
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            className="bg-gradient-primary"
            disabled={userAnswer === undefined || isCompleting}
          >
            {session.currentQuestionIndex === session.questions.length - 1 ? (isCompleting ? 'Completing...' : 'Complete') : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AptitudePractice;
