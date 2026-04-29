export const adminStats = {
  totalEmployees: 2847,
  activeCompanies: 34,
  rentingEmployees: 1203,
  mortgageReady: 428,
  homePurchased: 156,
  onTimePaymentRate: 91.3,
  avgMortgageReadiness: 68,
  readyToApply: 428,
  needGrooming: 775,
}

export const funnelData = [
  { labelTh: 'สมัคร', labelEn: 'Applied', value: 3520, pct: 100 },
  { labelTh: 'ผ่านเกณฑ์', labelEn: 'Eligible', value: 2847, pct: 81 },
  { labelTh: 'เช่า', labelEn: 'Renting', value: 1203, pct: 34 },
  { labelTh: 'เตรียมกู้', labelEn: 'Grooming', value: 584, pct: 17 },
  { labelTh: 'ซื้อสำเร็จ', labelEn: 'Purchased', value: 156, pct: 4 },
]

export const conversionRates = [
  { labelTh: 'ผ่านเกณฑ์', labelEn: 'Eligibility', value: 80.9, color: '#4F46E5' },
  { labelTh: 'เช่า', labelEn: 'Rental', value: 42.3, color: '#7C3AED' },
  { labelTh: 'เตรียมกู้', labelEn: 'Grooming', value: 48.5, color: '#10B981' },
  { labelTh: 'ซื้อสำเร็จ', labelEn: 'Purchase', value: 26.7, color: '#F59E0B' },
]

export const trendData = [
  { monthTh: 'ต.ค.', monthEn: 'Oct', applied: 280, renting: 190, purchased: 12 },
  { monthTh: 'พ.ย.', monthEn: 'Nov', applied: 310, renting: 210, purchased: 18 },
  { monthTh: 'ธ.ค.', monthEn: 'Dec', applied: 290, renting: 225, purchased: 22 },
  { monthTh: 'ม.ค.', monthEn: 'Jan', applied: 340, renting: 240, purchased: 28 },
  { monthTh: 'ก.พ.', monthEn: 'Feb', applied: 380, renting: 265, purchased: 32 },
  { monthTh: 'มี.ค.', monthEn: 'Mar', applied: 420, renting: 290, purchased: 44 },
]

export type EmployeePhase = 'applied' | 'eligible' | 'renting' | 'grooming' | 'ready' | 'purchased'

export interface Employee {
  id: number
  nameTh: string
  nameEn: string
  company: string
  phase: EmployeePhase
  rentPaid: number
  installmentsPaid: number
  installmentsOverdue: number
  avgDaysLate: number
  onTimeRate: number
  rentCredit: number
  progressToOwnership: number
  remainingCredit: number
  monthsToApply: number
  mortgageReadiness: number
  documentCompleteness: number
  estimatedAffordability: number
  housingAffordabilityScore: number
  riskAlert?: string
}

export const employees: Employee[] = [
  {
    id: 1, nameTh: 'สมชาย รักบ้าน', nameEn: 'Somchai Rakban',
    company: 'บริษัท เอบีซี จำกัด', phase: 'grooming',
    rentPaid: 86400, installmentsPaid: 24, installmentsOverdue: 1, avgDaysLate: 3.2,
    onTimeRate: 95.8, rentCredit: 12960, progressToOwnership: 54, remainingCredit: 11040,
    monthsToApply: 8, mortgageReadiness: 72, documentCompleteness: 85,
    estimatedAffordability: 8500, housingAffordabilityScore: 76,
    riskAlert: 'เอกสารรายได้ใกล้หมดอายุ — กรุณาอัปเดตภายใน 14 วัน',
  },
  {
    id: 2, nameTh: 'สุมาลี ใจดี', nameEn: 'Sumalee Jaidee',
    company: 'บริษัท XYZ จำกัด', phase: 'renting',
    rentPaid: 54000, installmentsPaid: 15, installmentsOverdue: 0, avgDaysLate: 0.5,
    onTimeRate: 100, rentCredit: 8100, progressToOwnership: 38, remainingCredit: 15900,
    monthsToApply: 14, mortgageReadiness: 58, documentCompleteness: 92,
    estimatedAffordability: 7200, housingAffordabilityScore: 65,
  },
  {
    id: 3, nameTh: 'วิชัย มั่งมี', nameEn: 'Wichai Mangmee',
    company: 'บริษัท DEF จำกัด', phase: 'ready',
    rentPaid: 144000, installmentsPaid: 40, installmentsOverdue: 2, avgDaysLate: 5.1,
    onTimeRate: 87.5, rentCredit: 21600, progressToOwnership: 78, remainingCredit: 2400,
    monthsToApply: 2, mortgageReadiness: 85, documentCompleteness: 95,
    estimatedAffordability: 12000, housingAffordabilityScore: 88,
  },
  {
    id: 4, nameTh: 'นภา สุขสันต์', nameEn: 'Napa Suksun',
    company: 'บริษัท เอบีซี จำกัด', phase: 'eligible',
    rentPaid: 18000, installmentsPaid: 5, installmentsOverdue: 0, avgDaysLate: 0,
    onTimeRate: 100, rentCredit: 2700, progressToOwnership: 12, remainingCredit: 21300,
    monthsToApply: 25, mortgageReadiness: 42, documentCompleteness: 70,
    estimatedAffordability: 6500, housingAffordabilityScore: 55,
  },
  {
    id: 5, nameTh: 'ประยูร ทองดี', nameEn: 'Prayoon Thongdee',
    company: 'บริษัท GHI จำกัด', phase: 'purchased',
    rentPaid: 216000, installmentsPaid: 60, installmentsOverdue: 3, avgDaysLate: 2.8,
    onTimeRate: 91.7, rentCredit: 32400, progressToOwnership: 100, remainingCredit: 0,
    monthsToApply: 0, mortgageReadiness: 95, documentCompleteness: 100,
    estimatedAffordability: 15000, housingAffordabilityScore: 92,
  },
  {
    id: 6, nameTh: 'อรุณ แสงไทย', nameEn: 'Arun Sangthae',
    company: 'บริษัท XYZ จำกัด', phase: 'grooming',
    rentPaid: 72000, installmentsPaid: 20, installmentsOverdue: 0, avgDaysLate: 1.2,
    onTimeRate: 98.0, rentCredit: 10800, progressToOwnership: 45, remainingCredit: 13200,
    monthsToApply: 10, mortgageReadiness: 67, documentCompleteness: 88,
    estimatedAffordability: 9000, housingAffordabilityScore: 72,
  },
  {
    id: 7, nameTh: 'กมลา วิไลวรรณ', nameEn: 'Kamala Wilaiwat',
    company: 'บริษัท DEF จำกัด', phase: 'renting',
    rentPaid: 36000, installmentsPaid: 10, installmentsOverdue: 1, avgDaysLate: 7.5,
    onTimeRate: 80.0, rentCredit: 5400, progressToOwnership: 22, remainingCredit: 18600,
    monthsToApply: 20, mortgageReadiness: 48, documentCompleteness: 60,
    estimatedAffordability: 5800, housingAffordabilityScore: 51,
    riskAlert: 'อัตราการชำระล่าช้าสูง — กรุณาติดต่อที่ปรึกษาทางการเงิน',
  },
  {
    id: 8, nameTh: 'ชัชวาล นาคทอง', nameEn: 'Chatchawan Nakthong',
    company: 'บริษัท GHI จำกัด', phase: 'applied',
    rentPaid: 0, installmentsPaid: 0, installmentsOverdue: 0, avgDaysLate: 0,
    onTimeRate: 0, rentCredit: 0, progressToOwnership: 0, remainingCredit: 24000,
    monthsToApply: 36, mortgageReadiness: 28, documentCompleteness: 45,
    estimatedAffordability: 4500, housingAffordabilityScore: 38,
  },
]

export const employeePortfolioStats = {
  rentPaidTotal: 245600000,
  avgInstallmentsPaid: 18,
  totalOverdue: 142,
  onTimeRate: 91.3,
  totalRentCredit: 36800000,
  avgMortgageReadiness: 68,
}

export const paymentHistory = [
  { monthTh: 'ต.ค.', monthEn: 'Oct', amount: 3600, date: '05/10/66', onTime: true },
  { monthTh: 'พ.ย.', monthEn: 'Nov', amount: 3600, date: '04/11/66', onTime: true },
  { monthTh: 'ธ.ค.', monthEn: 'Dec', amount: 3600, date: '07/12/66', onTime: true },
  { monthTh: 'ม.ค.', monthEn: 'Jan', amount: 3600, date: '10/01/67', onTime: false },
  { monthTh: 'ก.พ.', monthEn: 'Feb', amount: 3600, date: '05/02/67', onTime: true },
  { monthTh: 'มี.ค.', monthEn: 'Mar', amount: 3600, date: '04/03/67', onTime: true },
]

export const companyData = {
  name: 'บริษัท เอบีซี จำกัด',
  totalApplied: 320,
  passedEligibility: 280,
  participationRate: 87.5,
  inRentalPhase: 195,
  inGroomingPhase: 64,
  mortgageReady: 38,
  purchased: 22,
  onTimePaymentRate: 89.4,
  programROI: 4.2,
  hrWorkloadSaved: 120,
  riskCohort: { green: 210, yellow: 48, red: 22 },
  byBranch: [
    { nameTh: 'สำนักงานใหญ่', nameEn: 'HQ', value: 145, pct: 52 },
    { nameTh: 'โรงงาน A', nameEn: 'Factory A', value: 89, pct: 32 },
    { nameTh: 'โรงงาน B', nameEn: 'Factory B', value: 46, pct: 16 },
  ],
  byIncomeBand: [
    { band: '15k-25k', value: 98 },
    { band: '25k-40k', value: 124 },
    { band: '40k-60k', value: 52 },
    { band: '60k+', value: 6 },
  ],
  turnoverComparison: [
    { nameTh: 'ผู้เข้าร่วม', nameEn: 'Participants', value: 4.2 },
    { nameTh: 'ไม่ได้เข้าร่วม', nameEn: 'Non-Participants', value: 11.8 },
  ],
  retentionTenure: [
    { nameTh: 'อายุงานผู้เข้าร่วม (ปี)', nameEn: 'Participants (yrs)', value: 5.5, color: '#10B981' },
    { nameTh: 'อายุงานผู้ไม่เข้าร่วม (ปี)', nameEn: 'Non-Participants (yrs)', value: 6.7, color: '#60A5FA' },
  ],
  housingStressScore: 7.0,
  conversionRateByStage: [
    { stageTh: 'สมัคร → ผ่านเกณฑ์', stageEn: 'Applied → Eligible', pct: 87.5 },
    { stageTh: 'ผ่านเกณฑ์ → เช่า', stageEn: 'Eligible → Renting', pct: 69.6 },
    { stageTh: 'เช่า → เตรียมกู้', stageEn: 'Renting → Grooming', pct: 32.8 },
    { stageTh: 'เตรียมกู้ → ซื้อ', stageEn: 'Grooming → Purchased', pct: 34.4 },
  ],
}

export const hrCompanyName = 'Company A'

// Employees visible to the HR of Company A
export const hrCompanyEmployees: Employee[] = [
  {
    id: 101, nameTh: 'สมชาย รักบ้าน', nameEn: 'Somchai Rakban',
    company: 'Company A', phase: 'grooming',
    rentPaid: 86400, installmentsPaid: 24, installmentsOverdue: 1, avgDaysLate: 3.2,
    onTimeRate: 95.8, rentCredit: 12960, progressToOwnership: 54, remainingCredit: 11040,
    monthsToApply: 8, mortgageReadiness: 72, documentCompleteness: 85,
    estimatedAffordability: 8500, housingAffordabilityScore: 76,
    riskAlert: 'เอกสารรายได้ใกล้หมดอายุ',
  },
  {
    id: 102, nameTh: 'นภา สุขสันต์', nameEn: 'Napa Suksun',
    company: 'Company A', phase: 'renting',
    rentPaid: 36000, installmentsPaid: 10, installmentsOverdue: 0, avgDaysLate: 0,
    onTimeRate: 100, rentCredit: 5400, progressToOwnership: 22, remainingCredit: 18600,
    monthsToApply: 22, mortgageReadiness: 51, documentCompleteness: 78,
    estimatedAffordability: 6200, housingAffordabilityScore: 60,
  },
  {
    id: 103, nameTh: 'ปัญญา มีสุข', nameEn: 'Panya Meesuk',
    company: 'Company A', phase: 'ready',
    rentPaid: 144000, installmentsPaid: 40, installmentsOverdue: 0, avgDaysLate: 0.8,
    onTimeRate: 97.5, rentCredit: 21600, progressToOwnership: 82, remainingCredit: 4400,
    monthsToApply: 1, mortgageReadiness: 88, documentCompleteness: 96,
    estimatedAffordability: 14000, housingAffordabilityScore: 90,
  },
  {
    id: 104, nameTh: 'อรอนงค์ ใจงาม', nameEn: 'Onanong Jaingam',
    company: 'Company A', phase: 'eligible',
    rentPaid: 10800, installmentsPaid: 3, installmentsOverdue: 0, avgDaysLate: 0,
    onTimeRate: 100, rentCredit: 1620, progressToOwnership: 8, remainingCredit: 22380,
    monthsToApply: 30, mortgageReadiness: 38, documentCompleteness: 65,
    estimatedAffordability: 5500, housingAffordabilityScore: 48,
  },
  {
    id: 105, nameTh: 'ธนากร วงษ์ทอง', nameEn: 'Thanakorn Wongtong',
    company: 'Company A', phase: 'purchased',
    rentPaid: 216000, installmentsPaid: 60, installmentsOverdue: 2, avgDaysLate: 2.1,
    onTimeRate: 93.3, rentCredit: 32400, progressToOwnership: 100, remainingCredit: 0,
    monthsToApply: 0, mortgageReadiness: 96, documentCompleteness: 100,
    estimatedAffordability: 16000, housingAffordabilityScore: 93,
  },
  {
    id: 106, nameTh: 'กานต์ดา พรหมดี', nameEn: 'Kanda Promdee',
    company: 'Company A', phase: 'renting',
    rentPaid: 54000, installmentsPaid: 15, installmentsOverdue: 2, avgDaysLate: 6.4,
    onTimeRate: 82.0, rentCredit: 8100, progressToOwnership: 35, remainingCredit: 15900,
    monthsToApply: 18, mortgageReadiness: 55, documentCompleteness: 72,
    estimatedAffordability: 7000, housingAffordabilityScore: 62,
    riskAlert: 'ชำระล่าช้าต่อเนื่อง 2 เดือน',
  },
  {
    id: 107, nameTh: 'ศุภวิชญ์ ตันติกุล', nameEn: 'Supavich Tantikul',
    company: 'Company A', phase: 'grooming',
    rentPaid: 72000, installmentsPaid: 20, installmentsOverdue: 0, avgDaysLate: 1.0,
    onTimeRate: 100, rentCredit: 10800, progressToOwnership: 47, remainingCredit: 13200,
    monthsToApply: 11, mortgageReadiness: 69, documentCompleteness: 90,
    estimatedAffordability: 9500, housingAffordabilityScore: 74,
  },
  {
    id: 108, nameTh: 'มาลี รัตนชัย', nameEn: 'Malee Rattanachai',
    company: 'Company A', phase: 'applied',
    rentPaid: 0, installmentsPaid: 0, installmentsOverdue: 0, avgDaysLate: 0,
    onTimeRate: 0, rentCredit: 0, progressToOwnership: 0, remainingCredit: 24000,
    monthsToApply: 36, mortgageReadiness: 25, documentCompleteness: 40,
    estimatedAffordability: 4200, housingAffordabilityScore: 35,
  },
]

export const companies = [
  'บริษัท เอบีซี จำกัด',
  'บริษัท XYZ จำกัด',
  'บริษัท DEF จำกัด',
  'บริษัท GHI จำกัด',
  'บริษัท JKL จำกัด',
]

export const esgData = {
  employeesAccessed: 2847,
  startedBuildingCredit: 1890,
  purchasedHome: 156,
  housingAccessRate: 63.2,
  newHomeownerRate: 5.5,
  governanceComplianceScore: 94,
  incomeInclusionRate: 78.4,
  financialStabilityProxy: 62,
  rentToOwnProgress: 24500000,
  estimatedCommuteReduction: 18.4,
  estimatedTransportSaving: 2800,
  wellbeingScore: 71,
  workforceStabilityIndex: 84,
  sdgMapping: [
    { sdg: 'SDG 1', label: 'No Poverty', color: '#E5243B', score: 78 },
    { sdg: 'SDG 8', label: 'Decent Work', color: '#A21942', score: 85 },
    { sdg: 'SDG 10', label: 'Reduced Inequalities', color: '#DD1367', score: 72 },
    { sdg: 'SDG 11', label: 'Sustainable Cities', color: '#FD9D24', score: 81 },
  ],
  housingByIncome: [
    { band: '15k-25k', accessed: 680, purchased: 28 },
    { band: '25k-40k', accessed: 1240, purchased: 72 },
    { band: '40k-60k', accessed: 720, purchased: 48 },
    { band: '60k+', accessed: 207, purchased: 8 },
  ],
  financialStabilityTrend: [
    { monthTh: 'ต.ค.', monthEn: 'Oct', before: 42, after: 58 },
    { monthTh: 'พ.ย.', monthEn: 'Nov', before: 43, after: 60 },
    { monthTh: 'ธ.ค.', monthEn: 'Dec', before: 44, after: 62 },
    { monthTh: 'ม.ค.', monthEn: 'Jan', before: 44, after: 64 },
    { monthTh: 'ก.พ.', monthEn: 'Feb', before: 45, after: 66 },
    { monthTh: 'มี.ค.', monthEn: 'Mar', before: 45, after: 68 },
  ],
  wellbeingData: [
    { metricTh: 'ความเครียด (ลด)', metricEn: 'Stress (Reduced)', before: 62, after: 41 },
    { metricTh: 'คุณภาพการนอน', metricEn: 'Sleep Quality', before: 55, after: 72 },
    { metricTh: 'Work-Life Balance', metricEn: 'Work-Life Balance', before: 48, after: 67 },
  ],
  workforceStabilityTrend: [
    { monthTh: 'ต.ค.', monthEn: 'Oct', habino: 78, industry: 65 },
    { monthTh: 'พ.ย.', monthEn: 'Nov', habino: 79, industry: 64 },
    { monthTh: 'ธ.ค.', monthEn: 'Dec', habino: 81, industry: 65 },
    { monthTh: 'ม.ค.', monthEn: 'Jan', habino: 82, industry: 66 },
    { monthTh: 'ก.พ.', monthEn: 'Feb', habino: 83, industry: 65 },
    { monthTh: 'มี.ค.', monthEn: 'Mar', habino: 84, industry: 66 },
  ],
}
