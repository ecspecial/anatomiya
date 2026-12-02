import { rub } from '../fixtures'
import { useAuth } from '../context/AuthContext'

export function Price({ value }: { value: number }) {
  const { user } = useAuth()
  if (!user) return <span className="muted">после входа</span>
  return <span className="price">{rub(value)}</span>
}
