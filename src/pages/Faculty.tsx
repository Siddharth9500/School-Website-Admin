import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FacultyCard, type Faculty as FacultyType } from "@/components/faculty/FacultyCard";

const initialFaculty: FacultyType[] = [
  {
    id: "1",
    name: "Dr. Anita Sharma",
    subject: "Mathematics",
    experience: "15 years",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Mr. Rajesh Kumar",
    subject: "Physics",
    experience: "12 years",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Mrs. Priya Patel",
    subject: "English Literature",
    experience: "10 years",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Dr. Suresh Mehra",
    subject: "Chemistry",
    experience: "18 years",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "Ms. Kavita Reddy",
    subject: "Biology",
    experience: "8 years",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Mr. Amit Singh",
    subject: "Computer Science",
    experience: "6 years",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

export default function Faculty() {
  const [faculty, setFaculty] = useState<FacultyType[]>(initialFaculty);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaculty = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpdate = (updatedFaculty: FacultyType) => {
    setFaculty(
      faculty.map((f) => (f.id === updatedFaculty.id ? updatedFaculty : f))
    );
  };

  return (
    <AdminLayout breadcrumbs={[{ label: "Faculty Directory" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
              Faculty Directory
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your school's teaching staff.
            </p>
          </div>
          <Button className="lamp-btn-primary rounded-xl px-6">
            <Plus className="w-5 h-5 mr-2" />
            Add Faculty
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name or subject..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 rounded-xl border-border h-12"
          />
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculty.map((f, index) => (
            <div
              key={f.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <FacultyCard faculty={f} onUpdate={handleUpdate} />
            </div>
          ))}
        </div>

        {filteredFaculty.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No faculty members found.</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
