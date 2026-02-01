
export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface Project {
  title: string;
  url: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
}

export interface GenerationState {
  loading: boolean;
  imageUrl: string | null;
  error: string | null;
}

export interface BookingData {
  name: string;
  email: string;
  company: string;
  date: string;
  time: string;
  message?: string;
}
