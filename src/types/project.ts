export type Project = {
  id: string;
  title: string;
  name: string;
  location: string;
  category: string;
  thumbnail: string;
  heroImages: string[];
  description?: string;
  status?: string;
  team: string[];
  collaborators: string[];
  year?: string;
  typology?: string;
  vertical?: boolean;
  quote?: string;
  gif?: string;
  video?: string;
  extraImages?: string[];
  extraDescriptions?: string[];
};

