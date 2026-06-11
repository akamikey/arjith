export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface VideoScene {
  id: number;
  image: string;
  text: string;
  subtext?: string;
  voiceover: string;
  duration: number;
}
