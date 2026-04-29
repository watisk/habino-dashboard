import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

type CardColor = 'indigo' | 'green' | 'amber' | 'red' | 'purple'

interface Props {
  icon: LucideIcon
  label: string
  value: string | number
  subLabel?: string
  trend?: number
  color?: CardColor
}

const colorMap: Record<CardColor, { bg: string; icon: string; text: string }> = {
  indigo: { bg: 'bg-indigo-50', icon: 'text-indigo-600', text: 'text-indigo-600' },
  green: { bg: 'bg-green-50', icon: 'text-green-600', text: 'text-green-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600', text: 'text-amber-600' },
  red: { bg: 'bg-red-50', icon: 'text-red-600', text: 'text-red-600' },
  purple: { bg: 'bg-purple-50', icon: 'text-purple-600', text: 'text-purple-600' },
}

export default function KPICard({ icon: Icon, label, value, subLabel, trend, color = 'indigo' }: Props) {
  const c = colorMap[color]

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs text-gray-500 font-medium leading-tight">{label}</p>
        <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center shrink-0`}>
          <Icon size={17} className={c.icon} />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 leading-none">{value}</p>
        {subLabel && <p className="text-xs text-gray-400 mt-1.5">{subLabel}</p>}
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-500'}`}>
          {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{trend >= 0 ? '+' : ''}{trend}%</span>
        </div>
      )}
    </div>
  )
}
