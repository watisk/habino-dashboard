import { useLanguage } from '../../context/LanguageContext'
import { conversionRates } from '../../data/mock'

export default function HorizontalBarChart() {
  const { lang } = useLanguage()

  return (
    <div className="space-y-4">
      {conversionRates.map(item => (
        <div key={item.labelTh}>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-gray-600 font-medium">{lang === 'th' ? item.labelTh : item.labelEn}</span>
            <span className="font-bold text-gray-800">{item.value}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all"
              style={{ width: `${item.value}%`, backgroundColor: item.color }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
