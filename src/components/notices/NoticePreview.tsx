import { Calendar, AlertCircle, Clock } from "lucide-react";
import { Notice } from "./NoticeList";
import { cn } from "@/lib/utils";

interface NoticePreviewProps {
  notice: Notice | null;
}

export function NoticePreview({ notice }: NoticePreviewProps) {
  if (!notice) {
    return (
      <div className="h-full flex items-center justify-center text-center p-8">
        <div className="text-muted-foreground">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="font-medium">Select a notice to preview</p>
          <p className="text-sm mt-1">Click on any notice from the list</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-slide-in-right">
      <div className="mb-6">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Website Preview
        </span>
      </div>

      {/* Preview Card - Mimics website style */}
      <div className="lamp-card-elevated p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-heading text-xl font-bold text-foreground">
            {notice.title}
          </h2>
          <span className={cn(
            "flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold",
            notice.priority === "high"
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-700"
          )}>
            {notice.priority === "high" ? "Important" : "General"}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{notice.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Posted at 10:30 AM</span>
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-foreground leading-relaxed">
            {notice.description}
          </p>
        </div>

        {/* Visual indicator of website styling */}
        <div className="pt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-1 h-4 bg-lamp-mustard rounded-full" />
          <span>This is how it will appear on your website</span>
        </div>
      </div>
    </div>
  );
}
