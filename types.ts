export interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export type ActiveSection = "landing" | "explore" | "about" | "gallery";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface ExploreTopic {
  id: string;
  title: string;
  description: string;
  codeSnippet?: string;
  iconName: string;
  category: "mathematics" | "astronomy";
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  location: string;
}
