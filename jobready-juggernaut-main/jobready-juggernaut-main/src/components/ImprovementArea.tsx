import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, ChevronRight } from "lucide-react";
import { toast } from "sonner";

interface ImprovementAreaProps {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  actionLabel: string;
  onAction?: () => void;
}

const priorityConfig = {
  high: {
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/20",
  },
  medium: {
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/20",
  },
  low: {
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
};

export const ImprovementArea = ({
  title,
  description,
  priority,
  actionLabel,
  onAction,
}: ImprovementAreaProps) => {
  const config = priorityConfig[priority];

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else {
      toast.success(`${actionLabel} clicked!`, {
        description: `We'll help you improve: ${title}`,
      });
    }
  };

  return (
    <Card className={`p-4 border-l-4 ${config.border} ${config.bg} hover:shadow-card-hover transition-all duration-300 animate-fade-in`}>
      <div className="flex items-start gap-3">
        <AlertCircle className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 px-2 -ml-2 hover-scale"
            onClick={handleAction}
          >
            {actionLabel}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
