import { useState } from 'react';
import { useNavigate } from 'react-router';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      localStorage.setItem('falcon_auth', 'true');
      setIsLoading(false);
      navigate('/app');
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[#1A1D23]">
      <div className="w-full max-w-md">
        {/* Back to Website Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#F59E0B] mb-6 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">العودة للموقع</span>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <img src={logo} alt="FALCON PACK" className="w-32 h-32 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-[#E8E9EB] mb-3">FALCON PACK</h1>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mb-4"></div>
          <p className="text-[#9CA3AF] text-sm tracking-wide">نظام كشف تسريبات الغاز</p>
        </div>

        {/* Login Form */}
        <div className="bg-[#23262D] rounded-lg safety-shadow-lg p-8 border border-[#374151]">
          <h2 className="text-xl font-semibold text-[#E8E9EB] mb-6">تسجيل الدخول</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="example@email.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="••••••••"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <button
                type="button"
                onClick={() => navigate('/auth/forgot-password')}
                className="text-sm text-[#F59E0B] hover:text-[#FBB040] transition-colors font-medium"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded font-bold hover:bg-[#FBB040] disabled:opacity-50 transition-all safety-shadow"
            >
              {isLoading ? 'جاري الدخول...' : 'دخول'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#374151]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#23262D] text-[#9CA3AF]">أو</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-[#9CA3AF] text-sm">
              ليس لديك حساب؟{' '}
              <button
                onClick={() => navigate('/auth/signup')}
                className="text-[#F59E0B] font-semibold hover:text-[#FBB040] transition-colors"
              >
                إنشاء حساب
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}