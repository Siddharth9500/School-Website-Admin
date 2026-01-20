import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { FacultyCard } from "@/components/faculty/FacultyCard"; 
import { Plus, Loader2 } from "lucide-react";
import { databases, storage } from "@/lib/appwrite";
import { ID } from "appwrite";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// 🔴 TODO: PASTE YOUR ACTUAL APPWRITE IDS HERE
const DB_ID = '696cc77f003a45278198'; 
const COLLECTION_ID = 'faculty'; 
const BUCKET_ID = '696d15640025ce6316c0'; 

const Faculty = () => {
  const [facultyList, setFacultyList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Form State
  const [newName, setNewName] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newExperience, setNewExperience] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  // 1. Fetch Faculty List on Load
  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const response = await databases.listDocuments(DB_ID, COLLECTION_ID);
        const mapped = response.documents.map((doc: any) => ({
          id: doc.$id,
          name: doc.name,
          subject: doc.subject,
          experience: doc.experience,
          photoId: doc.photoId, 
        }));
        setFacultyList(mapped);
      } catch (error) {
        console.error("Error fetching faculty:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFaculty();
  }, []);

  // 2. Handle "Add Faculty"
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return alert("Please select a photo!");

    setIsUploading(true);
    try {
      // Step A: Upload Photo
      const fileUpload = await storage.createFile(
        BUCKET_ID,
        ID.unique(),
        imageFile
      );
      const fileId = fileUpload.$id;

      // Step B: Save Data
      const response = await databases.createDocument(
        DB_ID,
        COLLECTION_ID,
        ID.unique(),
        {
          name: newName,
          subject: newSubject,
          experience: newExperience,
          photoId: fileId,
        }
      );

      // Step C: Update UI
      const newTeacher = {
        id: response.$id,
        name: response.name,
        subject: response.subject,
        experience: response.experience,
        photoId: response.photoId,
      };

      setFacultyList([newTeacher, ...facultyList]);
      setIsCreateOpen(false); 
      setNewName("");
      setNewSubject("");
      setNewExperience("");
      setImageFile(null);
      alert("✅ Faculty Added Successfully!");

    } catch (error: any) {
      alert("❌ Failed: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-navy">Faculty Directory</h1>
            <p className="text-muted-foreground mt-1">Manage teacher profiles</p>
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-lamp-mustard hover:bg-lamp-mustard/90 text-navy font-semibold gap-2">
                <Plus className="w-4 h-4" />
                Add Faculty
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Faculty Member</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4 mt-4">
                <div>
                  <Label>Full Name</Label>
                  <Input value={newName} onChange={e => setNewName(e.target.value)} required />
                </div>
                <div>
                  <Label>Subject</Label>
                  <Input value={newSubject} onChange={e => setNewSubject(e.target.value)} required />
                </div>
                <div>
                  <Label>Experience</Label>
                  <Input value={newExperience} onChange={e => setNewExperience(e.target.value)} placeholder="e.g. 5 Years" required />
                </div>
                <div>
                  <Label>Profile Photo</Label>
                  <Input 
                    type="file" 
                    accept="image/*"
                    onChange={e => setImageFile(e.target.files?.[0] || null)} 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-navy" disabled={isUploading}>
                  {isUploading ? "Uploading..." : "Save Faculty"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pb-10">
          {isLoading ? (
            <p>Loading faculty...</p>
          ) : (
            facultyList.map((faculty) => (
              <FacultyCard 
                key={faculty.id} 
                faculty={{
                  ...faculty,
                  // We construct a view URL for the admin preview too
                  photo: `https://cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${faculty.photoId}/view?project=${'696cc73500312d213cc4'}` 
                }}
                onUpdate={() => {}} 
              />
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Faculty;