
export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  genre: string;
  mixedUrl?: string; // Optional real URL for A/B testing
  rawUrl?: string;   // Optional real URL for A/B testing
  isPlaying: boolean;
}

export interface ServiceTier {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AudioMode {
  UNMIXED = 'UNMIXED',
  MIXED = 'MIXED'
}

export interface ProjectFormData {
  name: string;
  email: string;
  artistName: string;
  genre: string;
  vibe: string[];
  references: string;
  files: File[];
  notes: string;
}

export type BookingStep = 1 | 2 | 3 | 4;
