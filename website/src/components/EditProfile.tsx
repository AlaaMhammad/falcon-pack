import { useState } from 'react';
import { useNavigate } from 'react-router';

export function EditProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'محمد أحمد',
    email: 'demo@falconpack.shop',
    phone: '0501234567',
    address: 'الرياض، حي النخيل',
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      navigate('/app/profile');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/app/profile')}
            className="text-[#9CA3AF] hover:text-[#E8E9EB] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#E8E9EB]">تعديل الحساب</h1>
            <p className="text-sm text-[#9CA3AF]">تحديث معلوماتك الشخصية</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-6">
        <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6 safety-shadow mb-6">
          <div className="space-y-5">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
                required
              />
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                dir="ltr"
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
                required
              />
            </div>

            {/* Address Field */}
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                العنوان
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6 safety-shadow mb-6">
          <h2 className="text-lg font-semibold text-[#E8E9EB] mb-4">تغيير كلمة المرور</h2>
          <div className="space-y-5">
            <div>
              <label htmlFor="currentPassword" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                كلمة المرور الحالية
              </label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="newPassword" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                كلمة المرور الجديدة
              </label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                تأكيد كلمة المرور
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
              />
            </div>

            <p className="text-xs text-[#9CA3AF]">
              * اترك الحقول فارغة إذا لم ترغب في تغيير كلمة المرور
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            type="submit"
            className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-colors safety-shadow"
          >
            حفظ التغييرات
          </button>
          
          <button
            type="button"
            onClick={() => navigate('/app/profile')}
            className="w-full py-3 bg-[#23262D] border border-[#374151] text-[#E8E9EB] rounded-lg font-bold hover:bg-[#2D3139] transition-colors"
          >
            إلغاء
          </button>
        </div>
      </form>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50">
          <div className="bg-[#23262D] rounded-lg p-6 max-w-md w-full safety-shadow-lg border border-[#10B981]">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#10B981]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#E8E9EB] mb-2">تم الحفظ بنجاح</h3>
              <p className="text-[#9CA3AF]">تم تحديث معلومات حسابك بنجاح</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}