import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useLanguage } from '../../context/LanguageContext'
import { trendData } from '../../data/mock'

export default function AreaTrendChart() {
  const { lang, t } = useLanguage()
  const data = trendData.map(d => ({
    name: lang === 'th' ? d.monthTh : d.monthEn,
    [t('applied')]: d.applied,
    [t('renting')]: d.renting,
    [t('purchased')]: d.purchased,
  }))

  const appliedKey = t('applied')
  const rentingKey = t('renting')
  const purchasedKey = t('purchased')

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorApplied" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorRenting" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPurchased" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} />
        <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
        <Area type="monotone" dataKey={appliedKey} stroke="#4F46E5" fill="url(#colorApplied)" strokeWidth={2} dot={{ r: 3, fill: '#4F46E5' }} />
        <Area type="monotone" dataKey={rentingKey} stroke="#7C3AED" fill="url(#colorRenting)" strokeWidth={2} dot={{ r: 3, fill: '#7C3AED' }} />
        <Area type="monotone" dataKey={purchasedKey} stroke="#10B981" fill="url(#colorPurchased)" strokeWidth={2} dot={{ r: 3, fill: '#10B981' }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
