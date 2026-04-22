import Link from "next/link"

const workouts = [
  { id: "1", date: "2026-04-17", duration_minutes: 65, notes: null, exercises: [{ id: "1", name: "Bench Press" }, { id: "2", name: "Incline Dumbbell Press" }, { id: "3", name: "Dips" }, { id: "4", name: "Cable Fly" }] },
  { id: "2", date: "2026-04-15", duration_minutes: 50, notes: "Felt great today", exercises: [{ id: "5", name: "Squat" }, { id: "6", name: "Leg Press" }, { id: "7", name: "Leg Curl" }] },
  { id: "3", date: "2026-04-13", duration_minutes: 70, notes: null, exercises: [{ id: "8", name: "Deadlift" }, { id: "9", name: "Pull-ups" }, { id: "10", name: "Lat Pulldown" }, { id: "11", name: "Cable Row" }, { id: "12", name: "Dumbbell Curl" }] },
]

export default function WorkoutsPage() {

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Workouts</h1>
        <Link
          href="/workouts/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          + Log Workout
        </Link>
      </div>

      {workouts && workouts.length > 0 ? (
        <ul className="space-y-3">
          {workouts.map((w) => {
            const exercises = w.exercises as { id: string; name: string }[]
            return (
              <li key={w.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{w.date}</p>
                    <p className="text-sm text-gray-400 mt-1">
                      {exercises.map((e) => e.name).join(" · ") || "No exercises"}
                    </p>
                  </div>
                  <div className="text-right text-sm text-gray-400">
                    <p>{exercises.length} exercises</p>
                    {w.duration_minutes && <p>{w.duration_minutes} min</p>}
                  </div>
                </div>
                {w.notes && (
                  <p className="text-sm text-gray-500 mt-2">{w.notes}</p>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg mb-2">No workouts logged yet</p>
          <Link href="/workouts/new" className="text-blue-400 hover:text-blue-300 text-sm">
            Log your first workout →
          </Link>
        </div>
      )}
    </div>
  )
}
