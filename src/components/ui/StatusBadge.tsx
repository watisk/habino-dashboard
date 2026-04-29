import { EmployeePhase } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'
import { TranslationKey } from '../../data/translations'

const phaseConfig: Record<EmployeePhase, { bg: string; text: string; key: TranslationKey }> = {
  applied:   { bg: 'bg-gray-100',   text: 'text-gray-600',   key: 'status_applied' },
  eligible:  { bg: 'bg-blue-100',   text: 'text-blue-700',   key: 'status_eligible' },
  renting:   { bg: 'bg-yellow-100', text: 'text-yellow-700', key: 'status_renting' },
  grooming:  { bg: 'bg-amber-100',  text: 'text-amber-700',  key: 'status_grooming' },
  ready:     { bg: 'bg-green-100',  text: 'text-green-700',  key: 'status_ready' },
  purchased: { bg: 'bg-purple-100', text: 'text-purple-700', key: 'status_purchased' },
}

export default function StatusBadge({ phase }: { phase: EmployeePhase }) {
  const { t } = useLanguage()
  const cfg = phaseConfig[phase]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}>
      {t(cfg.key)}
    </span>
  )
}
