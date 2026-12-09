import { useState } from 'react';
import { useNavigate } from 'react-router';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[#1A1D23]">
        <div className="w-full max-w-md">
          <div className="bg-[#23262D] rounded-lg safety-shadow-lg p-8 text-center border border-[#374151]">
            <div className="w-20 h-20 bg-[#F59E0B] bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="w-10 h-10 border-2 border-[#F59E0B] rounded-full"></div>
            </div>
            
            <h2 className="text-2xl font-bold text-[#E8E9EB] mb-3">تم إرسال الرابط</h2>
            <p className="text-[#9CA3AF] mb-6 leading-relaxed">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني
            </p>

            <div className="bg-[#2D3139] border border-[#374151] rounded p-4 mb-6">
              <p className="text-sm text-[#E8E9EB]">
                <span className="font-semibold">تحقق من بريدك:</span> {email}
              </p>
            </div>

            <button
              onClick={() => navigate('/auth/login')}
              className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded font-bold hover:bg-[#FBB040] transition-all safety-shadow"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[#1A1D23]">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => navigate('/auth/login')}
          className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#E8E9EB] mb-6 transition-colors"
        >
          <span className="font-medium">رجوع</span>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <img src={logo} alt="FALCON PACK" className="w-32 h-32 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-[#E8E9EB] mb-3">FALCON PACK</h1>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mb-4"></div>
          <p className="text-[#9CA3AF] text-sm tracking-wide">نظام كشف تسريبات الغاز</p>
        </div>

        {/* Form */}
        <div className="bg-[#23262D] rounded-lg safety-shadow-lg p-8 border border-[#374151]">
          <h2 className="text-xl font-semibold text-[#E8E9EB] mb-6">استعادة كلمة المرور</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="example@email.com"
              />
              <p className="text-xs text-[#9CA3AF] mt-2">
                سنرسل لك رابط لإعادة تعيين كلمة المرور
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded font-bold hover:bg-[#FBB040] disabled:opacity-50 transition-all safety-shadow"
            >
              {isLoading ? 'جاري الإرسال...' : 'إرسال رابط إعادة التعيين'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}