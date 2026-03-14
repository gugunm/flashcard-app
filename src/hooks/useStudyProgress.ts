import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'
import type { StudySession, Deck } from '../lib/types'

interface DashboardStats {
  cardsDueToday: number
  totalCardsLearned: number
  studyStreak: number
  recentSessions: StudySession[]
  dueDecks: (Deck & { dueCount: number })[]
}

export function useStudyProgress() {
  const { user, profile } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    cardsDueToday: 0,
    totalCardsLearned: 0,
    studyStreak: 0,
    recentSessions: [],
    dueDecks: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    async function fetchStats() {
      setLoading(true)
      const now = new Date().toISOString()

      // Count cards due today
      const { count: dueCount } = await supabase
        .from('study_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user!.id)
        .lte('next_review_at', now)

      // Count total cards with at least one review
      const { count: learnedCount } = await supabase
        .from('study_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user!.id)
        .gt('repetition_count', 0)

      // Recent sessions
      const { data: sessions } = await supabase
        .from('study_sessions')
        .select('*')
        .eq('user_id', user!.id)
        .order('studied_at', { ascending: false })
        .limit(10)

      // Get decks with due cards
      const { data: dueProgress } = await supabase
        .from('study_progress')
        .select('deck_id')
        .eq('user_id', user!.id)
        .lte('next_review_at', now)

      const deckDueCounts: Record<string, number> = {}
      dueProgress?.forEach((p) => {
        deckDueCounts[p.deck_id] = (deckDueCounts[p.deck_id] || 0) + 1
      })

      const deckIds = Object.keys(deckDueCounts)
      let dueDecks: (Deck & { dueCount: number })[] = []
      if (deckIds.length > 0) {
        const { data: decks } = await supabase
          .from('decks')
          .select('*')
          .in('id', deckIds)
        dueDecks =
          decks?.map((d) => ({ ...d, dueCount: deckDueCounts[d.id] || 0 })) ?? []
      }

      setStats({
        cardsDueToday: dueCount ?? 0,
        totalCardsLearned: learnedCount ?? 0,
        studyStreak: profile?.study_streak ?? 0,
        recentSessions: sessions ?? [],
        dueDecks,
      })
      setLoading(false)
    }

    fetchStats()
  }, [user, profile])

  return { stats, loading }
}
