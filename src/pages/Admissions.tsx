import { Filter, Download } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { KanbanBoard } from "@/components/admissions/KanbanBoard";

export default function Admissions() {
  return (
    <AdminLayout breadcrumbs={[{ label: "Admissions" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
              Admissions Board
            </h1>
            <p className="text-muted-foreground mt-1">
              Track and manage student admission progress.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" className="rounded-xl">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="lamp-card p-4 bg-lamp-mustard/10 border-lamp-mustard/30">
          <p className="text-sm text-foreground">
            <span className="font-semibold">Tip:</span> Drag and drop student cards between columns to update their admission status.
          </p>
        </div>

        {/* Kanban Board */}
        <KanbanBoard />
      </div>
    </AdminLayout>
  );
}
