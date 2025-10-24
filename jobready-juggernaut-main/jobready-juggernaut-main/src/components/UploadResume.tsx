import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
  FileX
} from "lucide-react";
import { toast } from "sonner";
import { addActivitySession } from "@/data/userActivity";

interface ResumeFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadDate: Date;
  status: "uploading" | "completed" | "error" | "analyzing";
  progress: number;
  analysis?: {
    score: number;
    suggestions: string[];
    strengths: string[];
    weaknesses: string[];
    keywords: string[];
    experience: string;
    education: string;
    skills: string[];
  };
}

const UploadResume = () => {
  const [resumes, setResumes] = useState<ResumeFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const validateFile = (file: File): { isValid: boolean; error?: string } => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain"
    ];
    
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: "Please upload a PDF, DOC, DOCX, or TXT file"
      };
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: "File size must be less than 5MB"
      };
    }

    return { isValid: true };
  };

  const simulateAnalysis = (resumeId: string): ResumeFile['analysis'] => {
    // Simulate AI analysis
    return {
      score: Math.floor(Math.random() * 30) + 70, // 70-100
      suggestions: [
        "Add more specific technical skills",
        "Include quantifiable achievements",
        "Optimize for ATS keywords",
        "Add relevant certifications"
      ],
      strengths: [
        "Clear work experience",
        "Good education background",
        "Relevant technical skills",
        "Professional formatting"
      ],
      weaknesses: [
        "Missing quantifiable metrics",
        "Limited project descriptions",
        "Could add more soft skills"
      ],
      keywords: ["React", "JavaScript", "Python", "AWS", "Git", "Agile"],
      experience: "3+ years",
      education: "Bachelor's Degree",
      skills: ["React", "JavaScript", "Python", "Node.js", "MongoDB", "Git"]
    };
  };

  const handleFileUpload = async (files: FileList) => {
    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
      const validation = validateFile(file);
      
      if (!validation.isValid) {
        toast.error("File validation failed", {
          description: validation.error
        });
        continue;
      }

      const resumeId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      
      const newResume: ResumeFile = {
        id: resumeId,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date(),
        status: "uploading",
        progress: 0
      };

      setResumes(prev => [...prev, newResume]);

      // Simulate upload progress
      const uploadInterval = setInterval(() => {
        setResumes(prev => prev.map(resume => {
          if (resume.id === resumeId) {
            const newProgress = Math.min(resume.progress + Math.random() * 20, 100);
            if (newProgress >= 100) {
              clearInterval(uploadInterval);
              return {
                ...resume,
                progress: 100,
                status: "analyzing"
              };
            }
            return { ...resume, progress: newProgress };
          }
          return resume;
        }));
      }, 200);

      // Simulate analysis after upload
      setTimeout(() => {
        const analysis = simulateAnalysis(resumeId);

        // persist latest analysis so other parts of the app can read it
        try {
          localStorage.setItem('lastResumeAnalysis', JSON.stringify(analysis));
        } catch (e) {
          // ignore storage errors on restricted environments
        }

        setResumes(prev => prev.map(resume => {
          if (resume.id === resumeId) {
            return {
              ...resume,
              status: "completed",
              analysis
            };
          }
          return resume;
        }));

        // Add activity session when resume upload completes using the analysis score
        const user = localStorage.getItem('user');
        const userEmail = user ? JSON.parse(user).email : undefined;
        addActivitySession({
          id: `resume-${resumeId}`,
          type: 'resume',
          score: analysis.score, // use the analysis score
          timeSpent: 5, // 5 minutes for upload and analysis
          date: new Date().toISOString(),
          difficulty: 'easy'
        }, userEmail);

        toast.success("Resume analyzed successfully!", {
          description: "Your resume has been processed and analyzed"
        });
      }, 3000);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
  };

  const removeResume = (resumeId: string) => {
    setResumes(prev => prev.filter(resume => resume.id !== resumeId));
    toast.info("Resume removed");
  };

  const downloadResume = (resume: ResumeFile) => {
    // In a real app, this would download the actual file
    toast.info("Download started", {
      description: `Downloading ${resume.name}`
    });
  };

  const getStatusIcon = (status: ResumeFile['status']) => {
    switch (status) {
      case "uploading":
        return <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />;
      case "analyzing":
        return <FileCheck className="w-4 h-4 text-yellow-500" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "error":
        return <FileX className="w-4 h-4 text-red-500" />;
      default:
        return <File className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: ResumeFile['status']) => {
    switch (status) {
      case "uploading":
        return "bg-blue-100 text-blue-800";
      case "analyzing":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "error":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="p-8 bg-gradient-card shadow-card hover:shadow-card-hover transition-smooth">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2">Upload Your Resume</h2>
          <p className="text-muted-foreground">
            Get instant feedback and optimization suggestions for your resume
          </p>
        </div>

        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver 
              ? "border-primary bg-primary/5" 
              : "border-muted-foreground/25 hover:border-primary/50"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">
                Drag & drop your resume here
              </h3>
              <p className="text-muted-foreground mb-4">
                or click to browse files
              </p>
            </div>

            <Button
              onClick={() => fileInputRef.current?.click()}
              className="bg-gradient-primary hover:opacity-90"
            >
              <FileText className="w-4 h-4 mr-2" />
              Choose Files
            </Button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileInputChange}
              className="hidden"
            />

            <p className="text-xs text-muted-foreground">
              Supports PDF, DOC, DOCX, TXT files up to 5MB
            </p>
          </div>
        </div>
      </Card>

      {/* Uploaded Resumes */}
      {resumes.length > 0 && (
        <Card className="p-6 bg-gradient-card shadow-card">
          <h3 className="text-xl font-bold mb-4">Your Resumes</h3>
          <div className="space-y-4">
            {resumes.map((resume) => (
              <div key={resume.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <h4 className="font-medium">{resume.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(resume.size)} • {resume.uploadDate.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(resume.status)}>
                      {getStatusIcon(resume.status)}
                      <span className="ml-1 capitalize">{resume.status}</span>
                    </Badge>
                    
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => downloadResume(resume)}
                        className="h-8 w-8"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeResume(resume.id)}
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Upload Progress */}
                {resume.status === "uploading" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{Math.round(resume.progress)}%</span>
                    </div>
                    <Progress value={resume.progress} className="h-2" />
                  </div>
                )}

                {/* Analysis Results */}
                {resume.status === "completed" && resume.analysis && (
                  <div className="space-y-4 mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Score */}
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <div className="text-3xl font-bold text-primary mb-1">
                          {resume.analysis.score}%
                        </div>
                        <div className="text-sm text-muted-foreground">Overall Score</div>
                      </div>

                        {/* Education */}
                        <div className="text-center p-4 bg-success/5 rounded-lg md:col-span-2">
                          <div className="text-lg font-semibold mb-1">
                            {resume.analysis.education}
                          </div>
                          <div className="text-sm text-muted-foreground">Education</div>
                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                      <h5 className="font-medium mb-2">Key Skills Detected</h5>
                      <div className="flex flex-wrap gap-2">
                        {resume.analysis.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Strengths */}
                    <div>
                      <h5 className="font-medium mb-2 text-green-700">Strengths</h5>
                      <ul className="space-y-1">
                        {resume.analysis.strengths.map((strength, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Suggestions */}
                    <div>
                      <h5 className="font-medium mb-2 text-blue-700">Improvement Suggestions</h5>
                      <ul className="space-y-1">
                        {resume.analysis.suggestions.map((suggestion, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4 text-blue-500" />
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6 bg-gradient-card">
        <h3 className="text-xl font-bold mb-4">Resume Optimization Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-green-700">Do's</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Use action verbs and quantifiable achievements
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Include relevant keywords from job descriptions
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Keep formatting clean and ATS-friendly
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                Tailor your resume for each application
              </li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-red-700">Don'ts</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                Use generic templates or excessive formatting
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                Include irrelevant personal information
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                Make it longer than 2 pages
              </li>
              <li className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                Use unprofessional email addresses
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default UploadResume;
