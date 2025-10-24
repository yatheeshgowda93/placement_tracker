import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  FileX,
  Award,
  Calendar,
  Building,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { addActivitySession } from "@/data/userActivity";

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
  status: "uploading" | "completed" | "error" | "verifying";
  progress: number;
  verification?: {
    verified: boolean;
    score: number;
    skills: string[];
    level: "beginner" | "intermediate" | "advanced" | "expert";
  };
}

const Certifications = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [newCertification, setNewCertification] = useState({
    name: "",
    issuer: "",
    issueDate: "",
    expiryDate: "",
    credentialId: ""
  });

  const validateCertification = (cert: Partial<Certification>) => {
    if (!cert.name || !cert.issuer || !cert.issueDate) {
      return { isValid: false, error: "Name, issuer, and issue date are required" };
    }
    return { isValid: true };
  };

  const simulateVerification = (certId: string) => {
    const skills = [
      "JavaScript", "React", "Node.js", "Python", "AWS", "Docker", 
      "Kubernetes", "Machine Learning", "Data Science", "DevOps"
    ];
    
    return {
      verified: Math.random() > 0.1, // 90% verification rate
      score: Math.floor(Math.random() * 20) + 80, // 80-100 score
      skills: skills.slice(0, Math.floor(Math.random() * 5) + 3), // 3-7 skills
      level: ["beginner", "intermediate", "advanced", "expert"][Math.floor(Math.random() * 4)] as "beginner" | "intermediate" | "advanced" | "expert"
    };
  };

  const addCertification = () => {
    const validation = validateCertification(newCertification);
    
    if (!validation.isValid) {
      toast.error("Validation failed", {
        description: validation.error
      });
      return;
    }

    const certId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
    
    const newCert: Certification = {
      id: certId,
      name: newCertification.name,
      issuer: newCertification.issuer,
      issueDate: newCertification.issueDate,
      expiryDate: newCertification.expiryDate || undefined,
      credentialId: newCertification.credentialId,
      status: "uploading",
      progress: 0
    };

    setCertifications(prev => [...prev, newCert]);

    // Simulate verification process
    const verificationInterval = setInterval(() => {
      setCertifications(prev => prev.map(cert => {
        if (cert.id === certId && cert.status === "uploading") {
          const newProgress = Math.min(cert.progress + Math.random() * 20, 100);
          
          if (newProgress >= 100) {
            clearInterval(verificationInterval);
            
            // Add activity session when certification is verified
            const currentUser = localStorage.getItem('user');
            const currentEmail = currentUser ? JSON.parse(currentUser).email : undefined;
            addActivitySession({
              id: `certification-${certId}`,
              type: 'resume', // Counts as resume improvement
              score: Math.floor(Math.random() * 15) + 85, // 85-100 score for certifications
              timeSpent: 10, // 10 minutes for verification
              date: new Date().toISOString(),
              difficulty: 'medium'
            }, currentEmail);
            
            toast.success("Certification verified successfully!", {
              description: `${newCertification.name} has been verified and added to your profile`
            });
            
            return {
              ...cert,
              status: "completed",
              progress: 100,
              verification: simulateVerification(certId)
            };
          }
          
          return { ...cert, progress: newProgress };
        }
        return cert;
      }));
    }, 500);

    // Reset form
    setNewCertification({
      name: "",
      issuer: "",
      issueDate: "",
      expiryDate: "",
      credentialId: ""
    });
  };

  const removeCertification = (certId: string) => {
    setCertifications(prev => prev.filter(cert => cert.id !== certId));
    toast.success("Certification removed");
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner": return "bg-green-100 text-green-800";
      case "intermediate": return "bg-blue-100 text-blue-800";
      case "advanced": return "bg-purple-100 text-purple-800";
      case "expert": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Add New Certification */}
      <Card className="p-6 bg-gradient-card shadow-card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Add New Certification
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Certification Name *</label>
            <Input
              placeholder="e.g., AWS Certified Solutions Architect"
              value={newCertification.name}
              onChange={(e) => setNewCertification(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Issuing Organization *</label>
            <Input
              placeholder="e.g., Amazon Web Services"
              value={newCertification.issuer}
              onChange={(e) => setNewCertification(prev => ({ ...prev, issuer: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Issue Date *</label>
            <Input
              type="date"
              value={newCertification.issueDate}
              onChange={(e) => setNewCertification(prev => ({ ...prev, issueDate: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Expiry Date (Optional)</label>
            <Input
              type="date"
              value={newCertification.expiryDate}
              onChange={(e) => setNewCertification(prev => ({ ...prev, expiryDate: e.target.value }))}
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-2 block">Credential ID (Optional)</label>
            <Input
              placeholder="e.g., AWS-SAA-123456"
              value={newCertification.credentialId}
              onChange={(e) => setNewCertification(prev => ({ ...prev, credentialId: e.target.value }))}
            />
          </div>
        </div>
        
        <Button onClick={addCertification} className="w-full">
          <Award className="w-4 h-4 mr-2" />
          Add Certification
        </Button>
      </Card>

      {/* Certifications List */}
      {certifications.length > 0 && (
        <Card className="p-6 bg-gradient-card shadow-card">
          <h3 className="text-xl font-bold mb-4">Your Certifications</h3>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{cert.name}</h4>
                      {cert.status === "completed" && cert.verification?.verified && (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {cert.status === "uploading" && (
                        <Badge className="bg-blue-100 text-blue-800">
                          <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                          Verifying
                        </Badge>
                      )}
                    </div>
                    
                    <div className="text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {cert.issuer}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(cert.issueDate).toLocaleDateString()}
                        </span>
                        {cert.credentialId && (
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            ID: {cert.credentialId}
                          </span>
                        )}
                      </div>
                    </div>

                    {cert.status === "uploading" && (
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Verifying certification...</span>
                          <span>{Math.round(cert.progress)}%</span>
                        </div>
                        <Progress value={cert.progress} className="h-2" />
                      </div>
                    )}

                    {cert.status === "completed" && cert.verification && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className={getLevelColor(cert.verification.level)}>
                            {cert.verification.level.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-medium">
                            Score: {cert.verification.score}%
                          </span>
                        </div>
                        
                        <div>
                          <span className="text-sm font-medium">Skills: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {cert.verification.skills.map((skill, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => removeCertification(cert.id)}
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
        <Award className="h-4 w-4" />
        <AlertDescription>
          <strong>Benefits of Adding Certifications:</strong> Certifications boost your profile strength by 15-25 points, 
          demonstrate expertise to employers, and increase your chances of getting interviews. 
          Verified certifications are especially valuable for technical roles.
        </AlertDescription>
      </Alert>
    </div>
  );
};

export default Certifications;



