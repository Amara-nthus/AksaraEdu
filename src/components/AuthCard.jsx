import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User as UserIcon, 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  AlertCircle, 
  CheckCircle2, 
  X 
} from 'lucide-react'

export default function AuthCard() {
  const { login, signup, sendPasswordReset } = useAuth()
  
  // View toggle: Login (true) vs Sign Up (false)
  const [isLoginView, setIsLoginView] = useState(true)
  
  // Form input fields states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Live validation states
  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)
  const [nameTouched, setNameTouched] = useState(false)

  // API states
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')

  // Forgot password states
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotEmailTouched, setForgotEmailTouched] = useState(false)
  const [forgotSubmitting, setForgotSubmitting] = useState(false)
  const [forgotSuccess, setForgotSuccess] = useState(false)
  const [forgotError, setForgotError] = useState('')

  // Real-time input validation checks
  const isEmailValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  const isPasswordValid = (val) => val.length >= 6
  const isNameValid = (val) => val.trim().length >= 3

  // Load email from localStorage if "Remember Me" was toggled in past session
  useEffect(() => {
    const savedEmail = localStorage.getItem('aksara_remembered_email')
    if (savedEmail) {
      setEmail(savedEmail)
      setRememberMe(true)
      setEmailTouched(true)
    }
  }, [])

  // Clear states when toggling views
  const toggleView = () => {
    setIsLoginView(!isLoginView)
    setName('')
    // Keep email if remembered, otherwise empty
    if (!rememberMe) {
      setEmail('')
      setEmailTouched(false)
    }
    setPassword('')
    setPasswordTouched(false)
    setNameTouched(false)
    setApiError('')
  }

  // Determine input classes based on touched, error, or success states
  const getFieldClasses = (isTouched, isValid) => {
    const base = "w-full pl-10 pr-10 py-3 border rounded-2xl text-xs font-medium focus:outline-hidden transition-all bg-slate-50/50"
    if (!isTouched) return `${base} border-slate-200 focus:border-sky focus:ring-3 focus:ring-sky/15`
    if (isValid) return `${base} border-sage focus:border-sage focus:ring-3 focus:ring-sage/15`
    return `${base} border-coral focus:border-coral focus:ring-3 focus:ring-coral/15`
  }

  // Login / Signup Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    
    // Final validations
    if (!isEmailValid(email)) {
      setEmailTouched(true)
      return
    }
    if (!isPasswordValid(password)) {
      setPasswordTouched(true)
      return
    }
    if (!isLoginView && !isNameValid(name)) {
      setNameTouched(true)
      return
    }

    setIsSubmitting(true)
    try {
      if (isLoginView) {
        // Sign In Flow
        await login(email, password)
        if (rememberMe) {
          localStorage.setItem('aksara_remembered_email', email)
        } else {
          localStorage.removeItem('aksara_remembered_email')
        }
      } else {
        // Sign Up Flow
        await signup(name, email, password)
      }
    } catch (err) {
      setApiError(err.message || 'Terjadi kesalahan sistem. Silakan coba kembali!')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Password Recovery Submit
  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setForgotError('')
    setForgotSuccess(false)

    if (!isEmailValid(forgotEmail)) {
      setForgotEmailTouched(true)
      return
    }

    setForgotSubmitting(true)
    try {
      await sendPasswordReset(forgotEmail)
      setForgotSuccess(true)
      setForgotEmail('')
      setForgotEmailTouched(false)
    } catch (err) {
      setForgotError(err.message || 'Email tidak ditemukan di sistem kami!')
    } finally {
      setForgotSubmitting(false)
    }
  }

  // Check form validity to disable CTA button
  const isFormInvalid = isLoginView
    ? (!isEmailValid(email) || !isPasswordValid(password))
    : (!isNameValid(name) || !isEmailValid(email) || !isPasswordValid(password))

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-cream relative overflow-hidden select-none">
      
      {/* Decorative background shapes */}
      <div className="absolute -left-32 -top-32 w-96 h-96 bg-sky/10 rounded-full blur-3xl"></div>
      <div className="absolute -right-32 -bottom-32 w-96 h-96 bg-sage/10 rounded-full blur-3xl"></div>
      
      {/* Structural Auth Card Base */}
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-100 shadow-xl p-6 sm:p-8 relative z-10 transition-all duration-300">
        
        {/* Brand Logo & Cap Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-navy rounded-2xl flex items-center justify-center text-white shadow-md shadow-navy/20 mx-auto mb-3 transition-transform duration-300 hover:rotate-6">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-navy">
            Aksara<span className="text-sky font-semibold">Edu</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium tracking-wide mt-0.5">
            {isLoginView 
              ? "Kembali belajar dan raih kelulusan PTN impianmu!" 
              : "Buat akun belajarmu dan mulailah bersiap!"}
          </p>
        </div>

        {/* Dynamic global warning block */}
        {apiError && (
          <div className="mb-5 p-4 bg-coral/10 border border-coral/20 rounded-2xl flex items-start gap-2.5 animate-fadeIn">
            <AlertCircle className="w-5 h-5 text-coral shrink-0 mt-0.5" />
            <div className="text-[11px] text-slate-600 leading-relaxed font-light">
              <span className="font-bold text-navy block mb-0.5">Opps! Terjadi Kesalahan</span>
              {apiError}
            </div>
          </div>
        )}

        {/* Input Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field (ONLY visible under Sign Up) */}
          {!isLoginView && (
            <div className="space-y-1.5 animate-fadeIn">
              <label className="text-[10px] font-bold text-navy uppercase tracking-wider block">
                Nama Lengkap
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4.5 h-4.5" />
                </span>
                
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setNameTouched(true)
                  }}
                  onBlur={() => setNameTouched(true)}
                  placeholder="Masukkan nama lengkap"
                  className={getFieldClasses(nameTouched, isNameValid(name))}
                />

                {/* Live validation feedback icons */}
                {nameTouched && (
                  <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    {isNameValid(name) ? (
                      <CheckCircle2 className="w-4 h-4 text-sage" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-coral" />
                    )}
                  </span>
                )}
              </div>
              
              {/* Validation helper text */}
              {nameTouched && !isNameValid(name) && (
                <p className="text-[10px] text-coral font-medium flex items-center gap-1">
                  Nama minimal terdiri dari 3 karakter.
                </p>
              )}
            </div>
          )}

          {/* Email Input Field */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-navy uppercase tracking-wider block">
              Alamat Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4.5 h-4.5" />
              </span>
              
              <input 
                type="text"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailTouched(true)
                }}
                onBlur={() => setEmailTouched(true)}
                placeholder="contoh: nama@email.com"
                className={getFieldClasses(emailTouched, isEmailValid(email))}
              />

              {/* Validation feedback icon */}
              {emailTouched && (
                <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  {isEmailValid(email) ? (
                    <CheckCircle2 className="w-4 h-4 text-sage" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-coral" />
                  )}
                </span>
              )}
            </div>

            {emailTouched && !isEmailValid(email) && (
              <p className="text-[10px] text-coral font-medium">
                Masukkan format alamat email yang valid (menggunakan '@' dan '.').
              </p>
            )}
          </div>

          {/* Password Input Field */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-navy uppercase tracking-wider">
                Kata Sandi
              </label>
              {isLoginView && (
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotModal(true)
                    setForgotSuccess(false)
                    setForgotError('')
                  }}
                  className="text-[10px] font-semibold text-sky hover:underline"
                >
                  Lupa Sandi?
                </button>
              )}
            </div>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4.5 h-4.5" />
              </span>
              
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setPasswordTouched(true)
                }}
                onBlur={() => setPasswordTouched(true)}
                placeholder="Minimal 6 karakter"
                className={getFieldClasses(passwordTouched, isPasswordValid(password))}
              />

              {/* Eye toggle icon */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-sky transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {passwordTouched && !isPasswordValid(password) && (
              <p className="text-[10px] text-coral font-medium">
                Kata sandi minimal terdiri dari 6 karakter.
              </p>
            )}
          </div>

          {/* Remember me option (ONLY visible under Login) */}
          {isLoginView && (
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-sky border-slate-200 rounded-md focus:ring-sky/30 cursor-pointer accent-sky"
                />
                <span className="text-[11px] text-slate-500 font-medium group-hover:text-navy transition-colors select-none">
                  Ingat email saya
                </span>
              </label>
            </div>
          )}

          {/* Action CTA Button */}
          <button
            type="submit"
            disabled={isFormInvalid || isSubmitting}
            className="w-full py-3 bg-sky hover:bg-sky-600 text-white font-heading font-bold text-xs rounded-2xl transition-all shadow-md shadow-sky/20 hover:scale-[1.01] flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:pointer-events-none pt-3 pb-3"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>{isLoginView ? 'Masuk Sekarang' : 'Daftar & Belajar'}</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </>
            )}
          </button>
        </form>

        {/* Alternative Toggle View footer */}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <span className="text-xs text-slate-400 font-medium">
            {isLoginView ? "Belum mempunyai akun?" : "Sudah mempunyai akun belajar?"}
          </span>
          <button
            onClick={toggleView}
            className="text-xs font-bold text-sky hover:underline ml-1.5"
          >
            {isLoginView ? 'Daftar Sekarang' : 'Masuk Sekarang'}
          </button>
        </div>

        {/* Academic branding visual footer */}
        <div className="mt-4 flex items-center justify-center gap-1 text-[10px] text-slate-300 font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Kurikulum SNBT 2026</span>
        </div>

      </div>

      {/* ================= FORGOT PASSWORD DIALOG MODAL ================= */}
      {showForgotModal && (
        <div 
          onClick={() => setShowForgotModal(false)}
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-sm w-full border border-slate-100 shadow-2xl p-6 relative overflow-hidden"
          >
            <button 
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-navy hover:bg-slate-50 p-2 rounded-xl transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <div className="w-10 h-10 bg-sky/10 rounded-xl flex items-center justify-center text-sky mx-auto mb-3">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-extrabold text-lg text-navy">Pulihkan Kata Sandi</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light mt-1">
                Masukkan email belajarmu. Kami akan mengirimkan tautan pemulihan sandi secara instan.
              </p>
            </div>

            {forgotSuccess ? (
              /* Success recovery screen */
              <div className="space-y-4 animate-fadeIn text-center">
                <div className="p-4 bg-sage/10 border border-sage/20 rounded-2xl flex items-start gap-2.5 text-left">
                  <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                  <div className="text-[11px] text-slate-600 leading-relaxed font-light">
                    <span className="font-bold text-navy block mb-0.5">Tautan Dikirim!</span>
                    Kami telah mengirim instruksi reset kata sandi ke email Anda. Periksa kotak masuk Anda secara berkala.
                  </div>
                </div>
                
                <button
                  onClick={() => setShowForgotModal(false)}
                  className="w-full py-3 bg-navy hover:bg-navy-dark text-white font-heading font-bold text-xs rounded-2xl transition-all"
                >
                  Selesai
                </button>
              </div>
            ) : (
              /* Forgot password input form */
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                {forgotError && (
                  <div className="p-3.5 bg-coral/10 border border-coral/20 rounded-2xl flex items-start gap-2 text-left animate-fadeIn">
                    <AlertCircle className="w-4.5 h-4.5 text-coral shrink-0 mt-0.5" />
                    <span className="text-[10px] text-slate-600 leading-relaxed font-light">{forgotError}</span>
                  </div>
                )}
                
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-navy uppercase tracking-wider block">
                    Alamat Email
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4.5 h-4.5" />
                    </span>
                    <input 
                      type="text"
                      value={forgotEmail}
                      onChange={(e) => {
                        setForgotEmail(e.target.value)
                        setForgotEmailTouched(true)
                      }}
                      onBlur={() => setForgotEmailTouched(true)}
                      placeholder="Masukkan alamat email terdaftar"
                      className={getFieldClasses(forgotEmailTouched, isEmailValid(forgotEmail))}
                    />
                  </div>
                  {forgotEmailTouched && !isEmailValid(forgotEmail) && (
                    <p className="text-[10px] text-coral font-medium">Masukkan email yang valid.</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!isEmailValid(forgotEmail) || forgotSubmitting}
                  className="w-full py-3 bg-sky hover:bg-sky-600 text-white font-heading font-bold text-xs rounded-2xl transition-all shadow-md shadow-sky/20 flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:pointer-events-none"
                >
                  {forgotSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Kirim Tautan Pemulihan</span>
                      <ArrowRight className="w-4.5 h-4.5" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  )
}
