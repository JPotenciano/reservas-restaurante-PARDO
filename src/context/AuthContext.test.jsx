import { fireEvent, render, screen } from '@testing-library/react'
import { AuthProvider } from './AuthContext.jsx'
import { useAuth } from './useAuth.js'

function AuthProbe() {
  const { role, signIn, signOut } = useAuth()
  return (
    <div>
      <span>{role}</span>
      <button type="button" onClick={() => signIn({
        token: 'admin-token',
        user: { id: 'admin-1', role: 'admin' },
      })}>
        Sign in
      </button>
      <button type="button" onClick={signOut}>Sign out</button>
    </div>
  )
}

describe('AuthProvider', () => {
  beforeEach(() => {
    sessionStorage.clear()
  })

  test('tracks the administrator role and clears it on sign out', () => {
    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>,
    )

    expect(screen.getByText('client')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(screen.getByText('admin')).toBeInTheDocument()
    expect(sessionStorage.getItem('pardo-user-role')).toBe('admin')

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }))
    expect(screen.getByText('client')).toBeInTheDocument()
    expect(sessionStorage.getItem('pardo-admin-token')).toBeNull()
  })
})
