import type { Rating } from './types'

interface ProgressState {
  ease_factor: number
  interval_days: number
  repetition_count: number
}

interface ReviewResult extends ProgressState {
  next_review_at: string
}

export function calculateNextReview(
  current: ProgressState,
  rating: Rating,
): ReviewResult {
  let { ease_factor, interval_days, repetition_count } = current

  if (rating === 'hard') {
    ease_factor = Math.max(1.3, ease_factor - 0.2)
    interval_days = 1
    repetition_count = 0
  } else {
    if (rating === 'easy') {
      ease_factor = Math.min(3.0, ease_factor + 0.15)
    }

    if (repetition_count === 0) {
      interval_days = 1
    } else if (repetition_count === 1) {
      interval_days = 3
    } else {
      interval_days = Math.floor(interval_days * ease_factor)
    }

    repetition_count += 1
  }

  const nextDate = new Date()
  nextDate.setDate(nextDate.getDate() + interval_days)

  return {
    ease_factor,
    interval_days,
    repetition_count,
    next_review_at: nextDate.toISOString(),
  }
}
