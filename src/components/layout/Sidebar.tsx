import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Users, Building2, Leaf, LayoutDashboard, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLanguage } from '../../context/LanguageContext'
import HabinoLogo from '../ui/HabinoLogo'

interface NavItem {
  to: string
  icon: React.ReactNode
  labelKey: 'home' | 'employees' | 'company' | 'esg' | 'myDashboard'
  roles: ('habino_admin' | 'employee' | 'hr')[]
}

const navItems: NavItem[] = [
  { to: '/dashboard/home',     icon: <Home size={18} />,          labelKey: 'home',        roles: ['habino_admin'] },
  { to: '/dashboard/employee', icon: <Users size={18} />,         labelKey: 'employees',   roles: ['habino_admin'] },
  { to: '/dashboard/company',  icon: <Building2 size={18} />,     labelKey: 'company',     roles: ['habino_admin', 'hr'] },
  { to: '/dashboard/esg',      icon: <Leaf size={18} />,          labelKey: 'esg',         roles: ['habino_admin', 'hr'] },
  { to: '/dashboard/my',       icon: <LayoutDashboard size={18}/>, labelKey: 'myDashboard', roles: ['employee'] },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const visibleItems = navItems.filter(item =>
    user && item.roles.includes(user.role as any)
  )

  const initials = user?.displayName
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'HB'

  return (
    <div className="flex flex-col w-60 h-full bg-white border-r border-gray-100">
      {/* Logo */}
      <div className="flex items-center px-6 py-5 shrink-0">
        <HabinoLogo height={18} />
      </div>

      {/* Nav — takes remaining space, no overflow */}
      <nav className="flex-1 px-3 pt-1 space-y-0.5 overflow-hidden">
        {visibleItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-500 hover:bg-indigo-50 hover:text-indigo-700'
              }`
            }
          >
            {item.icon}
            <span>{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>

      {/* User + logout pinned to bottom */}
      <div className="px-4 pb-4 border-t border-gray-100 pt-4 shrink-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">{user?.displayName}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut size={16} />
          <span>{t('logout')}</span>
        </button>
      </div>
    </div>
  )
}
