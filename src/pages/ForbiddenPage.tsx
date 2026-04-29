import { useNavigate } from 'react-router-dom'
import { ShieldOff } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

const homeMap: Record<string, string> = {
  habino_admin: '/dashboard/home',
  employee: '/dashboard/my',
  hr: '/dashboard/company',
}

export default function ForbiddenPage() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()

  const home = user ? homeMap[user.role] : '/login'

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShieldOff size={36} className="text-red-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{t('forbidden')}</h1>
        <p className="text-gray-500 mb-6">{t('forbiddenMsg')}</p>
        <button
          onClick={() => navigate(home)}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium"
        >
          {t('backHome')}
        </button>
      </div>
    </div>
  )
}
