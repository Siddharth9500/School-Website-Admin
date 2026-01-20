import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { NoticeList, Notice } from "@/components/notices/NoticeList";
import { NoticePreview } from "@/components/notices/NoticePreview";
import { CreateNoticeModal } from "@/components/notices/CreateNoticeModal";
import { Plus } from "lucide-react";
import { databases } from "@/lib/appwrite"; 
import { ID } from "appwrite";

// 🔴 TODO: PASTE YOUR ACTUAL APPWRITE IDS HERE
const DB_ID = '696cc77f003a45278198'; 
const COLLECTION_ID = 'notices'; 

const Notices = () => {
  // 1. State for Real Data
  const [notices, setNotices] = useState<Notice[]>([]);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Fetch Data from Appwrite on Load
  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await databases.listDocuments(DB_ID, COLLECTION_ID);
        
        // Convert Appwrite format to your UI format
        // We map 'content' (DB) to 'description' (UI)
        const mappedNotices: Notice[] = response.documents.map((doc: any) => ({
          id: doc.$id, 
          title: doc.title,
          date: doc.date,
          description: doc.content, 
          priority: doc.priority || "low",
        }));

        setNotices(mappedNotices);
        // Select the first notice by default if available
        if (mappedNotices.length > 0) setSelectedNotice(mappedNotices[0]);
      } catch (error) {
        console.error("Error fetching notices:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotices();
  }, []);

  // 3. Create Notice Function (Connects to your Modal)
  const handleCreateNotice = async (newNoticeData: any) => {
    try {
      // Step A: Save to Appwrite Database
      const response = await databases.createDocument(
        DB_ID,
        COLLECTION_ID,
        ID.unique(),
        {
          title: newNoticeData.title,
          content: newNoticeData.description, // Mapping UI 'description' to DB 'content'
          date: newNoticeData.date,
          priority: newNoticeData.priority
        }
      );

      // Step B: Update the Screen Instantly
      const createdNotice: Notice = {
        id: response.$id,
        title: response.title,
        date: response.date,
        description: response.content,
        priority: response.priority
      };

      setNotices([createdNotice, ...notices]);
      setSelectedNotice(createdNotice);
      setIsCreateOpen(false); // Close the modal
      alert("✅ Notice Published Successfully!");

    } catch (error: any) {
      alert("❌ Failed to create notice: " + error.message);
    }
  };

  return (
    <AdminLayout>
      <div className="h-[calc(100vh-2rem)] flex flex-col">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-navy">Notice Board</h1>
            <p className="text-muted-foreground mt-1">Manage announcements for the school website</p>
          </div>
          <Button 
            onClick={() => setIsCreateOpen(true)}
            className="bg-lamp-mustard hover:bg-lamp-mustard/90 text-navy font-semibold gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Notice
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          
          {/* LEFT COLUMN: List of Notices */}
          <div className="col-span-12 lg:col-span-5 overflow-y-auto pr-2">
            {isLoading ? (
              <div className="flex items-center justify-center h-40 text-gray-500">
                Loading notices...
              </div>
            ) : (
              <NoticeList 
                notices={notices}
                selectedId={selectedNotice?.id}
                onSelect={setSelectedNotice}
              />
            )}
          </div>

          {/* RIGHT COLUMN: Preview Panel */}
          <div className="hidden lg:block lg:col-span-7 bg-muted/30 rounded-2xl p-6 overflow-y-auto">
            <NoticePreview notice={selectedNotice} />
          </div>
        </div>

        {/* The Modal Component (Hidden by default) */}
        <CreateNoticeModal 
          open={isCreateOpen} 
          onOpenChange={setIsCreateOpen}
          onSubmit={handleCreateNotice}
        />
      </div>
    </AdminLayout>
  );
};

export default Notices;