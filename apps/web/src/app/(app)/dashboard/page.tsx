import Link from "next/link"

const MOCK_WORKOUTS = [
  { id: "1", date: "2026-04-17", duration_minutes: 65, exerciseCount: 4 },
  { id: "2", date: "2026-04-15", duration_minutes: 50, exerciseCount: 3 },
  { id: "3", date: "2026-04-13", duration_minutes: 70, exerciseCount: 5 },
]

export default function DashboardPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">ダッシュボード</h1>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="最新体重" value="72.3 kg" sub="前回比 -0.5 kg" href="/weight" />
        <StatCard label="今日のタンパク質" value="145 g" sub="1,850 kcal" href="/nutrition" />
        <StatCard label="今週のトレーニング" value="3 回" href="/workouts" />
      </div>

      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">最近のワークアウト</h2>
          <Link href="/workouts/new" className="text-sm text-blue-400 hover:text-blue-300">
            + 記録する
          </Link>
        </div>
        <ul className="space-y-3">
          {MOCK_WORKOUTS.map((w) => (
            <li key={w.id} className="flex justify-between items-center text-sm">
              <span className="text-gray-300">{w.date}</span>
              <span className="text-gray-400">
                {w.exerciseCount} 種目 · {w.duration_minutes} 分
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-xl p-5 border border-blue-800">
        <h2 className="font-semibold mb-2">AIパーソナルトレーナー</h2>
        <p className="text-sm text-blue-300 mb-3">
          トレーニングや食事についてアドバイスをもらいましょう
        </p>
        <Link
          href="/trainer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
        >
          チャットを開始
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
