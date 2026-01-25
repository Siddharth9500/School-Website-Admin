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
    <>
    </>
  );
}
