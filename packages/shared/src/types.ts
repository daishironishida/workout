export type WorkoutSet = {
  id: string
  exercise_id: string
  weight_kg: number | null
  reps: number
  order: number
}

export type Exercise = {
  id: string
  workout_id: string
  name: string
  order: number
  sets: WorkoutSet[]
}

export type Workout = {
  id: string
  user_id: string
  date: string
  duration_minutes: number | null
  notes: string | null
  exercises: Exercise[]
  created_at: string
}

export type WeightLog = {
  id: string
  user_id: string
  weight_kg: number
  recorded_at: string
}

export type NutritionLog = {
  id: string
  user_id: string
  name: string
  protein_g: number
  fat_g: number
  carbs_g: number
  calories: number | null
  image_url: string | null
  logged_at: string
}

export type ChatMessage = {
  role: "user" | "assistant"
  content: string
}
