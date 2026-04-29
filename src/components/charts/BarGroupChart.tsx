import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

interface DataItem {
  name: string
  [key: string]: string | number
}

interface BarDef {
  key: string
  color: string
  label?: string
}

interface Props {
  data: DataItem[]
  bars: BarDef[]
  height?: number
  unit?: string
}

export default function BarGroupChart({ data, bars, height = 200, unit = '' }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} unit={unit} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}
          formatter={(val: number, name: string) => [`${val}${unit}`, name]}
        />
        {bars.length > 1 && <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />}
        {bars.map(bar => (
          <Bar key={bar.key} dataKey={bar.key} name={bar.label || bar.key} fill={bar.color} radius={[4, 4, 0, 0]} barSize={bars.length === 1 ? 28 : undefined} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
