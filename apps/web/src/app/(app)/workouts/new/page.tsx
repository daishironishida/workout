"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

type SetData = { weight_kg: string; reps: string }
type ExerciseData = { name: string; sets: SetData[] }

export default function NewWorkoutPage() {
  const router = useRouter()
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [duration, setDuration] = useState("")
  const [notes, setNotes] = useState("")
  const [exercises, setExercises] = useState<ExerciseData[]>([
    { name: "", sets: [{ weight_kg: "", reps: "" }] },
  ])
  const [saving, setSaving] = useState(false)

  function addExercise() {
    setExercises([...exercises, { name: "", sets: [{ weight_kg: "", reps: "" }] }])
  }

  function removeExercise(ei: number) {
    setExercises(exercises.filter((_, i) => i !== ei))
  }

  function updateExerciseName(ei: number, name: string) {
    setExercises(exercises.map((e, i) => (i === ei ? { ...e, name } : e)))
  }

  function addSet(ei: number) {
    setExercises(
      exercises.map((e, i) =>
        i === ei ? { ...e, sets: [...e.sets, { weight_kg: "", reps: "" }] } : e
      )
    )
  }

  function removeSet(ei: number, si: number) {
    setExercises(
      exercises.map((e, i) =>
        i === ei ? { ...e, sets: e.sets.filter((_, j) => j !== si) } : e
      )
    )
  }

  function updateSet(ei: number, si: number, field: keyof SetData, value: string) {
    setExercises(
      exercises.map((e, i) =>
        i === ei
          ? {
              ...e,
              sets: e.sets.map((s, j) => (j === si ? { ...s, [field]: value } : s)),
            }
          : e
      )
    )
  }

  async function handleSave() {
    setSaving(true)
    // デモ: 実際の保存はせず画面遷移のみ
    await new Promise((r) => setTimeout(r, 500))
    router.push("/workouts")
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Log Workout</h1>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Duration (min)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="60"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {exercises.map((ex, ei) => (
          <div key={ei} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex gap-2 mb-4">
              <input
                value={ex.name}
                onChange={(e) => updateExerciseName(ei, e.target.value)}
                placeholder="Exercise name (e.g. Bench Press)"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 font-medium"
              />
              {exercises.length > 1 && (
                <button
                  onClick={() => removeExercise(ei)}
                  className="text-gray-500 hover:text-red-400 transition-colors px-2"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 text-xs text-gray-500 px-1">
                <span className="col-span-1">SET</span>
                <span className="col-span-5">Weight (kg)</span>
                <span className="col-span-5">Reps</span>
              </div>
              {ex.sets.map((s, si) => (
                <div key={si} className="grid grid-cols-12 gap-2 items-center">
                  <span className="col-span-1 text-xs text-gray-500">{si + 1}</span>
                  <input
                    type="number"
                    value={s.weight_kg}
                    onChange={(e) => updateSet(ei, si, "weight_kg", e.target.value)}
                    placeholder="0"
                    step="0.5"
                    className="col-span-5 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <input
                    type="number"
                    value={s.reps}
                    onChange={(e) => updateSet(ei, si, "reps", e.target.value)}
                    placeholder="0"
                    className="col-span-5 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  {ex.sets.length > 1 && (
                    <button
                      onClick={() => removeSet(ei, si)}
                      className="col-span-1 text-gray-600 hover:text-red-400 transition-colors text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => addSet(ei)}
              className="mt-3 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              + Add Set
            </button>
          </div>
        ))}

        <button
          onClick={addExercise}
          className="w-full border border-dashed border-gray-700 hover:border-gray-500 rounded-xl py-3 text-sm text-gray-400 hover:text-gray-200 transition-colors"
        >
          + Add Exercise
        </button>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => router.back()}
          className="flex-1 border border-gray-700 hover:border-gray-500 rounded-lg py-3 text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg py-3 text-sm font-medium transition-colors"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  )
}
