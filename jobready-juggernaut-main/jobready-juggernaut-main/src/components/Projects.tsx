import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Download,
  Eye,
  Trash2,
  RefreshCw,
  File,
  FileCheck,
  FileX,
  Code2,
  Calendar,
  ExternalLink,
  Github,
  Globe,
  Star,
  GitBranch
} from "lucide-react";
import { toast } from "sonner";
import { addActivitySession } from "@/data/userActivity";

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  startDate: string;
  endDate?: string;
  status: "uploading" | "completed" | "error" | "analyzing";
  progress: number;
  analysis?: {
    score: number;
    complexity: "beginner" | "intermediate" | "advanced" | "expert";
    skills: string[];
    strengths: string[];
    improvements: string[];
    impact: number; // 1-10 scale
  };
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
    startDate: "",
    endDate: ""
  });

  const validateProject = (project: any) => {
    if (!project.name || !project.description || !project.startDate) {
      return { isValid: false, error: "Name, description, and start date are required" };
    }
    return { isValid: true };
  };

  const simulateAnalysis = (projectId: string) => {
    const allSkills = [
      "JavaScript", "React", "Node.js", "Python", "Java", "C++", "TypeScript",
      "HTML/CSS", "SQL", "MongoDB", "AWS", "Docker", "Git", "REST APIs",
      "Machine Learning", "Data Science", "Mobile Development", "DevOps"
    ];
    
    const complexityLevels = ["beginner", "intermediate", "advanced", "expert"];
    const complexity = complexityLevels[Math.floor(Math.random() * 4)] as "beginner" | "intermediate" | "advanced" | "expert";
    
    return {
      score: Math.floor(Math.random() * 25) + 75, // 75-100 score
      complexity,
      skills: allSkills.slice(0, Math.floor(Math.random() * 8) + 4), // 4-11 skills
      strengths: [
        "Clean code structure",
        "Good documentation",
        "Modern technologies",
        "Scalable architecture",
        "User-friendly interface",
        "Performance optimization"
      ].slice(0, Math.floor(Math.random() * 3) + 2), // 2-4 strengths
      improvements: [
        "Add unit tests",
        "Improve error handling",
        "Add logging",
        "Optimize performance",
        "Add CI/CD pipeline",
        "Improve documentation"
      ].slice(0, Math.floor(Math.random() * 3) + 1), // 1-3 improvements
      impact: Math.floor(Math.random() * 5) + 6 // 6-10 impact
    };
  };

  const addProject = () => {
    const validation = validateProject(newProject);
    
    if (!validation.isValid) {
      toast.error("Validation failed", {
        description: validation.error
      });
      return;
    }

    const projectId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    
    const newProjectData: Project = {
      id: projectId,
      name: newProject.name,
      description: newProject.description,
      technologies: newProject.technologies.split(',').map(tech => tech.trim()).filter(tech => tech),
      githubUrl: newProject.githubUrl || undefined,
      liveUrl: newProject.liveUrl || undefined,
      startDate: newProject.startDate,
      endDate: newProject.endDate || undefined,
      status: "uploading",
      progress: 0
    };

    setProjects(prev => [...prev, newProjectData]);

    // Simulate analysis process
    const analysisInterval = setInterval(() => {
      setProjects(prev => prev.map(project => {
        if (project.id === projectId && project.status === "uploading") {
          const newProgress = Math.min(project.progress + Math.random() * 15, 100);
          
          if (newProgress >= 100) {
            clearInterval(analysisInterval);
            
            // Add activity session when project is analyzed
            const currentUser = localStorage.getItem('user');
            const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
            addActivitySession({
              id: `project-${projectId}`,
              type: 'resume', // Counts as resume improvement
              score: Math.floor(Math.random() * 20) + 80, // 80-100 score for projects
              timeSpent: 15, // 15 minutes for analysis
              date: new Date().toISOString(),
              difficulty: 'medium'
            }, currentEmail);
            
            toast.success("Project analyzed successfully!", {
              description: `${newProject.name} has been analyzed and added to your profile`
            });
            
            return {
              ...project,
              status: "completed",
              progress: 100,
              analysis: simulateAnalysis(projectId)
            };
          }
          
          return { ...project, progress: newProgress };
        }
        return project;
      }));
    }, 800);

    // Reset form
    setNewProject({
      name: "",
      description: "",
      technologies: "",
      githubUrl: "",
      liveUrl: "",
      startDate: "",
      endDate: ""
    });
  };

  const removeProject = (projectId: string) => {
    setProjects(prev => prev.filter(project => project.id !== projectId));
    toast.success("Project removed");
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-blue-100 text-blue-800";
      case "advanced": return "bg-purple-100 text-purple-800";
      case "expert": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getImpactStars = (impact: number) => {
    return "★".repeat(impact) + "☆".repeat(10 - impact);
  };

  return (
    <div className="space-y-6">
      {/* Add New Project */}
      <Card className="p-6 bg-gradient-card shadow-card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-primary" />
          Add New Project
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-2 block">Project Name *</label>
            <Input
              placeholder="e.g., E-commerce Web Application"
              value={newProject.name}
              onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-2 block">Description *</label>
            <Textarea
              placeholder="Describe your project, what it does, and key features..."
              value={newProject.description}
              onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Technologies Used</label>
            <Input
              placeholder="React, Node.js, MongoDB (comma separated)"
              value={newProject.technologies}
              onChange={(e) => setNewProject(prev => ({ ...prev, technologies: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">GitHub URL</label>
            <Input
              placeholder="https://github.com/username/project"
              value={newProject.githubUrl}
              onChange={(e) => setNewProject(prev => ({ ...prev, githubUrl: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Live Demo URL</label>
            <Input
              placeholder="https://your-project.com"
              value={newProject.liveUrl}
              onChange={(e) => setNewProject(prev => ({ ...prev, liveUrl: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Start Date *</label>
            <Input
              type="date"
              value={newProject.startDate}
              onChange={(e) => setNewProject(prev => ({ ...prev, startDate: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">End Date (Optional)</label>
            <Input
              type="date"
              value={newProject.endDate}
              onChange={(e) => setNewProject(prev => ({ ...prev, endDate: e.target.value }))}
            />
          </div>
        </div>
        
        <Button onClick={addProject} className="w-full">
          <Code2 className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </Card>

      {/* Projects List */}
      {projects.length > 0 && (
        <Card className="p-6 bg-gradient-card shadow-card">
          <h3 className="text-xl font-bold mb-4">Your Projects</h3>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{project.name}</h4>
                      {project.status === "completed" && project.analysis && (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Analyzed
                        </Badge>
                      )}
                      {project.status === "uploading" && (
                        <Badge className="bg-blue-100 text-blue-800">
                          <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                          Analyzing
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(project.startDate).toLocaleDateString()}
                        {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString()}`}
                      </span>
                      {project.githubUrl && (
                        <a 
                          href={project.githubUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                        >
                          <Github className="w-3 h-3" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a 
                          href={project.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-green-600 hover:text-green-800"
                        >
                          <Globe className="w-3 h-3" />
                          Live Demo
                        </a>
                      )}
                    </div>

                    {project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {project.technologies.map((tech, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {project.status === "uploading" && (
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Analyzing project...</span>
                          <span>{Math.round(project.progress)}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                    )}

                    {project.status === "completed" && project.analysis && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge className={getComplexityColor(project.analysis.complexity)}>
                            {project.analysis.complexity.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-medium">
                            Score: {project.analysis.score}%
                          </span>
                          <span className="text-sm text-muted-foreground">
                            Impact: {getImpactStars(project.analysis.impact)}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <span className="text-sm font-medium">Skills Demonstrated:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {project.analysis.skills.map((skill, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div>
                            <span className="text-sm font-medium">Strengths:</span>
                            <ul className="text-xs text-muted-foreground mt-1">
                              {project.analysis.strengths.map((strength, index) => (
                                <li key={index}>• {strength}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        {project.analysis.improvements.length > 0 && (
                          <div>
                            <span className="text-sm font-medium">Suggestions for Improvement:</span>
                            <ul className="text-xs text-muted-foreground mt-1">
                              {project.analysis.improvements.map((improvement, index) => (
                                <li key={index}>• {improvement}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeProject(project.id)}
                    className="ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Benefits Info */}
      <Alert>
        <Code2 className="h-4 w-4" />
        <AlertDescription>
          <strong>Benefits of Adding Projects:</strong> Projects boost your profile strength by 20-30 points, 
          showcase your technical skills, demonstrate problem-solving abilities, and provide concrete examples 
          of your work to potential employers. Well-documented projects with live demos are especially valuable.
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default Projects;



