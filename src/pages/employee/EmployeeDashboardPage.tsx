import { DollarSign, TrendingUp, Clock, CreditCard, Calendar, FileCheck, AlertTriangle, Banknote, AlertCircle } from 'lucide-react'
import Header from '../../components/layout/Header'
import SectionCard from '../../components/ui/SectionCard'
import ProgressBar from '../../components/ui/ProgressBar'
import StatusBadge from '../../components/ui/StatusBadge'
import DonutChart from '../../components/charts/DonutChart'
import { employees, paymentHistory } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'

const timelineSteps = ['step_applied', 'step_eligible', 'step_renting', 'step_grooming', 'step_ready', 'step_purchased'] as const
const phaseToStep: Record<string, number> = {
  applied: 0, eligible: 1, renting: 2, grooming: 3, ready: 4, purchased: 5,
}

export default function EmployeeDashboardPage() {
  const { t, lang } = useLanguage()
  const { user } = useAuth()

  // Use first employee as the logged-in employee's data
  const emp = employees[0]
  const currentStep = phaseToStep[emp.phase] ?? 0

  return (
    <div>
      <Header title={t('myDashboardTitle')} subtitle={t('myDashboardSubtitle')} />
      <div className="p-6 space-y-5">
        {/* Hero card */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-white text-xl font-bold">
                สม
              </div>
              <div>
                <h2 className="text-xl font-bold">{lang === 'th' ? emp.nameTh : emp.nameEn}</h2>
                <p className="text-indigo-200 text-sm">{emp.company}</p>
              </div>
            </div>
            <StatusBadge phase={emp.phase} />
          </div>

          {/* Timeline */}
          <div className="flex items-center">
            {timelineSteps.map((step, idx) => (
              <div key={step} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                    idx < currentStep ? 'bg-white border-white text-indigo-700'
                    : idx === currentStep ? 'bg-transparent border-white text-white'
                    : 'bg-transparent border-white/30 text-white/40'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className={`text-xs mt-1 text-center leading-tight ${idx <= currentStep ? 'text-white font-medium' : 'text-white/40'}`}>
                    {t(step)}
                  </span>
                </div>
                {idx < timelineSteps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-1 mb-4 ${idx < currentStep ? 'bg-white' : 'bg-white/20'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Risk alert */}
        {emp.riskAlert && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700">{emp.riskAlert}</p>
          </div>
        )}

        {/* KPI grid 3×3 */}
        <div className="grid grid-cols-3 gap-4">
          {/* Rent paid + installments paid */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
                <DollarSign size={16} className="text-indigo-600" />
              </div>
              <p className="text-xs text-gray-500">{t('rentPaidCumulative')}</p>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">฿{emp.rentPaid.toLocaleString()}</p>
            <p className="text-sm text-indigo-600 font-medium mb-2">
              {emp.installmentsPaid} {t('installmentsPaidCount')} ({t('terms')})
            </p>
            <ProgressBar value={emp.progressToOwnership} color="bg-indigo-500" height="h-2" showPct={false} />
            <p className="text-xs text-gray-400 mt-1">{emp.progressToOwnership}% {t('progressTitle')}</p>
          </SectionCard>

          {/* Mortgage Readiness donut */}
          <SectionCard>
            <p className="text-xs text-gray-500 mb-1">{t('mortgageReadinessPct')}</p>
            <DonutChart
              data={[
                { name: lang === 'th' ? 'พร้อมยื่นกู้' : 'Ready', value: emp.mortgageReadiness, color: '#4F46E5' },
                { name: lang === 'th' ? 'ยังไม่พร้อม' : 'Not yet', value: 100 - emp.mortgageReadiness, color: '#E0E7FF' },
              ]}
              centerValue={`${emp.mortgageReadiness}%`}
              height={130}
            />
          </SectionCard>

          {/* On-time rate */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <TrendingUp size={16} className="text-green-600" />
              </div>
              <p className="text-xs text-gray-500">{t('onTimeRate')}</p>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">{emp.onTimeRate}%</p>
            <ProgressBar value={emp.onTimeRate} color="bg-green-500" height="h-2" showPct={false} />
          </SectionCard>

          {/* Rent credit */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
                <CreditCard size={16} className="text-purple-600" />
              </div>
              <p className="text-xs text-gray-500">{t('rentCreditAccum')}</p>
            </div>
            <p className="text-2xl font-bold text-indigo-700 mb-1">฿{emp.rentCredit.toLocaleString()}</p>
            <ProgressBar value={emp.rentCredit} max={emp.rentCredit + emp.remainingCredit} color="bg-purple-500" height="h-2" showPct={false} />
            <p className="text-xs text-gray-400 mt-1">{t('creditRemaining')}: ฿{emp.remainingCredit.toLocaleString()}</p>
          </SectionCard>

          {/* Months remaining */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                <Calendar size={16} className="text-amber-600" />
              </div>
              <p className="text-xs text-gray-500">{t('monthsRemaining')}</p>
            </div>
            <p className="text-4xl font-bold text-gray-900">{emp.monthsToApply}</p>
            <p className="text-sm text-gray-400">{t('months')}</p>
          </SectionCard>

          {/* Doc completeness */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center">
                <FileCheck size={16} className="text-teal-600" />
              </div>
              <p className="text-xs text-gray-500">{t('docCompleteness')}</p>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-2">{emp.documentCompleteness}%</p>
            <ProgressBar value={emp.documentCompleteness} color="bg-teal-500" height="h-2" showPct={false} />
          </SectionCard>

          {/* Overdue installments + avg days late */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                <AlertCircle size={16} className="text-red-500" />
              </div>
              <p className="text-xs text-gray-500">{t('overdueInstallmentsCount')}</p>
            </div>
            <div className="flex items-end gap-3 mb-3">
              <div>
                <p className="text-3xl font-bold text-red-500">{emp.installmentsOverdue}</p>
                <p className="text-xs text-gray-400">{t('terms')}</p>
              </div>
              <div className="pb-1 border-l border-gray-200 pl-3">
                <p className="text-xl font-bold text-orange-500">{emp.avgDaysLate}</p>
                <p className="text-xs text-gray-400">{t('avgDaysLate')}</p>
              </div>
            </div>
            {emp.installmentsOverdue === 0
              ? <p className="text-xs text-green-600 font-medium">✓ ไม่มีงวดค้างชำระ</p>
              : <p className="text-xs text-red-500">เฉลี่ยค้าง {emp.avgDaysLate} {t('days')}/งวด</p>
            }
          </SectionCard>

          {/* Estimated loan affordability */}
          <SectionCard>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                <Banknote size={16} className="text-green-600" />
              </div>
              <p className="text-xs text-gray-500">{t('estimatedAffordabilityLabel')}</p>
            </div>
            <p className="text-2xl font-bold text-green-700 mb-1">
              ฿{emp.estimatedAffordability.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400 mb-2">{t('estimatedAffordabilityDesc')}</p>
            <ProgressBar value={emp.estimatedAffordability} max={20000} color="bg-green-500" height="h-2" showPct={false} />
          </SectionCard>
        </div>

        {/* Progress toward ownership */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">{t('progressTitle')}</h3>
          <div className="mb-3">
            <ProgressBar value={emp.progressToOwnership} color="bg-indigo-600" height="h-4" />
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>{t('creditAccum')}: <strong className="text-indigo-700">฿{emp.rentCredit.toLocaleString()}</strong></span>
            <span>{t('creditRemaining')}: <strong className="text-gray-500">฿{emp.remainingCredit.toLocaleString()}</strong></span>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500">{t('housingAffordScore')}</span>
            <div className="flex items-center gap-3">
              <ProgressBar value={emp.housingAffordabilityScore} color="bg-indigo-500" height="h-2" showPct={false} />
              <span className="text-lg font-bold text-gray-800 w-16 text-right">{emp.housingAffordabilityScore}/100</span>
            </div>
          </div>
        </div>

        {/* Payment history */}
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
                  <td className="py-2.5 px-3 text-gray-700">{lang === 'th' ? row.monthTh : row.monthEn}</td>
                  <td className="py-2.5 px-3 text-gray-700">฿{row.amount.toLocaleString()}</td>
                  <td className="py-2.5 px-3 text-gray-700">{row.date}</td>
                  <td className="py-2.5 px-3">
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
