import { Bell, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Notice {
  id: string;
  title: string;
  date: string;
  description: string;
  priority: "high" | "low";
}

interface NoticeListProps {
  notices: Notice[];
  selectedId?: string;
  onSelect: (notice: Notice) => void;
}

export function NoticeList({ notices, selectedId, onSelect }: NoticeListProps) {
  return (
    <div className="space-y-3">
      {notices.map((notice) => (
        <button
          key={notice.id}
          onClick={() => onSelect(notice)}
          className={cn(
            "w-full text-left p-4 rounded-xl border transition-all duration-200",
            selectedId === notice.id
              ? "bg-lamp-mustard/10 border-lamp-mustard shadow-sm"
              : "bg-card border-border hover:border-lamp-mustard/50 hover:shadow-sm"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {notice.priority === "high" && (
                  <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                )}
                <h4 className="font-medium text-foreground truncate">
                  {notice.title}
                </h4>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{notice.date}</span>
              </div>
            </div>
            <ChevronRight className={cn(
              "w-5 h-5 text-muted-foreground transition-transform",
              selectedId === notice.id && "text-lamp-mustard rotate-90"
            )} />
          </div>
        </button>
      ))}
    </div>
  );
}
