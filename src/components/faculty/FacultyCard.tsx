import { useState } from "react";
import { Edit2, X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  experience: string;
  photo: string;
}

interface FacultyCardProps {
  faculty: Faculty;
  onUpdate: (faculty: Faculty) => void;
}

export function FacultyCard({ faculty, onUpdate }: FacultyCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(faculty);

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(faculty);
    setIsEditing(false);
  };

  return (
    <div
      className={cn(
        "lamp-card-elevated overflow-hidden group transition-all duration-300",
        isEditing && "ring-2 ring-lamp-mustard"
      )}
    >
      {/* Photo Section */}
      <div className="relative h-48 bg-gradient-to-br from-lamp-cream to-lamp-warm-white overflow-hidden">
        <img
          src={faculty.photo}
          alt={faculty.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        
        {!isEditing && (
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-3 right-3 w-8 h-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Content Section */}
      <div className="p-5">
        {isEditing ? (
          <div className="space-y-3 animate-fade-in">
            <Input
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              placeholder="Name"
              className="rounded-lg border-border"
            />
            <Input
              value={editData.subject}
              onChange={(e) => setEditData({ ...editData, subject: e.target.value })}
              placeholder="Subject"
              className="rounded-lg border-border"
            />
            <Input
              value={editData.experience}
              onChange={(e) => setEditData({ ...editData, experience: e.target.value })}
              placeholder="Experience"
              className="rounded-lg border-border"
            />
            <div className="flex gap-2 pt-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 rounded-lg"
                onClick={handleCancel}
              >
                <X className="w-4 h-4 mr-1" />
                Cancel
              </Button>
              <Button
                size="sm"
                className="flex-1 rounded-lg lamp-btn-primary"
                onClick={handleSave}
              >
                <Save className="w-4 h-4 mr-1" />
                Save
              </Button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <h3 className="font-heading font-bold text-lg text-foreground mb-1">
              {faculty.name}
            </h3>
            <p className="text-lamp-mustard font-medium text-sm mb-2">
              {faculty.subject}
            </p>
            <p className="text-sm text-muted-foreground">
              {faculty.experience} experience
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
