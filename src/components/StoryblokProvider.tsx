import { getStoryblokApi } from "@/lib/storyblok";
import type { ReactNode } from "react";
import { useEffect } from "react";

interface StoryblokProviderProps {
  children: ReactNode;
}

export default function StoryblokProvider({ children }: StoryblokProviderProps) {
  useEffect(() => {
    // Initialize Storyblok API on client side
    getStoryblokApi();
  }, []);

  return <>{children}</>;
}