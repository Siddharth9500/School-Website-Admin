import { Bell, User, FileText, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "inquiry" | "notice" | "admission" | "faculty";
  message: string;
  time: string;
}

const activities: Activity[] = [
  { id: "1", type: "inquiry", message: "New inquiry from Rahul Sharma", time: "2 min ago" },
  { id: "2", type: "notice", message: "Notice posted by Admin - Exam Schedule", time: "15 min ago" },
  { id: "3", type: "admission", message: "Priya Patel moved to 'Admitted'", time: "1 hour ago" },
  { id: "4", type: "faculty", message: "Dr. Mehra updated profile photo", time: "2 hours ago" },
  { id: "5", type: "inquiry", message: "New inquiry from Amit Kumar", time: "3 hours ago" },
  { id: "6", type: "notice", message: "Holiday notice published", time: "5 hours ago" },
];

const iconMap = {
  inquiry: UserPlus,
  notice: Bell,
  admission: User,
  faculty: FileText,
};

const colorMap = {
  inquiry: "bg-blue-100 text-blue-600",
  notice: "bg-amber-100 text-amber-600",
  admission: "bg-green-100 text-green-600",
  faculty: "bg-purple-100 text-purple-600",
};

export function ActivityFeed() {
  return (
    <div className="lamp-card-elevated p-6">
      <h3 className="font-heading text-lg font-bold text-foreground mb-4">
        Live Activity Feed
      </h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = iconMap[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", colorMap[activity.type])}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground font-medium truncate">
                  {activity.message}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 py-2 text-sm font-medium text-lamp-mustard hover:text-lamp-mustard-hover transition-colors">
        View All Activity →
      </button>
    </div>
  );
}
