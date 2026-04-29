import { Navigate } from 'react-router-dom'
import { useAuth, Role } from '../../context/AuthContext'

interface Props {
  roles: Role[]
  children: React.ReactNode
}

export default function ProtectedRoute({ roles, children }: Props) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!roles.includes(user.role)) return <Navigate to="/403" replace />
  return <>{children}</>
}
