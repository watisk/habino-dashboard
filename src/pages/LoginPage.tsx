import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { Eye, EyeOff } from 'lucide-react'
import HabinoLogo from '../components/ui/HabinoLogo'

const roleRedirects: Record<string, string> = {
  habino_admin: '/dashboard/home',
  employee: '/dashboard/my',
  hr: '/dashboard/company',
}

export default function LoginPage() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const success = login(username.trim())
      if (success) {
        const u = username.toLowerCase()
        const role = (u === 'habino') ? 'habino_admin' : (u === 'hr') ? 'hr' : 'employee'
        navigate(roleRedirects[role])
      } else {
        setError(t('loginError'))
      }
      setLoading(false)
    }, 400)
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden">
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')`,
        }}
      />
      {/* Subtle dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Thai headline */}
      <div className="relative z-10 text-center mb-8 px-4">
        <h1 className="text-4xl font-bold text-white leading-tight drop-shadow-lg">
          นวัตกรรมคู่คิด
        </h1>
        <h1 className="text-4xl font-bold text-white leading-tight drop-shadow-lg">
          ช่วยคนไทยพิชิตบ้านในฝัน
        </h1>
      </div>

      {/* Login card */}
      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-2xl px-8 py-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-6">
            <HabinoLogo height={22} />
            <p className="text-xs text-gray-400 mt-2">แพลตฟอร์มสนับสนุนที่อยู่อาศัยพนักงาน</p>
          </div>

          <h2 className="text-center text-base font-semibold text-gray-700 mb-5">{t('login')}</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('username')}</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm transition-all"
                placeholder="ชื่อผู้ใช้"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('password')}</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-11 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 text-sm transition-all"
                  placeholder="รหัสผ่าน"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-2.5 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-200 disabled:opacity-60"
            >
              {loading ? '...' : t('loginBtn')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
