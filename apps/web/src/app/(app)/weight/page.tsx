import WeightClient from "./WeightClient"

const MOCK_LOGS = [
  { id: "1", weight_kg: 72.3, recorded_at: "2026-04-18T08:00:00Z" },
  { id: "2", weight_kg: 72.8, recorded_at: "2026-04-17T08:00:00Z" },
  { id: "3", weight_kg: 73.1, recorded_at: "2026-04-16T08:00:00Z" },
  { id: "4", weight_kg: 73.0, recorded_at: "2026-04-15T08:00:00Z" },
  { id: "5", weight_kg: 73.5, recorded_at: "2026-04-14T08:00:00Z" },
]

export default function WeightPage() {
  return <WeightClient initialLogs={MOCK_LOGS} />
}
