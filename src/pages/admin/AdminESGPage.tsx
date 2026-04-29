import { Users, Home, Percent, TrendingUp, Shield, Heart, MapPin, Truck, CreditCard, Download, FileText, BarChart2 } from 'lucide-react'
import Header from '../../components/layout/Header'
import KPICard from '../../components/ui/KPICard'
import SectionCard from '../../components/ui/SectionCard'
import ProgressBar from '../../components/ui/ProgressBar'
import BarGroupChart from '../../components/charts/BarGroupChart'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { esgData } from '../../data/mock'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'

export default function AdminESGPage() {
  const { t, lang } = useLanguage()
  const { user } = useAuth()
  const isAdmin = user?.role === 'habino_admin'

  const kpis = [
    { icon: Users, label: t('totalEmployees'), value: esgData.employeesAccessed.toLocaleString(), color: 'indigo' as const },
    { icon: TrendingUp, label: t('startedCredit'), value: esgData.startedBuildingCredit.toLocaleString(), color: 'green' as const },
    { icon: Home, label: t('homePurchased'), value: esgData.purchasedHome, color: 'purple' as const },
    { icon: Percent, label: t('housingAccessRate'), value: `${esgData.housingAccessRate}%`, color: 'amber' as const },
    { icon: Home, label: t('newHomeownerRate'), value: `${esgData.newHomeownerRate}%`, color: 'green' as const },
    { icon: Shield, label: t('governanceScore'), value: `${esgData.governanceComplianceScore}%`, color: 'indigo' as const },
  ]

  const housingByIncomeData = esgData.housingByIncome.map(d => ({
    name: d.band,
    [lang === 'th' ? 'เข้าถึงโครงการ' : 'Accessed']: d.accessed,
    [lang === 'th' ? 'ซื้อบ้านสำเร็จ' : 'Purchased']: d.purchased,
  }))

  const finStabilityData = esgData.financialStabilityTrend.map(d => ({
    name: lang === 'th' ? d.monthTh : d.monthEn,
    [t('before')]: d.before,
    [t('after')]: d.after,
  }))

  const workforceData = esgData.workforceStabilityTrend.map(d => ({
    name: lang === 'th' ? d.monthTh : d.monthEn,
    'Habino': d.habino,
    [t('industryAvg')]: d.industry,
  }))

  return (
    <div>
      <Header
        title={t('esgPageTitle')}
        subtitle={isAdmin ? t('esgPageSubtitleAdmin') : t('esgPageSubtitleHR')}
      />
      <div className="p-6 space-y-5">
        {/* KPI row */}
        <div className="grid grid-cols-6 gap-4">
          {kpis.map(k => <KPICard key={k.label} {...k} />)}
        </div>

        {/* Charts 2×2 */}
        <div className="grid grid-cols-2 gap-4">
          {/* Housing by income */}
          <SectionCard title={t('housingByIncome')}>
            <BarGroupChart
              data={housingByIncomeData}
              bars={[
                { key: lang === 'th' ? 'เข้าถึงโครงการ' : 'Accessed', color: '#4F46E5' },
                { key: lang === 'th' ? 'ซื้อบ้านสำเร็จ' : 'Purchased', color: '#10B981' },
              ]}
              height={180}
            />
          </SectionCard>

          {/* Financial stability */}
          <SectionCard title={t('financialStability')}>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={finStabilityData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gBefore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9CA3AF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#9CA3AF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey={t('before')} stroke="#9CA3AF" fill="url(#gBefore)" strokeWidth={2} />
                <Area type="monotone" dataKey={t('after')} stroke="#4F46E5" fill="url(#gAfter)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </SectionCard>

          {/* Well-being */}
          <SectionCard title={t('wellbeing')}>
            <div className="space-y-4 pt-2">
              {esgData.wellbeingData.map(d => (
                <div key={d.metricTh}>
                  <p className="text-xs font-medium text-gray-600 mb-2">{lang === 'th' ? d.metricTh : d.metricEn}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-12">{t('before')}: {d.before}</span>
                    <div className="flex-1">
                      <ProgressBar value={d.before} color="bg-gray-300" showPct={false} height="h-2" />
                      <ProgressBar value={d.after} color="bg-indigo-500" showPct={false} height="h-2" />
                    </div>
                    <span className="text-xs text-indigo-600 font-semibold w-12">{t('after')}: {d.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Workforce stability */}
          <SectionCard title={t('workforceStability')}>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={workforceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Habino" stroke="#4F46E5" strokeWidth={2.5} dot={{ r: 4, fill: '#4F46E5' }} />
                <Line type="monotone" dataKey={t('industryAvg')} stroke="#9CA3AF" strokeDasharray="4 4" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </SectionCard>
        </div>

        {/* Impact cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
              <MapPin size={22} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{t('commuteReduction')}</p>
              <p className="text-2xl font-bold text-gray-900">{esgData.estimatedCommuteReduction}</p>
              <p className="text-xs text-gray-400">{t('kmPerDay')}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
            <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
              <Truck size={22} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{t('transportSaving')}</p>
              <p className="text-2xl font-bold text-gray-900">฿{esgData.estimatedTransportSaving.toLocaleString()}</p>
              <p className="text-xs text-gray-400">{t('thbPerMonth')}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
            <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
              <CreditCard size={22} className="text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">{t('rentToOwnProgress')}</p>
              <p className="text-2xl font-bold text-gray-900">฿{(esgData.rentToOwnProgress / 1e6).toFixed(1)}M</p>
              <p className="text-xs text-gray-400">{t('totalCredit')}</p>
            </div>
          </div>
        </div>

        {/* SDG Mapping */}
        <SectionCard title={t('sdgMappingTitle')}>
          <div className="grid grid-cols-4 gap-4">
            {esgData.sdgMapping.map(sdg => (
              <div key={sdg.sdg} className="rounded-xl p-4 text-white" style={{ backgroundColor: sdg.color }}>
                <p className="text-xs font-bold opacity-80">{sdg.sdg}</p>
                <p className="text-sm font-semibold mt-0.5 mb-3">{sdg.label}</p>
                <div className="bg-white/20 rounded-full h-2 mb-1">
                  <div className="bg-white h-2 rounded-full" style={{ width: `${sdg.score}%` }} />
                </div>
                <p className="text-xs font-bold">{sdg.score}%</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* ESG Narrative */}
        <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Heart size={18} className="text-green-600" />
            <h3 className="text-sm font-semibold text-green-800">{t('esgNarrativeTitle')}</h3>
          </div>
          <p className="text-sm text-green-700 leading-relaxed">{t('esgNarrativeTh')}</p>
        </div>

        {/* Export actions */}
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <Download size={16} />
            {t('downloadPDF')}
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <BarChart2 size={16} />
            {t('exportCSV')}
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <FileText size={16} />
            {t('createESGSummary')}
          </button>
        </div>
      </div>
    </div>
  )
}
