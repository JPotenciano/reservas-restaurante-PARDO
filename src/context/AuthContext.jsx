import { useCallback, useMemo, useReducer } from 'react'
import { AuthContext } from './authContext.js'

const TOKEN_KEY = 'pardo-admin-token'
const ROLE_KEY = 'pardo-user-role'

function getInitialAuthState() {
  const token = sessionStorage.getItem(TOKEN_KEY)
  const savedRole = sessionStorage.getItem(ROLE_KEY)
  return {
    token,
    role: token && savedRole === 'admin' ? 'admin' : 'client',
    user: null,
  }
}

function authReducer(state, action) {
  switch (action.type) {
    case 'authenticated':
      return { ...action.payload }
    case 'loggedOut':
      return { token: null, role: 'client', user: null }
    default:
      return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, undefined, getInitialAuthState)

  const signIn = useCallback((data) => {
    if (!data?.token || !data.user) {
      throw new Error('La respuesta de autenticación no contiene un usuario y un token válidos.')
    }

    const role = data.user.role === 'admin' ? 'admin' : data.user.role === 'user' ? 'client' : null
    if (!role) throw new Error('El usuario no tiene un rol reconocido.')

    sessionStorage.setItem(TOKEN_KEY, data.token)
    sessionStorage.setItem(ROLE_KEY, role)
    dispatch({ type: 'authenticated', payload: { token: data.token, role, user: data.user } })
    return role
  }, [])

  const signOut = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(ROLE_KEY)
    dispatch({ type: 'loggedOut' })
  }, [])

  const value = useMemo(() => ({
    ...state,
    isAuthenticated: Boolean(state.token),
    signIn,
    signOut,
  }), [state, signIn, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
