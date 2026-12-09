import { useState } from 'react';
import { useNavigate } from 'react-router';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }
    
    if (!formData.acceptTerms) {
      alert('يجب الموافقة على الشروط والأحكام');
      return;
    }
    
    setIsLoading(true);
    
    setTimeout(() => {
      localStorage.setItem('falcon_auth', 'true');
      setIsLoading(false);
      navigate('/app');
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-[#1A1D23]">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <img src={logo} alt="FALCON PACK" className="w-32 h-32 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-[#E8E9EB] mb-3">FALCON PACK</h1>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mb-4"></div>
          <p className="text-[#9CA3AF] text-sm tracking-wide">نظام كشف تسريبات الغاز</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-[#23262D] rounded-lg safety-shadow-lg p-8 border border-[#374151]">
          <h2 className="text-xl font-semibold text-[#E8E9EB] mb-6">إنشاء حساب جديد</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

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

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="05xxxxxxxx"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                العنوان
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="المدينة، الحي"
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

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                تأكيد كلمة المرور
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="••••••••"
              />
            </div>

            {/* Accept Terms Checkbox */}
            <div className="flex items-center">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleCheckboxChange}
                className="w-4 h-4 bg-[#2D3139] border border-[#374151] rounded text-[#F59E0B] focus:outline-none focus:border-[#F59E0B] transition-colors"
              />
              <label className="ml-2 text-sm text-[#9CA3AF]">
                أنا أتفق مع{' '}
                <button
                  className="text-[#F59E0B] font-semibold hover:text-[#FBB040] transition-colors"
                >
                  الشروط والأحكام
                </button>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded font-bold hover:bg-[#FBB040] disabled:opacity-50 transition-all safety-shadow mt-6"
            >
              {isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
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

          {/* Login Link */}
          <div className="text-center">
            <p className="text-[#9CA3AF] text-sm">
              لديك حساب بالفعل؟{' '}
              <button
                onClick={() => navigate('/auth/login')}
                className="text-[#F59E0B] font-semibold hover:text-[#FBB040] transition-colors"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}