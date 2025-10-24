import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { toast } from "sonner";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Building2,
  Video,
  FileText,
  CheckCircle2
} from "lucide-react";

interface ScheduleInterviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ScheduleInterviewDialog = ({ open, onOpenChange }: ScheduleInterviewDialogProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [interviewType, setInterviewType] = useState("");
  const [duration, setDuration] = useState("");
  const [interviewer, setInterviewer] = useState("");

  const handleSchedule = () => {
    if (!date || !interviewType || !duration) {
      toast.error("Missing Information", {
        description: "Please fill in all required fields",
      });
      return;
    }

    toast.success("Interview Scheduled!", {
      description: `${interviewType} interview on ${date.toLocaleDateString()} for ${duration} minutes`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <CalendarIcon className="w-6 h-6 text-primary" />
            Schedule Mock Interview
          </DialogTitle>
          <DialogDescription>
            Book your practice session with AI or human interviewer
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Interview Type Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Interview Type</Label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "technical", label: "Technical", icon: FileText },
                { value: "behavioral", label: "Behavioral", icon: User },
                { value: "hr", label: "HR Round", icon: Building2 },
                { value: "coding", label: "Coding", icon: FileText },
              ].map((type) => (
                <Card
                  key={type.value}
                  className={`p-4 cursor-pointer transition-all hover:shadow-card-hover ${
                    interviewType === type.value ? "ring-2 ring-primary bg-primary/5" : ""
                  }`}
                  onClick={() => setInterviewType(type.value)}
                >
                  <div className="flex items-center gap-3">
                    <type.icon className="w-5 h-5 text-primary" />
                    <span className="font-medium">{type.label}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Date</Label>
            <Card className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => date < new Date()}
                className="rounded-md"
              />
            </Card>
          </div>

          {/* Duration */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
                <SelectItem value="90">90 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Interviewer Type */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Interviewer</Label>
            <Select value={interviewer} onValueChange={setInterviewer}>
              <SelectTrigger>
                <SelectValue placeholder="Choose interviewer type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ai">AI Interviewer (Available 24/7)</SelectItem>
                <SelectItem value="senior">Senior Developer (Limited slots)</SelectItem>
                <SelectItem value="hr">HR Professional</SelectItem>
                <SelectItem value="peer">Peer Practice</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Features List */}
          <Card className="p-4 bg-muted/50">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              What You'll Get
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Video className="w-4 h-4 text-primary" />
                Video recording for self-review
              </li>
              <li className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                Detailed feedback report
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Real-time performance tracking
              </li>
            </ul>
          </Card>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-gradient-primary"
              onClick={handleSchedule}
            >
              Schedule Interview
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
