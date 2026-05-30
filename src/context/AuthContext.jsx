import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Pre-registered mock accounts database
const INITIAL_USERS = [
  {
    name: 'Bagas Pramudya',
    email: 'siswa@aksaraedu.id',
    password: 'password123',
    level: 'Lvl 12 Pejuang PTN',
    xp: 7820
  }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [registeredUsers, setRegisteredUsers] = useState([])

  // Load existing session and user accounts from localStorage on mount
  useEffect(() => {
    // 1. Load active session
    const activeSession = localStorage.getItem('aksara_active_session')
    if (activeSession) {
      try {
        setUser(JSON.parse(activeSession))
      } catch (e) {
        console.error("Failed to parse session", e)
      }
    }

    // 2. Load registered users database or initialize defaults
    const storedUsers = localStorage.getItem('aksara_registered_users')
    if (storedUsers) {
      try {
        setRegisteredUsers(JSON.parse(storedUsers))
      } catch (e) {
        console.error(e)
      }
    } else {
      setRegisteredUsers(INITIAL_USERS)
      localStorage.setItem('aksara_registered_users', JSON.stringify(INITIAL_USERS))
    }

    setLoading(false)
  }, [])

  // User Sign In action
  const login = async (email, password) => {
    setLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const matchedUser = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )

    if (!matchedUser) {
      setLoading(false)
      throw new Error('Email atau password salah. Silakan periksa kembali!')
    }

    // Omit sensitive data like password when setting user state
    const userSession = {
      name: matchedUser.name,
      email: matchedUser.email,
      level: matchedUser.level || 'Lvl 1 Siswa Baru',
      xp: matchedUser.xp || 100
    }

    setUser(userSession)
    localStorage.setItem('aksara_active_session', JSON.stringify(userSession))
    setLoading(false)
    return userSession
  }

  // User Sign Up action
  const signup = async (name, email, password) => {
    setLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check if account already exists
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      setLoading(false)
      throw new Error('Email sudah terdaftar. Silakan login atau gunakan email lain!')
    }

    const newUser = {
      name,
      email,
      password,
      level: 'Lvl 1 Siswa Baru',
      xp: 100
    }

    const updatedDb = [...registeredUsers, newUser]
    setRegisteredUsers(updatedDb)
    localStorage.setItem('aksara_registered_users', JSON.stringify(updatedDb))

    // Auto sign in user upon registration
    const userSession = {
      name: newUser.name,
      email: newUser.email,
      level: newUser.level,
      xp: newUser.xp
    }

    setUser(userSession)
    localStorage.setItem('aksara_active_session', JSON.stringify(userSession))
    setLoading(false)
    return userSession
  }

  // User Sign Out action
  const logout = () => {
    setUser(null)
    localStorage.removeItem('aksara_active_session')
  }

  // Simulated forgot password recovery
  const sendPasswordReset = async (email) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Check if email exists in database
    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase())
    if (!exists) {
      throw new Error('Alamat email belum terdaftar di platform kami!')
    }
    
    return true // Simulated email confirmation sent
  }

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    signup,
    logout,
    sendPasswordReset
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Convenient custom hook for components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
