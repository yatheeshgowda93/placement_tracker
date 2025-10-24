import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LucideIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface MetricCardProps {
  title: string;
  value: number;
  maxValue?: number;
  icon: LucideIcon;
  variant?: "default" | "success" | "warning" | "primary";
  description?: string;
}

const variantStyles = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  primary: "text-primary",
};

const variantBg = {
  default: "bg-muted",
  success: "bg-success/10",
  warning: "bg-warning/10",
  primary: "bg-primary/10",
};

export const MetricCard = ({
  title,
  value,
  maxValue = 100,
  icon: Icon,
  variant = "default",
  description,
}: MetricCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const percentage = (value / maxValue) * 100;

  const handleClick = () => {
    toast.info(`${title} Details`, {
      description: `Current score: ${value}/${maxValue}. ${description || 'Keep improving!'}`,
    });
  };

  return (
    <Card 
      className="p-6 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card cursor-pointer animate-fade-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className={`text-3xl font-bold transition-all duration-300 ${isHovered ? 'scale-105' : ''}`}>
              {value}
            </h3>
            {maxValue !== 100 && <span className="text-muted-foreground">/ {maxValue}</span>}
          </div>
          {description && (
            <p className="text-xs text-muted-foreground mt-2">{description}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${variantBg[variant]} transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
          <Icon className={`w-6 h-6 ${variantStyles[variant]}`} />
        </div>
      </div>
      <Progress value={percentage} className="h-2" />
    </Card>
  );
};
