import Link from "next/link"

const MOCK_WORKOUTS = [
  { id: "1", date: "2026-04-17", duration_minutes: 65, exerciseCount: 4 },
  { id: "2", date: "2026-04-15", duration_minutes: 50, exerciseCount: 3 },
  { id: "3", date: "2026-04-13", duration_minutes: 70, exerciseCount: 5 },
]

export default function DashboardPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Latest Weight" value="72.3 kg" sub="-0.5 kg from last" href="/weight" />
        <StatCard label="Today's Protein" value="145 g" sub="1,850 kcal" href="/nutrition" />
        <StatCard label="This Week's Workouts" value="3 sessions" href="/workouts" />
      </div>

      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">Recent Workouts</h2>
          <Link href="/workouts/new" className="text-sm text-blue-400 hover:text-blue-300">
            + Log Workout
          </Link>
        </div>
        <ul className="space-y-3">
          {MOCK_WORKOUTS.map((w) => (
            <li key={w.id} className="flex justify-between items-center text-sm">
              <span className="text-gray-300">{w.date}</span>
              <span className="text-gray-400">
                {w.exerciseCount} exercises · {w.duration_minutes} min
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-xl p-5 border border-blue-800">
        <h2 className="font-semibold mb-2">AI Personal Trainer</h2>
        <p className="text-sm text-blue-300 mb-3">
          Get advice on your training and nutrition
        </p>
        <Link
          href="/trainer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
        >
          Start Chat
        </Link>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  sub,
  href,
}: {
  label: string
  value: string
  sub?: string
  href: string
}) {
  return (
    <Link href={href} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-colors block">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-xl font-bold">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </Link>
  )
}
