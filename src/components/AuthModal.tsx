import { useState } from 'react';
import { X, Mail, Phone, Eye, EyeOff, Chrome, Facebook, Instagram } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: () => void;
}

type AuthView = 'login' | 'register' | 'forgot';

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [authView, setAuthView] = useState<AuthView>('login');
  const [loginMethod, setLoginMethod] = useState<'username' | 'phone'>('username');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login/register
    onLogin();
    onClose();
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
    onLogin();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />

      {/* Auth Panel */}
      <div className="relative w-full max-w-md bg-black border border-white/10 animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-lg transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-8 border-b border-white/10">
          <h2 className="text-2xl font-bold mb-2">
            {authView === 'login' && 'INICIAR SESIÓN'}
            {authView === 'register' && 'CREAR CUENTA'}
            {authView === 'forgot' && 'RECUPERAR CONTRASEÑA'}
          </h2>
          <p className="text-white/60 text-sm">
            {authView === 'login' && 'Accede a tu cuenta para continuar'}
            {authView === 'register' && 'Únete a la comunidad RAÍZ NACIONAL'}
            {authView === 'forgot' && 'Te enviaremos instrucciones por correo'}
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* LOGIN VIEW */}
          {authView === 'login' && (
            <>
              {/* Login Method Toggle */}
              <div className="grid grid-cols-2 gap-2 mb-6 p-1 bg-white/5 border border-white/10">
                <button
                  onClick={() => setLoginMethod('username')}
                  className={`py-2 text-sm transition-colors ${
                    loginMethod === 'username'
                      ? 'bg-white text-black'
                      : 'hover:bg-white/5'
                  }`}
                >
                  Usuario
                </button>
                <button
                  onClick={() => setLoginMethod('phone')}
                  className={`py-2 text-sm transition-colors ${
                    loginMethod === 'phone'
                      ? 'bg-white text-black'
                      : 'hover:bg-white/5'
                  }`}
                >
                  Teléfono
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {loginMethod === 'username' ? (
                  <div>
                    <label className="block text-sm mb-2">Usuario o Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="w-full bg-white/5 border border-white/20 pl-11 pr-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="usuario@email.com"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm mb-2">Número de Teléfono</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white/5 border border-white/20 pl-11 pr-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="+52 55 1234 5678"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm mb-2">Contraseña</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-white/60">Recordarme</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthView('forgot')}
                    className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 font-bold hover:bg-white/90 transition-colors"
                >
                  INICIAR SESIÓN
                </button>
              </form>

              {/* Social Login */}
              <div className="mt-6">
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-black px-4 text-white/60">O continúa con</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Chrome className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Instagram')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Register Link */}
              <div className="mt-6 text-center text-sm">
                <span className="text-white/60">¿No tienes cuenta? </span>
                <button
                  onClick={() => setAuthView('register')}
                  className="font-semibold hover:text-white/80 transition-colors underline underline-offset-2"
                >
                  Regístrate
                </button>
              </div>
            </>
          )}

          {/* REGISTER VIEW */}
          {authView === 'register' && (
            <>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="María González"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="maria@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Teléfono</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="+52 55 1234 5678"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">Contraseña</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">Confirmar Contraseña</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                    placeholder="••••••••"
                  />
                </div>

                <label className="flex items-start gap-2 cursor-pointer text-sm">
                  <input type="checkbox" className="mt-1 w-4 h-4" />
                  <span className="text-white/60">
                    Acepto los términos y condiciones y la política de privacidad
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 font-bold hover:bg-white/90 transition-colors"
                >
                  CREAR CUENTA
                </button>
              </form>

              {/* Social Register */}
              <div className="mt-6">
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-black px-4 text-white/60">O regístrate con</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Chrome className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Instagram')}
                    className="flex items-center justify-center gap-2 border border-white/20 py-3 hover:bg-white/5 transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Login Link */}
              <div className="mt-6 text-center text-sm">
                <span className="text-white/60">¿Ya tienes cuenta? </span>
                <button
                  onClick={() => setAuthView('login')}
                  className="font-semibold hover:text-white/80 transition-colors underline underline-offset-2"
                >
                  Inicia sesión
                </button>
              </div>
            </>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {authView === 'forgot' && (
            <>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/20 pl-11 pr-4 py-3 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="maria@email.com"
                    />
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-4 text-sm text-white/60">
                  Te enviaremos un enlace para restablecer tu contraseña a este correo electrónico.
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 font-bold hover:bg-white/90 transition-colors"
                >
                  ENVIAR INSTRUCCIONES
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 text-center text-sm">
                <button
                  onClick={() => setAuthView('login')}
                  className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
                >
                  Volver a inicio de sesión
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
