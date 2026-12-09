import { useState } from 'react';
import { useNavigate } from 'react-router';

export function EmergencyReport() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    location: '',
    description: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      navigate('/app/inspection/12345');
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <button
          onClick={() => navigate('/app')}
          className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#E8E9EB] mb-3 transition-colors"
        >
          <span className="text-sm font-medium">رجوع</span>
        </button>
        <h1 className="text-2xl font-bold text-[#E8E9EB]">التبليغ عن تسرب</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">الإبلاغ السريع عن حالات الطوارئ</p>
      </div>

      {/* Emergency Alert */}
      <div className="px-6 py-6">
        <div className="bg-[#EF4444]/15 border border-[#EF4444]/30 rounded-lg p-5 mb-6">
          <h3 className="text-[#EF4444] font-bold mb-2">في حالة الطوارئ</h3>
          <ul className="text-sm text-[#E8E9EB] space-y-1">
            <li>• أغلق مصدر الغاز فوراً</li>
            <li>• افتح النوافذ للتهوية</li>
            <li>• لا تستخدم الأجهزة الكهربائية</li>
            <li>• اخرج من المكان</li>
          </ul>
        </div>

        {/* Report Form */}
        <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6 safety-shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                الموقع
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors placeholder:text-[#6B7280]"
                placeholder="المدينة، الحي، الشارع"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-[#9CA3AF] mb-2">
                وصف الحالة
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-[#2D3139] border border-[#374151] rounded text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors resize-none placeholder:text-[#6B7280]"
                placeholder="اكتب وصفاً تفصيلياً للحالة..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] disabled:opacity-50 transition-all safety-shadow-lg"
            >
              {isLoading ? 'جاري إرسال البلاغ...' : 'إرسال البلاغ'}
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="mt-6 bg-[#2D3139] border border-[#374151] rounded-lg p-4">
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            سيتم التواصل معك فوراً بعد استلام البلاغ. فريقنا الفني متاح على مدار الساعة.
          </p>
        </div>
      </div>
    </div>
  );
}