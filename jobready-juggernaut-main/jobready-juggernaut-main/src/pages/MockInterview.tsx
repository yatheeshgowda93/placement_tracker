/* Guide was previously injected here by accident — removed to fix JSX structure. The Guide tab is defined later in the TabsContent list. */
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScheduleInterviewDialog } from "@/components/interview/ScheduleInterviewDialog";
import { InterviewSession } from "@/components/interview/InterviewSession";
import { InterviewReport } from "@/components/interview/InterviewReport";
import { InterviewQuestion } from "@/types/interview";
import {
  Calendar,
  Play,
  BookOpen,
  TrendingUp,
  Video,
  MessageSquare,
  Code,
  Users,
  Clock,
  Award,
  CheckCircle2,
  Search,
  Filter,
  BarChart3,
  Lightbulb,
  Target,
  Download,
  Share2,
  Settings
} from "lucide-react";
import { toast } from "sonner";
import {
  getAllQuestions,
  getQuestionsByCategory,
  technicalQuestions,
  behavioralQuestions,
  hrQuestions,
  codingQuestions,
} from "@/data/interviewQuestions";
import { getActivitySessions as getStoredActivitySessions, addActivitySession, ActivitySession } from '@/data/userActivity';

type ViewMode = "dashboard" | "session" | "report";

export const MockInterviewHub = () => {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("dashboard");
  const [selectedQuestions, setSelectedQuestions] = useState<InterviewQuestion[]>([]);
  interface PerformanceReport {
    totalQuestions: number;
    answeredQuestions: number;
    timeSpent: number;
    completionRate: number;
    overallScore?: number;
    strengths?: string[];
    improvements?: string[];
  }

  const [performance, setPerformance] = useState<PerformanceReport | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activitySessions, setActivitySessions] = useState<any[]>([]);

  // Load persisted sessions on mount
  useEffect(() => {
    const currentUser = localStorage.getItem('user');
    const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
    const sessions = getStoredActivitySessions(currentEmail);
    setActivitySessions(sessions);
  }, []);

  const startQuickPractice = (category: string) => {
    let questions: InterviewQuestion[] = [];
    
    switch (category) {
      case "technical":
        questions = technicalQuestions;
        break;
      case "behavioral":
        questions = behavioralQuestions;
        break;
      case "hr":
        questions = hrQuestions;
        break;
      case "coding":
        questions = codingQuestions;
        break;
      default:
        questions = getAllQuestions().slice(0, 5);
    }

    setSelectedQuestions(questions);
    setViewMode("session");
    toast.success("Session Started!", {
      description: `Starting ${category} interview practice`,
    });
  };

  const handleSessionComplete = (perf: PerformanceReport) => {
    setPerformance(perf);
    setViewMode("report");

    // Create a session record and save it
    const currentUser = localStorage.getItem('user');
    const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
    // Create a synthetic score based on performance completion rate and average
    const score = Math.round(perf.completionRate || 0);
    const sessionRecord: ActivitySession = {
      id: `session-${Date.now()}`,
      type: 'interview',
      score,
      timeSpent: perf.timeSpent,
      date: new Date().toISOString(),
      difficulty: 'medium'
    };
    addActivitySession(sessionRecord, currentEmail);
    // refresh local history
  const sessions = getStoredActivitySessions(currentEmail);
    setActivitySessions(sessions);
  };

  const handleCloseReport = () => {
    setViewMode("dashboard");
    setPerformance(null);
    setSelectedQuestions([]);
  };

  if (viewMode === "session" && selectedQuestions.length > 0) {
    return (
      <div className="min-h-screen bg-gradient-main p-4">
        <div className="container mx-auto max-w-4xl">
          <InterviewSession
            questions={selectedQuestions}
            onComplete={handleSessionComplete}
          />
        </div>
      </div>
    );
  }

  if (viewMode === "report" && performance) {
    return (
      <div className="min-h-screen bg-gradient-main p-4">
        <div className="container mx-auto max-w-4xl">
          <InterviewReport
            performance={performance}
            onClose={handleCloseReport}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-main">
      {/* Header */}
      <header className="border-b bg-gradient-glass backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Mock Interview Hub</h1>
                <p className="text-xs text-muted-foreground">Practice • Perfect • Succeed</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="hover-scale"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="hover-scale"
              >
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 bg-gradient-success">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80">Completed</p>
                <p className="text-3xl font-bold text-white">24</p>
              </div>
              <CheckCircle2 className="w-8 h-8 text-white/80" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-primary">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80">Scheduled</p>
                <p className="text-3xl font-bold text-white">5</p>
              </div>
              <Calendar className="w-8 h-8 text-white/80" />
            </div>
          </Card>

          <Card className="p-4 bg-gradient-warning">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/80">Avg Score</p>
                <p className="text-3xl font-bold text-white">78%</p>
              </div>
              <Award className="w-8 h-8 text-white/80" />
            </div>
          </Card>

          <Card className="p-4 bg-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Practice Hours</p>
                <p className="text-3xl font-bold">42</p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 mb-8 bg-gradient-card">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            Quick Start Practice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { type: "technical", label: "Technical Round", icon: Code, color: "primary" },
              { type: "behavioral", label: "Behavioral", icon: MessageSquare, color: "secondary" },
              { type: "hr", label: "HR Round", icon: Users, color: "success" },
              { type: "coding", label: "Coding Test", icon: BookOpen, color: "warning" },
            ].map((item) => (
              <Card
                key={item.type}
                className="p-4 cursor-pointer hover:shadow-card-hover transition-all hover-scale"
                onClick={() => startQuickPractice(item.type)}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`p-3 bg-${item.color}/10 rounded-lg`}>
                    <item.icon className={`w-6 h-6 text-${item.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.label}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Start practice session
                    </p>
                  </div>
                  <Button size="sm" className="w-full">
                    <Play className="w-4 h-4 mr-2" />
                    Start Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="questions">Question Bank</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Upcoming Interviews */}
          <TabsContent value="upcoming" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Scheduled Interviews</h3>
              <Button
                onClick={() => setScheduleOpen(true)}
                className="bg-gradient-primary hover-scale"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Schedule New
              </Button>
            </div>

            <div className="grid gap-4">
              {[
                {
                  type: "Technical",
                  // Tomorrow at 2:00 PM
                  date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1, 14, 0, 0),
                  interviewer: "Senior Developer",
                  duration: "60 min",
                },
                {
                  type: "HR Round",
                  // December 25 of current year at 10:00 AM
                  date: new Date(new Date().getFullYear(), 11, 25, 10, 0, 0),
                  interviewer: "HR Manager",
                  duration: "30 min",
                },
              ].map((interview, idx) => (
                <Card key={idx} className="p-4 hover:shadow-card-hover transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{interview.type} Interview</h4>
                        <p className="text-sm text-muted-foreground">
                          {interview.date instanceof Date
                            ? interview.date.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
                            : String(interview.date)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">{interview.interviewer}</p>
                        <p className="text-xs text-muted-foreground">{interview.duration}</p>
                      </div>
                      <Button size="sm">Join</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Question Bank */}
          <TabsContent value="questions" className="space-y-4">
            <div className="flex gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search questions..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" onClick={() => {
                const questions = getAllQuestions().slice(0, 10);
                const text = questions.map((q, i) => `${i + 1}. ${q.question}`).join('\n');
                const blob = new Blob([text], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'question-bank.txt';
                a.click();
                URL.revokeObjectURL(url);
              }}>
                Download
              </Button>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="grid gap-3">
              {getAllQuestions().slice(0, 10).map((q) => (
                <Card key={q.id} className="p-4 hover:shadow-card-hover transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="capitalize">
                          {q.category}
                        </Badge>
                        <Badge
                          className={
                            q.difficulty === "easy"
                              ? "bg-success"
                              : q.difficulty === "medium"
                              ? "bg-warning"
                              : "bg-destructive"
                          }
                        >
                          {q.difficulty}
                        </Badge>
                      </div>
                      <p className="font-medium">{q.question}</p>
                      {q.hints && q.hints.length > 0 && (
                        <p className="text-xs text-muted-foreground mt-2">
                          <Lightbulb className="w-3 h-3 inline mr-1" />
                          {q.hints.length} hints available
                        </p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        // Start a practice session with this single question
                        setSelectedQuestions([q]);
                        setViewMode("session");
                        toast.success("Practice Started", {
                          description: "Opening practice for selected question",
                        });
                      }}
                    >
                      Practice
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* History */}
          <TabsContent value="history" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Interview History</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
              <div className="grid gap-4">
                {activitySessions.length === 0 && (
                  <p className="text-sm text-muted-foreground">No interview history yet. Complete a practice session to see it here.</p>
                )}
                {activitySessions.map((item, idx) => (
                  <Card key={item.id || idx} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-muted rounded-lg">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{(item.type || 'Interview').replace(/^./, s => s.toUpperCase())} Session</h4>
                          <p className="text-sm text-muted-foreground">{new Date(item.date).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold">{item.score}%</p>
                          <p className="text-xs text-muted-foreground">{item.score >= 80 ? 'Excellent' : item.score >= 60 ? 'Good' : 'Fair'}</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => {
                          // open report modal or navigate to report view
                          setPerformance({
                            totalQuestions: 0,
                            answeredQuestions: 0,
                            timeSpent: item.timeSpent || 0,
                            completionRate: 100,
                            overallScore: item.score
                          });
                          setViewMode('report');
                        }}>
                          View Report
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
          </TabsContent>

          {/* Resources */}
          <TabsContent value="resources" className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Learning Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  id: 'interviewGuide',
                  title: "Interview Preparation Guide",
                  description: "Comprehensive guide for all interview types",
                  type: "PDF",
                },
                {
                  id: 'commonQuestions',
                  title: "Common Interview Questions",
                  description: "Top 100 frequently asked questions",
                  type: "Document",
                },
                {
                  id: 'bodyLanguage',
                  title: "Body Language Tips",
                  description: "Non-verbal communication mastery",
                  type: "Video",
                },
                {
                  id: 'starTemplate',
                  title: "STAR Method Template",
                  description: "Framework for behavioral questions",
                  type: "Template",
                },
              ].map((resource, idx) => (
                <Card key={idx} className="p-4 hover:shadow-card-hover transition-all cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{resource.title}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {resource.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {resource.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={async () => {
                          try {
                            const { learningResources } = await import('@/data/learningResources');
                            const content = learningResources[resource.id as keyof typeof learningResources].content;
                            // Dynamically import jspdf to avoid adding to initial bundle
                            const { jsPDF } = await import('jspdf');
                            const doc = new jsPDF({ unit: 'pt', format: 'letter' });
                            const left = 40;
                            const top = 40;
                            const lineHeight = 14;
                            // Simple text wrapping
                            const lines = doc.splitTextToSize(content, 520);
                            doc.text(lines, left, top);
                            const fileName = `${resource.title.toLowerCase().replace(/\s+/g, '-')}.pdf`;
                            doc.save(fileName);
                            toast.success("Download Started", {
                              description: `Downloading ${resource.title} as PDF...`
                            });
                          } catch (e) {
                            console.error('PDF generation failed, falling back to MD download', e);
                            // Fallback to markdown download
                            import('@/data/learningResources').then(({ learningResources }) => {
                              const content = learningResources[resource.id as keyof typeof learningResources].content;
                              const blob = new Blob([content], { type: 'text/markdown' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = `${resource.title.toLowerCase().replace(/\s+/g, '-')}.md`;
                              a.click();
                              URL.revokeObjectURL(url);
                              toast.success("Download Started", {
                                description: `Downloading ${resource.title}...`
                              });
                            });
                          }
                        }}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );

};

export default MockInterviewHub;
