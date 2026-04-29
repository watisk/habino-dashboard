interface Props {
  value: number
  max?: number
  label?: string
  color?: string
  showPct?: boolean
  height?: string
}

export default function ProgressBar({ value, max = 100, label, color = 'bg-indigo-600', showPct = true, height = 'h-2' }: Props) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="w-full">
      {(label || showPct) && (
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          {label && <span>{label}</span>}
          {showPct && <span className="font-medium">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-gray-100 rounded-full ${height}`}>
        <div
          className={`${color} ${height} rounded-full transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
