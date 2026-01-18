import { User, Phone, GraduationCap, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface Student {
  id: string;
  name: string;
  classApplied: string;
  phone: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  students: Student[];
}

const columns: Column[] = [
  {
    id: "new",
    title: "New Inquiries",
    color: "bg-blue-500",
    students: [
      { id: "1", name: "Rahul Sharma", classApplied: "Class 6", phone: "+91 98765 43210" },
      { id: "2", name: "Priya Patel", classApplied: "Class 8", phone: "+91 87654 32109" },
      { id: "3", name: "Amit Kumar", classApplied: "Class 5", phone: "+91 76543 21098" },
    ],
  },
  {
    id: "interview",
    title: "Interview Scheduled",
    color: "bg-amber-500",
    students: [
      { id: "4", name: "Sneha Reddy", classApplied: "Class 7", phone: "+91 65432 10987" },
      { id: "5", name: "Arjun Singh", classApplied: "Class 9", phone: "+91 54321 09876" },
    ],
  },
  {
    id: "admitted",
    title: "Admitted",
    color: "bg-green-500",
    students: [
      { id: "6", name: "Ananya Gupta", classApplied: "Class 6", phone: "+91 43210 98765" },
    ],
  },
];

export function KanbanBoard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((column) => (
        <div key={column.id} className="flex flex-col">
          {/* Column Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className={cn("w-3 h-3 rounded-full", column.color)} />
            <h3 className="font-heading font-bold text-foreground">
              {column.title}
            </h3>
            <span className="ml-auto px-2 py-0.5 rounded-full bg-muted text-sm font-medium text-muted-foreground">
              {column.students.length}
            </span>
          </div>

          {/* Column Content */}
          <div className="flex-1 space-y-3 p-4 rounded-2xl bg-muted/50 min-h-[300px]">
            {column.students.map((student) => (
              <div
                key={student.id}
                className="lamp-card p-4 cursor-grab active:cursor-grabbing hover:shadow-medium transition-all duration-200 group"
              >
                <div className="flex items-start gap-3">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-lamp-olive" />
                      <h4 className="font-medium text-foreground truncate">
                        {student.name}
                      </h4>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>{student.classApplied}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{student.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {column.students.length === 0 && (
              <div className="h-full flex items-center justify-center text-center p-8">
                <p className="text-sm text-muted-foreground">
                  No students in this stage
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
