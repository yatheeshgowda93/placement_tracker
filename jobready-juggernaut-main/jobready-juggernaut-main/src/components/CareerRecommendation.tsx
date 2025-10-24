import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, TrendingUp, MapPin, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface CareerRecommendationProps {
  role: string;
  company: string;
  matchScore: number;
  skills: string[];
  salary: string;
  location?: string;
  type?: string;
}

export const CareerRecommendation = ({
  role,
  company,
  matchScore,
  skills,
  salary,
  location = "Bangalore, India",
  type = "Full-time",
}: CareerRecommendationProps) => {
  const handleApply = () => {
    toast.success("Application Started!", {
      description: `Redirecting you to apply for ${role} at ${company}`,
    });
  };

  return (
    <Card className="p-5 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg">
            <Briefcase className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-1">{role}</h4>
            <p className="text-sm text-muted-foreground">{company}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-success/10 px-3 py-1.5 rounded-full">
          <TrendingUp className="w-4 h-4 text-success" />
          <span className="text-sm font-semibold text-success">{matchScore}% Match</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {skills.map((skill, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {skill}
          </Badge>
        ))}
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{type}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-muted-foreground">
          Expected: <span className="text-foreground">{salary}</span>
        </span>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-gradient-primary hover-scale">
              View Details
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">{role}</DialogTitle>
              <DialogDescription>{company}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <h4 className="font-semibold mb-2">About the Role</h4>
                <p className="text-sm text-muted-foreground">
                  We're looking for a talented {role} to join our team. This role involves working on cutting-edge projects, collaborating with cross-functional teams, and contributing to innovative solutions.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-sm text-muted-foreground">{location}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Employment Type</h4>
                  <p className="text-sm text-muted-foreground">{type}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Salary Range</h4>
                  <p className="text-sm text-muted-foreground">{salary}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Match Score</h4>
                  <p className="text-sm text-success font-semibold">{matchScore}%</p>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleApply} className="flex-1 bg-gradient-primary">
                  Apply Now
                </Button>
                <Button variant="outline" className="flex-1">
                  Save for Later
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Card>
  );
};
