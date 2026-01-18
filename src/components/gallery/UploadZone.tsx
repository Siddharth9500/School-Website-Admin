import { Upload, Image } from "lucide-react";

interface UploadZoneProps {
  onUpload?: (files: FileList) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && onUpload) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="lamp-upload-zone text-center"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-lamp-mustard/20 flex items-center justify-center">
          <Upload className="w-8 h-8 text-lamp-mustard" />
        </div>
        
        <div>
          <p className="font-medium text-foreground mb-1">
            Drag & Drop images here
          </p>
          <p className="text-sm text-muted-foreground">
            to update website instantly
          </p>
        </div>

        <label className="cursor-pointer">
          <input
            type="file"
            className="hidden"
            multiple
            accept="image/*"
            onChange={(e) => e.target.files && onUpload?.(e.target.files)}
          />
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lamp-olive text-white text-sm font-medium hover:bg-lamp-olive-light transition-colors">
            <Image className="w-4 h-4" />
            Browse Files
          </span>
        </label>
      </div>
    </div>
  );
}
