export type Category = 'vocabulary' | 'grammar' | 'phrases' | 'idioms'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'
export type Rating = 'easy' | 'medium' | 'hard'

export interface Profile {
  id: string
  username: string
  avatar_url: string | null
  study_streak: number
  last_study_date: string | null
  created_at: string
  updated_at: string
}

export interface Deck {
  id: string
  user_id: string
  title: string
  description: string | null
  category: Category
  difficulty: Difficulty
  is_public: boolean
  card_count: number
  cloned_from: string | null
  created_at: string
  updated_at: string
}

export interface Card {
  id: string
  deck_id: string
  front_text: string
  front_subtext: string | null
  back_text: string
  back_subtext: string | null
  front_image_url: string | null
  back_image_url: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface StudyProgress {
  id: string
  user_id: string
  card_id: string
  deck_id: string
  ease_factor: number
  interval_days: number
  repetition_count: number
  last_rating: Rating | null
  next_review_at: string
  last_reviewed_at: string | null
  created_at: string
}

export interface StudySession {
  id: string
  user_id: string
  deck_id: string | null
  cards_studied: number
  easy_count: number
  medium_count: number
  hard_count: number
  duration_seconds: number | null
  studied_at: string
}

