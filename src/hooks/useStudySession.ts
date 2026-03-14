import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { calculateNextReview } from '../lib/spaced-repetition'
import type { Card, Rating, StudyProgress } from '../lib/types'
import { useAuth } from './useAuth'

interface SessionStats {
  cardsStudied: number
  easyCount: number
  mediumCount: number
  hardCount: number
  durationSeconds: number
}

export function useStudySession(deckId: string | undefined) {
  const { user } = useAuth()
  const [cards, setCards] = useState<Card[]>([])
  const [progressMap, setProgressMap] = useState<Record<string, StudyProgress>>({})
  const [loading, setLoading] = useState(true)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [stats, setStats] = useState<SessionStats>({
    cardsStudied: 0,
    easyCount: 0,
    mediumCount: 0,
    hardCount: 0,
    durationSeconds: 0,
  })
  const startTime = useRef(Date.now())

  const fetchStudyCards = useCallback(async () => {
    if (!deckId || !user) return
    setLoading(true)

    // Fetch all cards for the deck
    const { data: allCards } = await supabase
      .from('cards')
      .select('*')
      .eq('deck_id', deckId)
      .order('sort_order')

    if (!allCards || allCards.length === 0) {
      setCards([])
      setLoading(false)
      return
    }

    // Fetch existing progress
    const { data: progress } = await supabase
      .from('study_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('deck_id', deckId)

    const map: Record<string, StudyProgress> = {}
    progress?.forEach((p) => {
      map[p.card_id] = p
    })
    setProgressMap(map)

    // Filter to cards due for review (or never studied)
    const now = new Date().toISOString()
    const dueCards = allCards.filter((card) => {
      const prog = map[card.id]
      return !prog || prog.next_review_at <= now
    })

    setCards(dueCards.length > 0 ? dueCards : allCards)
    setLoading(false)
    startTime.current = Date.now()
  }, [deckId, user])

  useEffect(() => {
    fetchStudyCards()
  }, [fetchStudyCards])

  async function rateCard(cardId: string, rating: Rating) {
    if (!user || !deckId) return

    const existing = progressMap[cardId]
    const currentState = existing
      ? {
          ease_factor: existing.ease_factor,
          interval_days: existing.interval_days,
          repetition_count: existing.repetition_count,
        }
      : { ease_factor: 2.5, interval_days: 0, repetition_count: 0 }

    const result = calculateNextReview(currentState, rating)

    if (existing) {
      await supabase
        .from('study_progress')
        .update({
          ease_factor: result.ease_factor,
          interval_days: result.interval_days,
          repetition_count: result.repetition_count,
          last_rating: rating,
          next_review_at: result.next_review_at,
          last_reviewed_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
    } else {
      await supabase.from('study_progress').insert({
        user_id: user.id,
        card_id: cardId,
        deck_id: deckId,
        ease_factor: result.ease_factor,
        interval_days: result.interval_days,
        repetition_count: result.repetition_count,
        last_rating: rating,
        next_review_at: result.next_review_at,
        last_reviewed_at: new Date().toISOString(),
      })
    }

    setStats((prev) => ({
      ...prev,
      cardsStudied: prev.cardsStudied + 1,
      easyCount: prev.easyCount + (rating === 'easy' ? 1 : 0),
      mediumCount: prev.mediumCount + (rating === 'medium' ? 1 : 0),
      hardCount: prev.hardCount + (rating === 'hard' ? 1 : 0),
    }))
  }

  async function completeSession() {
    if (!user || !deckId) return

    const durationSeconds = Math.floor((Date.now() - startTime.current) / 1000)
    const finalStats = { ...stats, durationSeconds }
    setStats(finalStats)

    await supabase.from('study_sessions').insert({
      user_id: user.id,
      deck_id: deckId,
      cards_studied: finalStats.cardsStudied,
      easy_count: finalStats.easyCount,
      medium_count: finalStats.mediumCount,
      hard_count: finalStats.hardCount,
      duration_seconds: durationSeconds,
    })

    // Update study streak
    const today = new Date().toISOString().split('T')[0]
    const { data: currentProfile } = await supabase
      .from('profiles')
      .select('study_streak, last_study_date')
      .eq('id', user.id)
      .single()

    if (currentProfile) {
      const lastDate = currentProfile.last_study_date
      let newStreak = 1
      if (lastDate) {
        const last = new Date(lastDate)
        const todayDate = new Date(today)
        const diffDays = Math.floor(
          (todayDate.getTime() - last.getTime()) / 86400000,
        )
        if (diffDays === 1) {
          newStreak = currentProfile.study_streak + 1
        } else if (diffDays === 0) {
          newStreak = currentProfile.study_streak
        }
      }
      await supabase
        .from('profiles')
        .update({ study_streak: newStreak, last_study_date: today })
        .eq('id', user.id)
    }

    setSessionComplete(true)
  }

  return {
    cards,
    loading,
    stats,
    sessionComplete,
    rateCard,
    completeSession,
  }
}
