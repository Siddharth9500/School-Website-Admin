import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { UploadZone } from "@/components/gallery/UploadZone";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const initialImages = [
  { id: "1", src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=600&fit=crop", alt: "School Building" },
  { id: "2", src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=600&fit=crop", alt: "Library" },
  { id: "3", src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=600&fit=crop", alt: "Classroom" },
  { id: "4", src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=600&fit=crop", alt: "Students" },
  { id: "5", src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=600&fit=crop", alt: "Lab" },
  { id: "6", src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efd?w=600&h=600&fit=crop", alt: "Sports" },
  { id: "7", src: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=600&h=600&fit=crop", alt: "Annual Day" },
  { id: "8", src: "https://images.unsplash.com/photo-1604134967494-8a9ed3adea0d?w=600&h=600&fit=crop", alt: "Activities" },
];

export default function Gallery() {
  const [images, setImages] = useState(initialImages);

  const handleDelete = (id: string) => {
    setImages(images.filter((img) => img.id !== id));
  };

  const handleUpload = (files: FileList) => {
    // In production, this would upload to storage
    console.log("Uploading files:", files);
  };

  return (
    <AdminLayout breadcrumbs={[{ label: "Gallery & Facilities" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
            Gallery & Facilities
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage photos and facility images for your website.
          </p>
        </div>

        <Tabs defaultValue="gallery" className="space-y-6">
          <TabsList className="bg-muted/50 rounded-xl p-1">
            <TabsTrigger value="gallery" className="rounded-lg">
              Photo Gallery
            </TabsTrigger>
            <TabsTrigger value="facilities" className="rounded-lg">
              Facilities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="gallery" className="space-y-6 animate-fade-in">
            {/* Upload Zone */}
            <UploadZone onUpload={handleUpload} />

            {/* Gallery Grid */}
            <div className="lamp-card-elevated p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Uploaded Photos ({images.length})
                </h2>
              </div>
              <GalleryGrid images={images} onDelete={handleDelete} />
            </div>
          </TabsContent>

          <TabsContent value="facilities" className="space-y-6 animate-fade-in">
            <UploadZone onUpload={handleUpload} />
            
            <div className="lamp-card-elevated p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Facility Images
                </h2>
              </div>
              <GalleryGrid 
                images={images.slice(0, 4)} 
                onDelete={handleDelete} 
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
