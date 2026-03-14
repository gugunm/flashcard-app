export const CATEGORIES = [
  { value: 'vocabulary', label: 'Vocabulary' },
  { value: 'grammar', label: 'Grammar' },
  { value: 'phrases', label: 'Phrases' },
  { value: 'idioms', label: 'Idioms' },
] as const

export const DIFFICULTIES = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  vocabulary: 'bg-blue-100 text-blue-800',
  grammar: 'bg-green-100 text-green-800',
  phrases: 'bg-purple-100 text-purple-800',
  idioms: 'bg-orange-100 text-orange-800',
}

export const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: 'bg-emerald-100 text-emerald-800',
  intermediate: 'bg-amber-100 text-amber-800',
  advanced: 'bg-red-100 text-red-800',
}
