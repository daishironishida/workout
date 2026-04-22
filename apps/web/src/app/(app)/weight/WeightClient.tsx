"use client"

import { useState } from "react"

type Log = { id: string; weight_kg: number; recorded_at: string }

export default function WeightClient({ initialLogs }: { initialLogs: Log[] }) {
  const [logs, setLogs] = useState(initialLogs)
  const [weight, setWeight] = useState("")
  const [saving, setSaving] = useState(false)

  async function handleAdd() {
    if (!weight) return
    setSaving(true)
    // デモ: ローカルstateのみ更新
    const newLog: Log = {
      id: String(Date.now()),
      weight_kg: parseFloat(weight),
      recorded_at: new Date().toISOString(),
    }
    setLogs([newLog, ...logs])
    setWeight("")
    setSaving(false)
  }

  const latest = logs[0]?.weight_kg
  const prev = logs[1]?.weight_kg
  const diff = latest && prev ? (latest - prev).toFixed(1) : null

  return (
    <div className="max-w-md space-y-6">
      <h1 className="text-2xl font-bold">Weight</h1>

      {latest && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <p className="text-sm text-gray-400 mb-1">Latest Weight</p>
          <p className="text-5xl font-bold">{latest} <span className="text-2xl text-gray-400">kg</span></p>
          {diff && (
            <p className={`text-sm mt-2 ${Number(diff) < 0 ? "text-green-400" : "text-red-400"}`}>
              {Number(diff) > 0 ? "+" : ""}{diff} kg from last
            </p>
          )}
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <label className="block text-sm text-gray-400 mb-2">Log Weight (kg)</label>
        <div className="flex gap-3">
          <input
            type="number"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="70.0"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={handleAdd}
            disabled={saving || !weight}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg px-5 py-3 font-medium transition-colors"
          >
            {saving ? "..." : "Log"}
          </button>
        </div>
      </div>

      {logs.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl divide-y divide-gray-800">
          {logs.map((log) => (
            <div key={log.id} className="flex justify-between items-center px-5 py-3">
              <span className="text-gray-400 text-sm">
                {new Date(log.recorded_at).toLocaleDateString("en-US")}
              </span>
              <span className="font-semibold">{log.weight_kg} kg</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
