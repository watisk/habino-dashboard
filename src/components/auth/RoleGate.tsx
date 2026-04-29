import { useAuth, Role } from '../../context/AuthContext'

interface Props {
  roles: Role[]
  children: React.ReactNode
  fallback?: React.ReactNode
}

export default function RoleGate({ roles, children, fallback = null }: Props) {
  const { user } = useAuth()
  if (!user || !roles.includes(user.role)) return <>{fallback}</>
  return <>{children}</>
}
