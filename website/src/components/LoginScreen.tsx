import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import logoImage from 'figma:asset/39f6f28d9e0b4bd29e3a6d6f43c2b5c7f3faae68.png';
import healthyBowl from 'figma:asset/75f661a5d3681d91a6cb3ac3f32bfe4dc9484210.png';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = () => {
    setEmail('demo@elsawaniinvest.shop');
    setPassword('123456');
    setTimeout(() => {
      onLogin('demo@elsawaniinvest.shop', '123456');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex flex-col max-w-[430px] mx-auto" dir="rtl">
      {/* Hero Section with Image */}
      <div className="relative h-[45vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={healthyBowl} 
            alt="Healthy Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#FAFAF5]"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
          {/* Logo */}
          <div className="mb-6">
            <div className="relative inline-block">
              <div className="absolute -inset-3 bg-gradient-to-r from-[#A8D158] via-[#F59121] to-[#E23D28] blur-2xl opacity-60"></div>
              <div className="relative bg-white/20 backdrop-blur-xl p-3 rounded-[2rem] border-4 border-white/30 shadow-2xl">
                <img 
                  src={logoImage} 
                  alt="EL SAWANI INVEST" 
                  className="w-20 h-20 rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-black text-white mb-3">
            EL SAWANI<br/>
            <span className="text-[#A8D158]">INVEST</span>
          </h1>
          <p className="text-white/90 text-lg font-medium">وجبات دايت أسبوعية صحية 🥗</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 px-6 -mt-8 relative z-20">
        <div className="max-w-md mx-auto">
          {/* Welcome Card */}
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 p-6 mb-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-[#2D2D2D] mb-2">مرحباً بك 👋</h2>
              <p className="text-gray-500 text-sm">سجّل دخولك للمتابعة</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[#2D2D2D] text-sm mb-2 font-bold">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A8D158] w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-3.5 pr-12 pl-4 text-[#2D2D2D] placeholder-gray-400 focus:outline-none focus:border-[#A8D158] focus:bg-white transition-all"
                    placeholder="example@email.com"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[#2D2D2D] text-sm mb-2 font-bold">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F59121] w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-2xl py-3.5 pr-12 pl-12 text-[#2D2D2D] placeholder-gray-400 focus:outline-none focus:border-[#F59121] focus:bg-white transition-all"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#F59121] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-left">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-[#5F8C31] text-sm font-bold hover:text-[#A8D158] transition-colors"
                >
                  نسيت كلمة المرور؟
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative overflow-hidden rounded-2xl shadow-lg group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#A8D158] via-[#5F8C31] to-[#A8D158] bg-[length:200%_auto] animate-gradient"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="relative text-white font-black py-4 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                      <span>جاري التسجيل...</span>
                    </>
                  ) : (
                    <>
                      <span>تسجيل الدخول</span>
                      <Sparkles className="w-5 h-5" />
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Sign Up */}
            <div className="mt-6 text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-gray-600 text-sm">
                ليس لدك حساب؟{' '}
                <button
                  onClick={onSignUp}
                  className="text-[#A8D158] font-black hover:text-[#5F8C31] transition-colors"
                >
                  إنشاء حساب جديد
                </button>
              </p>
            </div>
          </div>

          {/* Terms & Privacy */}
          <div className="text-center pb-6">
            <p className="text-gray-500 text-xs">
              بتسجيل الدخول، أنت توافق على{' '}
              <button onClick={onTerms} className="text-[#5F8C31] font-bold hover:text-[#A8D158]">
                الشروط والأحكام
              </button>
              {' '}و{' '}
              <button onClick={onPrivacy} className="text-[#5F8C31] font-bold hover:text-[#A8D158]">
                سياسة الخصوصية
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}