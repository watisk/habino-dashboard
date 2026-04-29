import { useState } from 'react'
import { Search, AlertTriangle, DollarSign, Clock, TrendingUp, Award, CreditCard } from 'lucide-react'
import Header from '../../components/layout/Header'
import KPICard from '../../components/ui/KPICard'
import SectionCard from '../../components/ui/SectionCard'
import StatusBadge from '../../components/ui/StatusBadge'
import ProgressBar from '../../components/ui/ProgressBar'
import DonutChart from '../../components/charts/DonutChart'
import { employees, employeePortfolioStats, paymentHistory, Employee } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'

const timelineSteps = ['step_applied', 'step_eligible', 'step_renting', 'step_grooming', 'step_ready', 'step_purchased'] as const
const phaseToStep: Record<string, number> = {
  applied: 0, eligible: 1, renting: 2, grooming: 3, ready: 4, purchased: 5,
}

export default function AdminEmployeePage() {
  const { t, lang } = useLanguage()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Employee>(employees[0])

  const filtered = employees.filter(e => {
    const q = search.toLowerCase()
    return (lang === 'th' ? e.nameTh : e.nameEn).toLowerCase().includes(q) || e.company.toLowerCase().includes(q)
  })

  const kpis = [
    { icon: DollarSign, label: t('rentPaidTotal'), value: `฿${(employeePortfolioStats.rentPaidTotal / 1e6).toFixed(1)}M`, color: 'indigo' as const },
    { icon: Clock, label: t('avgInstallmentsPaid'), value: `${employeePortfolioStats.avgInstallmentsPaid} ${t('installmentsPaid')}`, color: 'green' as const },
    { icon: AlertTriangle, label: t('totalOverdueInstallments'), value: `${employeePortfolioStats.totalOverdue} ${t('overdueInstallments')}`, color: 'red' as const },
    { icon: TrendingUp, label: t('onTimePayment'), value: `${employeePortfolioStats.onTimeRate}%`, color: 'green' as const },
    { icon: CreditCard, label: t('totalRentCredit'), value: `฿${(employeePortfolioStats.totalRentCredit / 1e6).toFixed(1)}M`, color: 'purple' as const },
    { icon: Award, label: t('avgMortgageReadiness'), value: `${employeePortfolioStats.avgMortgageReadiness}%`, color: 'indigo' as const },
  ]

  const currentStep = phaseToStep[selected.phase] ?? 0

  return (
    <div>
      <Header title={t('employeePageTitle')} />
      <div className="p-6 space-y-5">
        {/* KPI row */}
        <div className="grid grid-cols-6 gap-4">
          {kpis.map(k => <KPICard key={k.label} {...k} />)}
        </div>

        {/* Employee list + detail */}
        <div className="grid grid-cols-5 gap-4">
          {/* List */}
          <div className="col-span-2">
            <SectionCard>
              <div className="relative mb-3">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder={t('searchEmployee')}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div className="space-y-1 max-h-96 overflow-y-auto">
                {filtered.map(emp => (
                  <button
                    key={emp.id}
                    onClick={() => setSelected(emp)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                      selected.id === emp.id ? 'bg-indigo-50 ring-1 ring-indigo-200' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold shrink-0">
                      {(lang === 'th' ? emp.nameTh : emp.nameEn).slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {lang === 'th' ? emp.nameTh : emp.nameEn}
                      </p>
                      <p className="text-xs text-gray-400 truncate">{emp.company}</p>
                    </div>
                    <StatusBadge phase={emp.phase} />
                  </button>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Detail */}
          <div className="col-span-3 space-y-4">
            <SectionCard title={t('employeeDetail')}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{lang === 'th' ? selected.nameTh : selected.nameEn}</h3>
                  <p className="text-sm text-gray-500">{selected.company}</p>
                </div>
                <StatusBadge phase={selected.phase} />
              </div>

              {/* Timeline */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">{t('milestones')}</p>
                <div className="flex items-center">
                  {timelineSteps.map((step, idx) => (
                    <div key={step} className="flex items-center flex-1 last:flex-none">
                      <div className={`flex flex-col items-center`}>
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                          idx < currentStep ? 'bg-indigo-600 border-indigo-600 text-white'
                          : idx === currentStep ? 'bg-white border-indigo-600 text-indigo-600'
                          : 'bg-white border-gray-200 text-gray-400'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className={`text-xs mt-1 text-center leading-tight ${idx <= currentStep ? 'text-indigo-600 font-medium' : 'text-gray-400'}`}>
                          {t(step)}
                        </span>
                      </div>
                      {idx < timelineSteps.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-1 mb-4 ${idx < currentStep ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini KPI grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400">{t('mortgageReadinessPct')}</p>
                  <DonutChart
                    data={[
                      { name: lang === 'th' ? 'พร้อมยื่นกู้' : 'Ready', value: selected.mortgageReadiness, color: '#4F46E5' },
                      { name: lang === 'th' ? 'ยังไม่พร้อม' : 'Not yet', value: 100 - selected.mortgageReadiness, color: '#E0E7FF' },
                    ]}
                    centerValue={`${selected.mortgageReadiness}%`}
                    height={110}
                  />
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 mb-2">{t('onTimeRate')}</p>
                  <p className="text-2xl font-bold text-gray-800">{selected.onTimeRate}%</p>
                  <ProgressBar value={selected.onTimeRate} color="bg-green-500" height="h-1.5" showPct={false} />
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 mb-2">{t('rentCreditAccum')}</p>
                  <p className="text-xl font-bold text-indigo-600">฿{selected.rentCredit.toLocaleString()}</p>
                  <ProgressBar value={selected.progressToOwnership} color="bg-indigo-500" height="h-1.5" showPct={false} />
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 mb-1">{t('docCompleteness')}</p>
                  <p className="text-xl font-bold text-gray-800">{selected.documentCompleteness}%</p>
                  <ProgressBar value={selected.documentCompleteness} color="bg-amber-500" height="h-1.5" showPct={false} />
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 mb-1">{t('monthsRemaining')}</p>
                  <p className="text-2xl font-bold text-gray-800">{selected.monthsToApply}</p>
                  <p className="text-xs text-gray-400">{t('months')}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-400 mb-1">{t('housingAffordScore')}</p>
                  <p className="text-2xl font-bold text-gray-800">{selected.housingAffordabilityScore}</p>
                  <ProgressBar value={selected.housingAffordabilityScore} color="bg-purple-500" height="h-1.5" showPct={false} />
                </div>
              </div>

              {/* Risk alert */}
              {selected.riskAlert && (
                <div className="mt-4 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700">{selected.riskAlert}</p>
                </div>
              )}
            </SectionCard>
          </div>
        </div>

        {/* Payment history table */}
        <SectionCard title={t('paymentHistory')}>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">{t('payMonth')}</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">{t('payAmount')}</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">{t('payDate')}</th>
                <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">{t('payStatus')}</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((row, i) => (
                <tr key={i} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                  <td className="py-2 px-3 text-gray-700">{lang === 'th' ? row.monthTh : row.monthEn}</td>
                  <td className="py-2 px-3 text-gray-700">฿{row.amount.toLocaleString()}</td>
                  <td className="py-2 px-3 text-gray-700">{row.date}</td>
                  <td className="py-2 px-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.onTime ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {row.onTime ? t('payOnTime') : t('payLate')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  )
}
