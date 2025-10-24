import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MetricCard } from "@/components/MetricCard";
import { ReadinessScore } from "@/components/ReadinessScore";
import { ImprovementArea } from "@/components/ImprovementArea";
import { CareerRecommendation } from "@/components/CareerRecommendation";
import UploadResume from "@/components/UploadResume";
import Certifications from "@/components/Certifications"; // New import
import Projects from "@/components/Projects"; // New import
import CompactAnalyticsChart from "@/components/CompactAnalyticsChart";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Code, 
  MessageSquare, 
  FileText, 
  Award,
  Target,
  TrendingUp,
  RefreshCw,
  Download,
  Settings,
  Search,
  Filter,
  MapPin,
  Building,
  Users,
  Star,
  LogOut,
  Upload
} from "lucide-react";
import { toast } from "sonner";
import heroDashboard from "@/assets/hero-dashboard.jpg";
import { softwareEngineeringCompanies, searchCompanies, getTopRatedCompanies, getHiringCompanies } from "@/data/companies";
import { aptitudeQuestions, getMixedQuestions } from "@/data/aptitudeQuestions";
import { getPerformanceMetrics, addActivitySession } from "@/data/userActivity";

const Index = () => {
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [user, setUser] = useState<{name?: string; email: string; loginTime: string} | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [companySearch, setCompanySearch] = useState("");
  const [filteredCompanies, setFilteredCompanies] = useState(softwareEngineeringCompanies.slice(0, 10));
  const [currentPage, setCurrentPage] = useState(1);
  const companiesPerPage = 10;
  const currentUser = localStorage.getItem('user');
  const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
  const [performanceMetrics, setPerformanceMetrics] = useState(getPerformanceMetrics(currentEmail));

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

      // Load last resume analysis if available
    try {
      const lastAnalysis = localStorage.getItem('lastResumeAnalysis');
      if (lastAnalysis) {
        setPerformanceMetrics(getPerformanceMetrics(currentEmail)); // ensure metrics include resume impact
      }
    } catch (e) {
      // ignore
    }

    // Refresh performance metrics every 3 seconds
    const interval = setInterval(() => {
      setPerformanceMetrics(getPerformanceMetrics(currentEmail));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (companySearch) {
      const results = searchCompanies(companySearch);
      setFilteredCompanies(results.slice(0, companiesPerPage));
    } else {
      setFilteredCompanies(softwareEngineeringCompanies.slice(0, companiesPerPage));
    }
    setCurrentPage(1);
  }, [companySearch]);

  const handleRefresh = () => {
    setRefreshing(true);
    toast.info("Refreshing your dashboard...", {
      description: "Fetching latest data from all sources",
    });
    
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Dashboard updated!", {
        description: "All metrics have been refreshed",
      });
    }, 2000);
  };

  const handleDownloadReport = () => {
    toast.success("Generating report...", {
      description: "Your placement readiness report will be downloaded shortly",
    });
  };

  const handleSettings = () => {
    toast.info("Settings", {
      description: "Configure your dashboard preferences",
    });
  };

  const handlePracticeStart = () => {
    toast.success("Practice Module Launched!", {
      description: "Starting aptitude practice sessions with adaptive difficulty",
    });
  };

  const handleScheduleInterview = () => {
    // Add activity session when user starts interview
    const currentUser = localStorage.getItem('user');
    const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
    addActivitySession({
      id: `interview-${Date.now()}`,
      type: 'interview',
      score: Math.floor(Math.random() * 25) + 65, // 65-90 score
      timeSpent: 30, // 30 minutes
      date: new Date().toISOString(),
      difficulty: 'medium'
    }, currentEmail);
    
    navigate("/mock-interview");
    toast.success("Opening Mock Interview Hub", {
      description: "Access all interview features and scheduling",
    });
  };

  const handleBrowseCourses = () => {
    toast.info("Course Catalog", {
      description: "Exploring recommended certifications for your profile",
    });
  };

  const handleAddProject = () => {
    toast.info("Add New Project", {
      description: "Fill in your project details to boost your portfolio",
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const handleAptitudePractice = () => {
    // Add activity session when user starts practice
    const currentUser = localStorage.getItem('user');
    const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
    addActivitySession({
      id: `aptitude-${Date.now()}`,
      type: 'aptitude',
      score: Math.floor(Math.random() * 30) + 60, // 60-90 score
      timeSpent: 15, // 15 minutes
      date: new Date().toISOString(),
      difficulty: 'medium'
    }, currentEmail);
    
    navigate("/aptitude-practice");
    toast.success("Opening Aptitude Practice", {
      description: "Starting your aptitude practice session"
    });
  };

  const loadMoreCompanies = () => {
    const startIndex = currentPage * companiesPerPage;
    const endIndex = startIndex + companiesPerPage;
    const moreCompanies = softwareEngineeringCompanies.slice(startIndex, endIndex);
    setFilteredCompanies(prev => [...prev, ...moreCompanies]);
    setCurrentPage(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-main">
      {/* Header */}
      <header className="border-b bg-gradient-glass backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Ready to Recruit</h1>
                <p className="text-xs text-muted-foreground">Your Placement Success Partner</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {user && (
                <div className="flex items-center gap-2 mr-4">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {user.name?.charAt(0) || user.email?.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{user.name || user.email}</span>
                </div>
              )}
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRefresh}
                disabled={refreshing}
                className="hover-scale"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleDownloadReport}
                className="hover-scale"
              >
                <Download className="w-4 h-4 mr-2" />
                Report
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleSettings}
                className="hover-scale"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleLogout}
                className="hover-scale text-red-500 hover:text-red-700"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-primary py-12">
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroDashboard})` }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in">
              Track Your Placement Journey
            </h2>
            <p className="text-lg text-white/90 animate-fade-in">
              Monitor your progress, identify improvement areas, and get personalized career recommendations
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="companies">Companies</TabsTrigger>
              <TabsTrigger value="resume">Resume</TabsTrigger>
              <TabsTrigger value="certifications">Certifications</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="practice">Practice</TabsTrigger>
            </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6 bg-gradient-section p-6 rounded-lg">
            {/* Readiness Score */}
            <div className="mb-8">
              <ReadinessScore score={performanceMetrics.resumeStrength} />
            </div>

            {/* Compact Analytics Chart */}
            <div className="mb-8 flex justify-center">
              <CompactAnalyticsChart className="hover-lift animate-float" />
            </div>

            {/* Latest Resume Analysis Preview */}
            <div className="mb-6">
              <Card className="p-4 bg-gradient-card">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold">Latest Resume Analysis</h4>
                    <p className="text-sm text-muted-foreground">Quick view of your most recent resume strength</p>
                  </div>
                  <div>
                    <Button onClick={() => setActiveTab('resume')} className="bg-gradient-primary">
                      View Resumes
                    </Button>
                  </div>
                </div>
                <div className="mt-4">
                  {(() => {
                    const item = localStorage.getItem('lastResumeAnalysis');
                    if (!item) {
                      return <p className="text-sm text-muted-foreground">No resume analyzed yet. Upload a resume to get instant feedback.</p>;
                    }

                    try {
                      const analysis = JSON.parse(item);
                      return (
                        <div className="flex items-center gap-6">
                          <div className="text-3xl font-bold text-primary">{analysis.score}%</div>
                          <div className="text-sm text-muted-foreground">
                            <div className="font-medium">Detected Skills: {analysis.skills?.slice(0,3).join(', ')}</div>
                            <div>Strengths: {analysis.strengths?.slice(0,2).join(', ')}</div>
                          </div>
                        </div>
                      );
                    } catch (e) {
                      return <p className="text-sm text-muted-foreground">Unable to read last analysis</p>;
                    }
                  })()}
                </div>
              </Card>
            </div>

            {/* Key Metrics Grid */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                Your Performance Metrics
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="hover-lift animate-float">
                  <MetricCard
                    title="Resume Strength"
                    value={performanceMetrics.resumeStrength}
                    icon={FileText}
                    variant={performanceMetrics.resumeStrength >= 70 ? "success" : performanceMetrics.resumeStrength >= 40 ? "warning" : "default"}
                    description={performanceMetrics.resumeStrength >= 70 ? "Strong profile with good projects" : performanceMetrics.resumeStrength >= 40 ? "Good progress, keep uploading" : "Start by uploading your resume"}
                  />
                </div>
                <div className="hover-lift animate-float" style={{ animationDelay: '0.5s' }}>
                  <MetricCard
                    title="Aptitude Score"
                    value={performanceMetrics.aptitudeScore}
                    icon={BookOpen}
                    variant={performanceMetrics.aptitudeScore >= 70 ? "success" : performanceMetrics.aptitudeScore >= 40 ? "warning" : "default"}
                    description={performanceMetrics.aptitudeScore >= 70 ? "Excellent reasoning skills" : performanceMetrics.aptitudeScore >= 40 ? "Good progress, keep practicing" : "Start aptitude practice"}
                  />
                </div>
                <div className="hover-lift animate-float" style={{ animationDelay: '1s' }}>
                  <MetricCard
                    title="Coding Tests"
                    value={performanceMetrics.codingTests}
                    icon={Code}
                    variant={performanceMetrics.codingTests >= 70 ? "success" : performanceMetrics.codingTests >= 40 ? "warning" : "default"}
                    description={performanceMetrics.codingTests >= 70 ? "Strong problem-solving skills" : performanceMetrics.codingTests >= 40 ? "Good progress, keep coding" : "Start coding challenges"}
                  />
                </div>
                <div className="hover-lift animate-float" style={{ animationDelay: '1.5s' }}>
                  <MetricCard
                    title="Interview Prep"
                    value={performanceMetrics.interviewPrep}
                    icon={MessageSquare}
                    variant={performanceMetrics.interviewPrep >= 70 ? "success" : performanceMetrics.interviewPrep >= 40 ? "warning" : "default"}
                    description={performanceMetrics.interviewPrep >= 70 ? "Ready for interviews" : performanceMetrics.interviewPrep >= 40 ? "Good progress, keep practicing" : "Start mock interviews"}
                  />
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Career Recommendations */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Award className="w-6 h-6 text-primary" />
                  Recommended Opportunities
                </h3>
                <div className="space-y-4">
                  <CareerRecommendation
                    role="Frontend Developer"
                    company="TechCorp Solutions"
                    matchScore={92}
                    skills={["React", "TypeScript", "Tailwind CSS"]}
                    salary="₹6-8 LPA"
                    location="Bangalore, India"
                    type="Full-time"
                  />
                  <CareerRecommendation
                    role="Full Stack Developer"
                    company="Innovation Labs"
                    matchScore={85}
                    skills={["Node.js", "React", "MongoDB"]}
                    salary="₹7-10 LPA"
                    location="Pune, India"
                    type="Full-time"
                  />
                  <CareerRecommendation
                    role="Software Engineer"
                    company="Global Tech Inc"
                    matchScore={78}
                    skills={["Java", "Spring Boot", "MySQL"]}
                    salary="₹5-7 LPA"
                    location="Hyderabad, India"
                    type="Full-time"
                  />
                </div>
              </div>

              {/* Areas to Improve */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Focus Areas</h3>
                <div className="space-y-3">
                  <ImprovementArea
                    title="Practice Aptitude"
                    description="Your quantitative reasoning needs work. Practice 30 mins daily."
                    priority="high"
                    actionLabel="Start Practice"
                    onAction={handleAptitudePractice}
                  />
                  <ImprovementArea
                    title="Mock Interviews"
                    description="Complete at least 5 mock interviews to build confidence."
                    priority="high"
                    actionLabel="Schedule Now"
                    onAction={handleScheduleInterview}
                  />
                  <ImprovementArea
                    title="Upload Resume"
                    description="Get AI-powered feedback on your resume."
                    priority="high"
                    actionLabel="Upload Now"
                    onAction={() => setActiveTab("resume")}
                  />
              <ImprovementArea
                title="Add Certifications"
                description="Industry certifications can boost your profile strength."
                priority="medium"
                actionLabel="Browse Courses"
                onAction={() => setActiveTab("certifications")}
              />
              <ImprovementArea
                title="Update Projects"
                description="Add 1-2 more projects showcasing recent skills."
                priority="low"
                actionLabel="Add Project"
                onAction={() => setActiveTab("projects")}
              />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Companies Tab */}
          <TabsContent value="companies" className="space-y-6 bg-gradient-section p-6 rounded-lg">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Software Engineering Companies</h3>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search companies..."
                    className="pl-10 w-64"
                    value={companySearch}
                    onChange={(e) => setCompanySearch(e.target.value)}
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {filteredCompanies.map((company) => (
                <Card key={company.id} className="p-6 hover:shadow-card-hover transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">{company.name}</h4>
                          <p className="text-sm text-muted-foreground">{company.industry}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{company.locations[0]}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm capitalize">{company.size}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm">{company.rating}</span>
                        </div>
                        {company.isHiring && (
                          <Badge className="bg-green-100 text-green-800">
                            Hiring ({company.jobOpenings} openings)
                          </Badge>
                        )}
                      </div>

                      <div className="mb-3">
                        <h5 className="font-medium mb-2">Tech Stack</h5>
                        <div className="flex flex-wrap gap-2">
                          {company.techStack.slice(0, 6).map((tech, index) => (
                            <Badge key={index} variant="secondary">
                              {tech}
                            </Badge>
                          ))}
                          {company.techStack.length > 6 && (
                            <Badge variant="outline">
                              +{company.techStack.length - 6} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">
                        {company.description}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <span className="font-medium">
                          Salary: {company.averageSalary.currency} {company.averageSalary.min.toLocaleString()} - {company.averageSalary.max.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">
                          Work Mode: {company.workMode}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="bg-gradient-primary">
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle className="text-2xl">{company.name}</DialogTitle>
                            <DialogDescription>{company.industry}</DialogDescription>
                          </DialogHeader>

                          <div className="space-y-4 py-4">
                            <div>
                              <h4 className="font-semibold mb-2">About the Company</h4>
                              <p className="text-sm text-muted-foreground">{company.description}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold mb-1">Location</h4>
                                <p className="text-sm text-muted-foreground">{company.locations?.[0]}</p>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-1">Work Mode</h4>
                                <p className="text-sm text-muted-foreground">{company.workMode}</p>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-1">Salary Range</h4>
                                <p className="text-sm text-muted-foreground">{company.averageSalary.currency} {company.averageSalary.min.toLocaleString()} - {company.averageSalary.max.toLocaleString()}</p>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-1">Match Score</h4>
                                <p className="text-sm text-success font-semibold">{company.rating}</p>
                              </div>
                            </div>

                            <div className="flex gap-2 pt-4">
                              <Button
                                onClick={() => {
                                  // record an application activity and notify the user
                                  const currentUser = localStorage.getItem('user');
                                  const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
                                  addActivitySession({
                                    id: `apply-${company.id}-${Date.now()}`,
                                    type: 'coding',
                                    score: Math.floor(Math.random() * 20) + 60,
                                    timeSpent: 5,
                                    date: new Date().toISOString(),
                                    difficulty: 'easy'
                                  }, currentEmail);
                                  toast.success('Application started', { description: `Opening application for ${company.name}` });
                                }}
                                className="flex-1 bg-gradient-primary"
                              >
                                Apply Now
                              </Button>
                              <Button variant="outline" className="flex-1">Save for Later</Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredCompanies.length < softwareEngineeringCompanies.length && (
              <div className="text-center">
                <Button onClick={loadMoreCompanies} variant="outline">
                  Load More Companies
                </Button>
              </div>
            )}
          </TabsContent>

            {/* Resume Tab */}
            <TabsContent value="resume" className="space-y-6 bg-gradient-section p-6 rounded-lg">
              <UploadResume />
            </TabsContent>

            {/* Certifications Tab */}
            <TabsContent value="certifications" className="space-y-6 bg-gradient-section p-6 rounded-lg">
              <Certifications />
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects" className="space-y-6 bg-gradient-section p-6 rounded-lg">
              <Projects />
            </TabsContent>

          {/* Practice Tab */}
          <TabsContent value="practice" className="space-y-6 bg-gradient-section p-6 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="p-6 hover:shadow-card-hover transition-all cursor-pointer" onClick={handleAptitudePractice}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Aptitude Practice</h3>
                  <p className="text-muted-foreground mb-4">
                    Practice quantitative, logical, and verbal reasoning questions
                  </p>
                  <Button className="w-full" onClick={handleAptitudePractice}>Start Practice</Button>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-card-hover transition-all cursor-pointer" onClick={handleScheduleInterview}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Mock Interviews</h3>
                  <p className="text-muted-foreground mb-4">
                    Practice technical, behavioral, and HR interview questions
                  </p>
                  <Button className="w-full" onClick={handleScheduleInterview}>Start Interview</Button>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-card-hover transition-all cursor-pointer" onClick={() => navigate("/coding-challenges") }>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-warning rounded-full flex items-center justify-center mx-auto mb-4">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Coding Challenges</h3>
                  <p className="text-muted-foreground mb-4">
                    Solve algorithmic problems and coding challenges
                  </p>
                  <Button className="w-full" onClick={() => navigate("/coding-challenges")}>Start Coding</Button>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
