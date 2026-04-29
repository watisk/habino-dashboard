import { useState, useRef, useEffect } from 'react'
import { Search, SlidersHorizontal, Download, Bell, ChevronDown, AlertTriangle, FileText, UserPlus, User, LogOut } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

interface Props {
  title: string
  subtitle?: string
}

const mockNotifications = [
  {
    id: 1,
    icon: <AlertTriangle size={18} className="text-red-500" />,
    iconBg: 'bg-red-50',
    title: 'พนักงานค้างชำระ 3 ราย',
    desc: 'บ. แสงทอง กรุ๊ป — เกิน 7 วัน ต้องติดตาม',
    time: '5 นาทีที่แล้ว',
    unread: true,
  },
  {
    id: 2,
    icon: <FileText size={18} className="text-amber-500" />,
    iconBg: 'bg-amber-50',
    title: 'เอกสารใกล้หมดอายุ',
    desc: 'ปณิตา จันทร์ดี — บัตรประชาชนหมดอายุใน 14 วัน',
    time: '23 นาทีที่แล้ว',
    unread: true,
  },
  {
    id: 3,
    icon: <UserPlus size={18} className="text-indigo-500" />,
    iconBg: 'bg-indigo-50',
    title: 'พนักงานใหม่เข้าร่วมโปรแกรม',
    desc: 'สมชาย รุ่งเรือง — บ. ไทยรุ่งเรือง สมัครสำเร็จ',
    time: '1 ชั่วโมงที่แล้ว',
    unread: true,
  },
  {
    id: 4,
    icon: <User size={18} className="text-green-500" />,
    iconBg: 'bg-green-50',
    title: 'พนักงานพร้อมยื่นกู้',
    desc: 'วิชัย มั่งมี — Readiness score ถึง 85%',
    time: '3 ชั่วโมงที่แล้ว',
    unread: false,
  },
]

export default function Header({ title, subtitle }: Props) {
  const { t, lang, setLang } = useLanguage()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [showNotif, setShowNotif] = useState(false)
  const [showAvatar, setShowAvatar] = useState(false)
  const [readAll, setReadAll] = useState(false)

  const notifRef = useRef<HTMLDivElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)

  const unreadCount = readAll ? 0 : mockNotifications.filter(n => n.unread).length

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false)
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) setShowAvatar(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const roleLabel: Record<string, string> = {
    habino_admin: 'Habino Admin',
    employee: 'พนักงาน',
    hr: 'HR Manager',
  }

  const initials = user?.displayName
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'HB'

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-40 shrink-0">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-6 py-3">
        {/* Search */}
        <div className="flex-1 max-w-xs relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400"
          />
        </div>

        <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
          <span>{t('filterCompany')}</span>
          <ChevronDown size={13} />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
          <span>{t('filterPeriod')}</span>
          <ChevronDown size={13} />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
          <SlidersHorizontal size={13} />
          <span>{t('filterBtn')}</span>
        </button>

        <div className="flex-1" />

        {/* Language toggle */}
        <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
          {(['th', 'en'] as const).map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                lang === l ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Export */}
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm">
          <Download size={15} />
          <span>{t('exportBtn')}</span>
        </button>

        {/* Notification bell */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setShowNotif(v => !v); setShowAvatar(false) }}
            className="relative p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center px-0.5">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification dropdown */}
          {showNotif && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <div>
                  <p className="text-sm font-semibold text-gray-900">การแจ้งเตือน</p>
                  {!readAll && <p className="text-xs text-gray-400">{unreadCount} รายการยังไม่ได้อ่าน</p>}
                </div>
                <button
                  onClick={() => setReadAll(true)}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  อ่านทั้งหมด
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                {mockNotifications.map(n => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors ${!readAll && n.unread ? 'bg-indigo-50/40' : ''}`}
                  >
                    <div className={`w-9 h-9 rounded-xl ${n.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                      {n.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <p className="text-sm font-semibold text-gray-800 leading-tight">{n.title}</p>
                        {!readAll && n.unread && <span className="w-2 h-2 bg-indigo-500 rounded-full shrink-0 mt-1" />}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 leading-snug">{n.desc}</p>
                      <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 px-4 py-3 text-center">
                <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                  ดูการแจ้งเตือนทั้งหมด
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Avatar dropdown */}
        <div ref={avatarRef} className="relative">
          <button
            onClick={() => { setShowAvatar(v => !v); setShowNotif(false) }}
            className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-indigo-700 transition-colors"
          >
            {initials}
          </button>

          {showAvatar && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
              {/* User info */}
              <div className="px-4 py-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{user?.displayName}</p>
                    <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                    <span className="inline-block mt-1 text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
                      {user ? roleLabel[user.role] : ''}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="py-1">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  <User size={15} className="text-gray-400" />
                  <span>ดูโปรไฟล์</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={15} />
                  <span>{t('logout')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Page title */}
      <div className="px-6 py-3 border-t border-gray-50">
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  )
}
