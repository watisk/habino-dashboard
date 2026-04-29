import { Users, Building2, Home, CheckCircle, TrendingUp, Clock, Zap } from 'lucide-react'
import Header from '../../components/layout/Header'
import KPICard from '../../components/ui/KPICard'
import SectionCard from '../../components/ui/SectionCard'
import AreaTrendChart from '../../components/charts/AreaTrendChart'
import HorizontalBarChart from '../../components/charts/HorizontalBarChart'
import { adminStats, funnelData } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'

export default function AdminHomePage() {
  const { t, lang } = useLanguage()

  const kpis = [
    { icon: Users, label: t('totalEmployees'), value: adminStats.totalEmployees.toLocaleString(), subLabel: t('totalEmployeesSub'), color: 'indigo' as const },
    { icon: Building2, label: t('activeCompanies'), value: adminStats.activeCompanies, subLabel: t('activeCompaniesSub'), color: 'green' as const },
    { icon: Home, label: t('rentingEmployees'), value: adminStats.rentingEmployees.toLocaleString(), subLabel: t('rentingEmployeesSub'), color: 'purple' as const },
    { icon: CheckCircle, label: t('mortgageReady'), value: adminStats.mortgageReady.toLocaleString(), subLabel: t('mortgageReadySub'), color: 'amber' as const },
    { icon: Home, label: t('homePurchased'), value: adminStats.homePurchased, subLabel: t('homePurchasedSub'), color: 'green' as const },
    { icon: Clock, label: t('onTimePayment'), value: `${adminStats.onTimePaymentRate}%`, subLabel: t('onTimePaymentSub'), color: 'indigo' as const },
  ]

  return (
    <div>
      <Header title={t('homeTitle')} subtitle={t('homeSubtitle')} />
      <div className="p-6 space-y-5">
        {/* KPI row */}
        <div className="grid grid-cols-6 gap-4">
          {kpis.map(kpi => (
            <KPICard key={kpi.label} {...kpi} />
          ))}
        </div>

        {/* Mortgage Readiness highlight */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-600 mb-1">{t('mortgageReadinessTitle')}</p>
            <p className="text-5xl font-bold text-gray-900 mb-3">{adminStats.avgMortgageReadiness}%</p>
            <div className="flex gap-6">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 w-3 h-3 rounded-full bg-indigo-600 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">{t('readyToApply')} (Readiness ≥ 75%)</p>
                  <p className="text-lg font-bold text-indigo-600">{adminStats.readyToApply.toLocaleString()} {t('people')}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-1.5 w-3 h-3 rounded-full bg-purple-400 shrink-0" />
                <div>
                  <p className="text-xs text-gray-400">{t('needGrooming')} (Readiness &lt; 75%)</p>
                  <p className="text-lg font-bold text-purple-500">{adminStats.needGrooming.toLocaleString()} {t('people')}</p>
                </div>
              </div>
            </div>
          </div>
          <Zap size={64} className="text-indigo-200" strokeWidth={1} />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Funnel */}
          <SectionCard title={t('funnelTitle')}>
            <div className="space-y-3">
              {funnelData.map(item => (
                <div key={item.labelTh}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">{lang === 'th' ? item.labelTh : item.labelEn}</span>
                    <span className="text-gray-500">{item.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                      <div
                        className="h-6 rounded-full flex items-center justify-end pr-2 transition-all"
                        style={{
                          width: `${item.pct}%`,
                          background: 'linear-gradient(90deg, #4F46E5, #7C3AED)',
                        }}
                      >
                        <span className="text-white text-xs font-bold">{item.pct}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Conversion Rates */}
          <SectionCard title={t('conversionTitle')}>
            <HorizontalBarChart />
          </SectionCard>

          {/* Trend */}
          <SectionCard title={t('trendTitle')}>
            <AreaTrendChart />
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
