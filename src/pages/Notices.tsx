import { useState } from "react";
import { Plus } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { NoticeList, Notice } from "@/components/notices/NoticeList";
import { NoticePreview } from "@/components/notices/NoticePreview";
import { CreateNoticeModal } from "@/components/notices/CreateNoticeModal";

const initialNotices: Notice[] = [
  {
    id: "1",
    title: "Winter Vacation Announcement",
    date: "2024-12-20",
    description: "School will remain closed from December 24th to January 2nd for winter vacation. All students are advised to complete their holiday homework during this period.",
    priority: "high",
  },
  {
    id: "2",
    title: "Annual Day Celebration",
    date: "2024-12-15",
    description: "We are pleased to announce our Annual Day celebration on January 15th. Parents are cordially invited to attend the event.",
    priority: "low",
  },
  {
    id: "3",
    title: "Exam Schedule Released",
    date: "2024-12-10",
    description: "The final examination schedule for all classes has been released. Students can collect the timetable from their respective class teachers.",
    priority: "high",
  },
  {
    id: "4",
    title: "Parent-Teacher Meeting",
    date: "2024-12-05",
    description: "PTM for all classes will be held on December 8th from 9 AM to 1 PM. Parents are requested to attend without fail.",
    priority: "low",
  },
];

export default function Notices() {
  const [notices, setNotices] = useState<Notice[]>(initialNotices);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateNotice = (newNotice: Omit<Notice, "id">) => {
    const notice: Notice = {
      ...newNotice,
      id: Date.now().toString(),
    };
    setNotices([notice, ...notices]);
    setSelectedNotice(notice);
  };

  return (
    <AdminLayout breadcrumbs={[{ label: "Notice Board" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
              Notice Board
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage and publish notices for your school website.
            </p>
          </div>
          <Button
            className="lamp-btn-primary rounded-xl px-6"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Create Notice
          </Button>
        </div>

        {/* Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notice List */}
          <div className="lamp-card-elevated p-6">
            <h2 className="font-heading text-lg font-bold text-foreground mb-4">
              All Notices ({notices.length})
            </h2>
            <NoticeList
              notices={notices}
              selectedId={selectedNotice?.id}
              onSelect={setSelectedNotice}
            />
          </div>

          {/* Preview */}
          <div className="lamp-card-elevated p-6 min-h-[400px]">
            <NoticePreview notice={selectedNotice} />
          </div>
        </div>
      </div>

      <CreateNoticeModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleCreateNotice}
      />
    </AdminLayout>
  );
}
