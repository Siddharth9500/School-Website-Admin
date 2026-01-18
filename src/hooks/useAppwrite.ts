// Appwrite-ready hook pattern
// Replace with actual Appwrite SDK integration when ready

import { useState, useEffect } from "react";

// Mock data types
export interface Notice {
  id: string;
  title: string;
  date: string;
  description: string;
  priority: "high" | "low";
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  experience: string;
  photo: string;
}

export interface Student {
  id: string;
  name: string;
  classApplied: string;
  phone: string;
  stage: "new" | "interview" | "admitted";
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

// Generic hook for data fetching
export function useAppwrite<T>(collection: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      try {
        setLoading(true);
        // This would be replaced with actual Appwrite SDK call:
        // const response = await databases.listDocuments(DATABASE_ID, collection);
        // setData(response.documents);
        
        // For now, return mock data
        await new Promise((resolve) => setTimeout(resolve, 500));
        setData([]);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collection]);

  const create = async (item: Omit<T, "id">) => {
    // Appwrite: await databases.createDocument(DATABASE_ID, collection, ID.unique(), item);
    console.log("Creating:", item);
  };

  const update = async (id: string, item: Partial<T>) => {
    // Appwrite: await databases.updateDocument(DATABASE_ID, collection, id, item);
    console.log("Updating:", id, item);
  };

  const remove = async (id: string) => {
    // Appwrite: await databases.deleteDocument(DATABASE_ID, collection, id);
    console.log("Removing:", id);
  };

  return { data, loading, error, create, update, remove, setData };
}

// Specific hooks for each collection
export function useNotices() {
  return useAppwrite<Notice>("notices");
}

export function useFaculty() {
  return useAppwrite<Faculty>("faculty");
}

export function useStudents() {
  return useAppwrite<Student>("students");
}

export function useGallery() {
  return useAppwrite<GalleryImage>("gallery");
}
