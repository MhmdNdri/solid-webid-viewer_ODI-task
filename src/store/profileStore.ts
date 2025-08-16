import { create } from "zustand";

export interface Contact {
  type: string;
  value: string;
  label?: string;
}

export interface ProfileData {
  name?: string;
  profileImage?: string;
  contacts: Contact[];
  webid: string;
  description?: string;
  organization?: string;
  location?: string;
  // Extended profile data
  birthday?: string;
  role?: string;
  note?: string;
  languages?: string[];
  accounts?: Contact[];
  websites?: Contact[];
  socialMedia?: Contact[];
  workInfo?: {
    organization?: string;
    role?: string;
    workplace?: string;
  };
  personalInfo?: {
    birthday?: string;
    location?: string;
    note?: string;
    interests?: string[];
  };
  contentType?: string;
}

interface ProfileStore {
  currentProfile: ProfileData | null;
  isLoading: boolean;
  error: string | null;
  setProfile: (profile: ProfileData) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearProfile: () => void;
}

export const useProfileStore = create<ProfileStore>((set) => ({
  currentProfile: null,
  isLoading: false,
  error: null,
  setProfile: (profile) => set({ currentProfile: profile, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  clearProfile: () =>
    set({ currentProfile: null, error: null, isLoading: false }),
}));
