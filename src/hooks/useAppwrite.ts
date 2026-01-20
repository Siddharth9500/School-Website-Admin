// Appwrite Integration Hook
import { useState, useEffect } from "react";
import { databases } from "../lib/appwrite";

// Database and Collection IDs
const DATABASE_ID = "696cc77f003a45278198";

// Data types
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
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await databases.listDocuments(DATABASE_ID, collection);
        setData(response.documents as T[]);
      } catch (err) {
        setError(err as Error);
        console.error(`Error fetching ${collection}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collection]);

  const create = async (item: Omit<T, "id">) => {
    try {
      const { ID } = await import("appwrite");
      await databases.createDocument(DATABASE_ID, collection, ID.unique(), item);
      // Refetch data
      const response = await databases.listDocuments(DATABASE_ID, collection);
      setData(response.documents as T[]);
    } catch (err) {
      console.error("Error creating document:", err);
      throw err;
    }
  };

  const update = async (id: string, item: Partial<T>) => {
    try {
      await databases.updateDocument(DATABASE_ID, collection, id, item);
      // Refetch data
      const response = await databases.listDocuments(DATABASE_ID, collection);
      setData(response.documents as T[]);
    } catch (err) {
      console.error("Error updating document:", err);
      throw err;
    }
  };

  const remove = async (id: string) => {
    try {
      await databases.deleteDocument(DATABASE_ID, collection, id);
      // Refetch data
      const response = await databases.listDocuments(DATABASE_ID, collection);
      setData(response.documents as T[]);
    } catch (err) {
      console.error("Error deleting document:", err);
      throw err;
    }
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
