export type QuizStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface DateAnswers {
  personality?: string | null;
  animal?: string | null;
  future5Years?: string | null;
  favoriteColor?: string | null;
  location: string | null;
  perfectDate: string | null;
  gift: string | null;
}

export interface QuizOption {
  id: string;
  emoji: string;
  title: string;
  subtitle?: string;
}

export interface FloatingHeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  color: string;
}
