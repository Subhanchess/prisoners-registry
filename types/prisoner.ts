export type PrisonerStatus =
  | "imprisoned"
  | "released"
  | "under_house_arrest"
  | "deceased"
  | "acquitted";

export type PrisonerCategory =
  | "journalist"
  | "activist"
  | "politician"
  | "blogger"
  | "lawyer"
  | "religious"
  | "youth"
  | "other";

export interface Prisoner {
  id: string;
  name: string;
  nameAz?: string;
  dateOfBirth?: string;
  age?: number;
  occupation: string;
  category: PrisonerCategory;
  status: PrisonerStatus;
  detentionDate: string;
  releaseDate?: string;
  charges: string[];
  sentence?: string;
  prison?: string;
  description: string;
  organizations?: string[];
  awards?: string[];
  sources?: { label: string; url: string }[];
  imageUrl?: string;
}
