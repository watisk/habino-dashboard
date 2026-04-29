import { useState } from 'react'
import { Users, CheckCircle, Percent, Home, TrendingUp, Building2, ChevronDown, AlertTriangle } from 'lucide-react'
import Header from '../../components/layout/Header'
import KPICard from '../../components/ui/KPICard'
import SectionCard from '../../components/ui/SectionCard'
import StatusBadge from '../../components/ui/StatusBadge'
import DonutChart from '../../components/charts/DonutChart'
import BarGroupChart from '../../components/charts/BarGroupChart'
import { companyData, companies, hrCompanyName, hrCompanyEmployees, Employee } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

// Semi-donut / gauge for housing stress score
function HousingStressGauge({ score }: { score: number }) {
  const max = 10
  const pct = score / max
  const filled = pct
  const empty = 1 - pct
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={[
                { value: filled },
                { value: empty },
              ]}
              cx="50%"
              cy="50%"
              innerRadius={42}
              outerRadius={56}
              startAngle={180}
              endAngle={0}
              dataKey="value"
              strokeWidth={0}
            >
              <Cell fill="#F59E0B" />
              <Cell fill="#F3F4F6" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: 12 }}>
          <span className="text-2xl font-bold text-gray-800">{score}</span>
          <span className="text-xs text-gray-400">/ 10</span>
        </div>
      </div>
      <div className="mt-1 px-3 py-1 bg-amber-100 rounded-full">
        <span className="text-xs font-semibold text-amber-700">Score : {score}</span>
      </div>
    </div>
  )
}

export default function AdminCompanyPage() {
  const { t, lang } = useLanguage()
  const { user } = useAuth()
  const isAdmin = user?.role === 'habino_admin'
  const [selectedCompany, setSelectedCompany] = useState(companyData.name)
  const [searchEmp, setSearchEmp] = useState('')

  const pageTitle = isAdmin ? t('companyPageTitle') : hrCompanyName
  const pageSubtitle = isAdmin ? t('companyPageSubtitleAdmin') : t('companyPageSubtitleHR')

  const kpis = [
    { icon: Users,        label: t('appliedCount'),        value: companyData.totalApplied.toLocaleString(), color: 'indigo' as const },
    { icon: CheckCircle,  label: t('passedEligibility'),   value: companyData.passedEligibility.toLocaleString(), color: 'green' as const },
    { icon: Percent,      label: t('participationRate'),   value: `${companyData.participationRate}%`, color: 'indigo' as const },
    { icon: Home,         label: t('inRentalPhase'),       value: companyData.inRentalPhase, color: 'purple' as const },
    { icon: TrendingUp,   label: t('mortgageReadyCount'),  value: companyData.mortgageReady, color: 'amber' as const },
    { icon: Building2,    label: t('purchasedCount'),      value: companyData.purchased, color: 'green' as const },
  ]

  const riskData = [
    { name: t('riskGreen'),  value: companyData.riskCohort.green,  color: '#10B981' },
    { name: t('riskYellow'), value: companyData.riskCohort.yellow, color: '#F59E0B' },
    { name: t('riskRed'),    value: companyData.riskCohort.red,    color: '#EF4444' },
  ]

  const branchData = companyData.byBranch.map(b => ({
    name: lang === 'th' ? b.nameTh : b.nameEn,
    [lang === 'th' ? 'พนักงาน' : 'Employees']: b.value,
  }))

  const incomeData = companyData.byIncomeBand.map(b => ({
    name: b.band,
    [lang === 'th' ? 'พนักงาน' : 'Employees']: b.value,
  }))

  const tenureData = companyData.retentionTenure.map(d => ({
    name: lang === 'th' ? d.nameTh : d.nameEn,
    [lang === 'th' ? 'อายุงาน (ปี)' : 'Tenure (yrs)']: d.value,
    fill: d.color,
  }))

  const conversionData = companyData.conversionRateByStage.map(d => ({
    name: lang === 'th' ? d.stageTh : d.stageEn,
    '%': d.pct,
  }))

  const turnoverData = companyData.turnoverComparison.map(d => ({
    name: lang === 'th' ? d.nameTh : d.nameEn,
    'Turnover %': d.value,
  }))

  const filteredEmp = hrCompanyEmployees.filter(e => {
    const q = searchEmp.toLowerCase()
    return (lang === 'th' ? e.nameTh : e.nameEn).toLowerCase().includes(q)
  })

  return (
    <div>
      <Header title={pageTitle} subtitle={pageSubtitle} />
      <div className="p-6 space-y-5">
        {/* Company selector — admin only */}
        {isAdmin && (
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-600">{t('selectCompany')}:</label>
            <div className="relative">
              <select
                value={selectedCompany}
                onChange={e => setSelectedCompany(e.target.value)}
                className="pl-4 pr-10 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 appearance-none cursor-pointer"
              >
                {companies.map(c => <option key={c}>{c}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        )}

        {/* KPI row */}
        <div className="grid grid-cols-6 gap-4">
          {kpis.map(k => <KPICard key={k.label} {...k} />)}
        </div>

        {/* ─── HR extra: Employee list ─── */}
        {!isAdmin && (
          <SectionCard title={t('employeeListTitle')}>
            <div className="mb-3 relative">
              <input
                value={searchEmp}
                onChange={e => setSearchEmp(e.target.value)}
                placeholder="ค้นหาพนักงาน..."
                className="w-full pl-4 pr-4 py-2 text-sm bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">ชื่อพนักงาน</th>
                    <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">สถานะ</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-gray-500">Readiness</th>
                    <th className="text-right py-2 px-3 text-xs font-semibold text-gray-500">On-time %</th>
                    <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500">แจ้งเตือน</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmp.map((emp, i) => (
                    <tr key={emp.id} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-gray-50/40' : ''}`}>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold shrink-0">
                            {(lang === 'th' ? emp.nameTh : emp.nameEn).slice(0, 2)}
                          </div>
                          <span className="font-medium text-gray-800">{lang === 'th' ? emp.nameTh : emp.nameEn}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3"><StatusBadge phase={emp.phase} /></td>
                      <td className="py-2.5 px-3 text-right">
                        <span className={`font-semibold ${emp.mortgageReadiness >= 75 ? 'text-green-600' : emp.mortgageReadiness >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                          {emp.mortgageReadiness}%
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <span className={`font-semibold ${emp.onTimeRate >= 90 ? 'text-green-600' : emp.onTimeRate >= 75 ? 'text-amber-600' : 'text-red-500'}`}>
                          {emp.onTimeRate}%
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        {emp.riskAlert ? (
                          <div className="flex items-center gap-1 text-amber-600 text-xs">
                            <AlertTriangle size={12} />
                            <span>{emp.riskAlert}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        )}

        {/* Conversion Rate by Stage + Risk Cohort */}
        <div className="grid grid-cols-2 gap-4">
          <SectionCard title={t('conversionByStage')}>
            <div className="space-y-3">
              {companyData.conversionRateByStage.map(item => (
                <div key={item.stageTh}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-600">{lang === 'th' ? item.stageTh : item.stageEn}</span>
                    <span className="font-bold text-gray-800">{item.pct}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div
                      className="h-3 rounded-full"
                      style={{ width: `${item.pct}%`, background: 'linear-gradient(90deg, #4F46E5, #7C3AED)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title={t('riskCohortTitle')}>
            <DonutChart
              data={riskData}
              centerValue={companyData.riskCohort.green + companyData.riskCohort.yellow + companyData.riskCohort.red}
              centerLabel="total"
              height={200}
            />
          </SectionCard>
        </div>

        {/* Participation by Branch + by Income */}
        <div className="grid grid-cols-2 gap-4">
          <SectionCard title={t('byBranchTitle')}>
            <BarGroupChart
              data={branchData}
              bars={[{ key: lang === 'th' ? 'พนักงาน' : 'Employees', color: '#4F46E5' }]}
              height={180}
            />
          </SectionCard>

          <SectionCard title={t('byIncomeTitle')}>
            <BarGroupChart
              data={incomeData}
              bars={[{ key: lang === 'th' ? 'พนักงาน' : 'Employees', color: '#7C3AED' }]}
              height={180}
            />
          </SectionCard>
        </div>

        {/* Retention Proxy (Tenure) + Housing Stress Proxy */}
        <div className="grid grid-cols-2 gap-4">
          <SectionCard title={t('retentionTenureTitle')}>
            <div className="mb-3 text-xs text-gray-500">
              {lang === 'th'
                ? 'อายุงานเฉลี่ยของผู้เข้าร่วม vs ไม่เข้าร่วมโครงการ'
                : 'Average tenure of participants vs non-participants'}
            </div>
            <BarGroupChart
              data={companyData.retentionTenure.map(d => ({
                name: lang === 'th' ? d.nameTh : d.nameEn,
                [t('years')]: d.value,
              }))}
              bars={[{
                key: t('years'),
                color: '#4F46E5',
              }]}
              height={160}
              unit={` ${t('years')}`}
            />
            <div className="grid grid-cols-2 gap-3 mt-3">
              {companyData.retentionTenure.map(d => (
                <div key={d.nameTh} className="rounded-xl p-3 text-center" style={{ backgroundColor: d.color + '15', borderLeft: `3px solid ${d.color}` }}>
                  <p className="text-xs text-gray-500 leading-tight">{lang === 'th' ? d.nameTh : d.nameEn}</p>
                  <p className="text-2xl font-bold mt-1" style={{ color: d.color }}>{d.value}</p>
                  <p className="text-xs text-gray-400">{t('years')}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title={t('housingStressTitle')}>
            <p className="text-xs text-gray-500 mb-4">{t('housingStressDesc')}</p>
            <div className="flex flex-col items-center justify-center py-2">
              <HousingStressGauge score={companyData.housingStressScore} />
              <p className="text-xs text-gray-500 mt-3 text-center max-w-48">
                {lang === 'th'
                  ? 'คะแนนสะท้อนความเครียดด้านที่อยู่อาศัย: 1 = เครียดน้อย, 10 = เครียดมาก'
                  : 'Score reflects housing stress: 1 = low stress, 10 = high stress'}
              </p>
            </div>
          </SectionCard>
        </div>

        {/* On-time payment aggregate + Turnover comparison */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center shrink-0">
              <CheckCircle size={28} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{t('onTimePaymentAggregate')}</p>
              <p className="text-4xl font-bold text-gray-900">{companyData.onTimePaymentRate}%</p>
              <p className="text-xs text-gray-400 mt-1">
                {lang === 'th' ? 'ภาพรวมพนักงานทั้งบริษัท' : 'Across all company employees'}
              </p>
            </div>
          </div>

          <SectionCard title={t('retentionTitle')}>
            <BarGroupChart
              data={turnoverData}
              bars={[{ key: 'Turnover %', color: '#4F46E5' }]}
              height={130}
              unit="%"
            />
          </SectionCard>
        </div>

        {/* ROI + HR workload */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-5 border border-indigo-100">
            <p className="text-sm font-semibold text-indigo-700 mb-1">{t('roiTitle')} (เบื้องต้น)</p>
            <p className="text-3xl font-bold text-indigo-800 mb-2">{t('roiValue')}</p>
            <div className="text-xs text-indigo-600 space-y-1">
              <p>• ลดต้นทุนการสรรหาพนักงาน 28%</p>
              <p>• ลดอัตราการลาออก 7.6 percentage point</p>
              <p>• เพิ่มความพึงพอใจพนักงาน 34%</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-5 border border-green-100">
            <p className="text-sm font-semibold text-green-700 mb-1">{t('hrWorkloadTitle')}</p>
            <p className="text-3xl font-bold text-green-800 mb-2">{t('hrWorkloadValue')}</p>
            <div className="text-xs text-green-600 space-y-1">
              <p>• ประหยัดค่าจ้าง HR ≈ ฿72,000/ไตรมาส</p>
              <p>• ลดเวลาการจัดการเอกสาร 65%</p>
              <p>• Automated reporting ประหยัด 40 ชม.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
