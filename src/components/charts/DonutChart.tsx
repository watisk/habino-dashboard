import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

interface DataItem {
  name: string
  value: number
  color: string
}

interface Props {
  data: DataItem[]
  centerLabel?: string
  centerValue?: string | number
  height?: number
}

export default function DonutChart({ data, centerLabel, centerValue, height = 180 }: Props) {
  const showLegend = data.some(d => d.name)

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={height * 0.28}
              outerRadius={height * 0.42}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}
              formatter={(val: number) => val.toLocaleString()}
            />
          </PieChart>
        </ResponsiveContainer>

        {(centerLabel || centerValue !== undefined) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {centerValue !== undefined && (
              <span className="text-lg font-bold text-gray-800">{centerValue}</span>
            )}
            {centerLabel && <span className="text-xs text-gray-500">{centerLabel}</span>}
          </div>
        )}
      </div>

      {/* Custom legend — 16px gap from chart */}
      {showLegend && (
        <div className="flex items-center gap-4 mt-4">
          {data.map((entry, i) => (
            entry.name ? (
              <div key={i} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                <span className="text-xs text-gray-600">{entry.name}</span>
              </div>
            ) : null
          ))}
        </div>
      )}
    </div>
  )
}
