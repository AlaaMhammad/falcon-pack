import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

export function OrderService() {
  const navigate = useNavigate();
  const { serviceId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    serviceType: serviceId || '',
    description: '',
  });

  const services = [
    { id: 'window-repair', name: 'إصلاح الشبابيك' },
    { id: 'window-installation', name: 'تركيب نوافذ ألمنيوم' },
    { id: 'door-maintenance', name: 'صيانة الأبواب' },
    { id: 'custom-fabrication', name: 'تفصيل حسب الطلب' },
    { id: 'facade-installation', name: 'تركيب الواجهات' },
    { id: 'maintenance-contracts', name: 'عقود الصيانة' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-lg industrial-shadow-lg p-8 text-center border border-[#B8C5D0] border-opacity-30">
            <div className="w-20 h-20 bg-[#5D7A8C] bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="w-10 h-10 border-4 border-[#5D7A8C] rounded-full"></div>
            </div>
            
            <h2 className="text-2xl font-bold text-[#2C3E50] mb-4">تم إرسال الطلب بنجاح</h2>
            <p className="text-[#5D7A8C] mb-6 leading-relaxed">
              شكراً لك! تم استلام طلبك وسيتم التواصل معك قريباً من قبل فريقنا
            </p>

            <div className="space-y-3">
              <button
                onClick={() => navigate('/profile')}
                className="w-full py-3 bg-gradient-industrial text-white rounded font-bold hover:opacity-90 transition-all industrial-shadow"
              >
                عرض طلباتي
              </button>
              <button
                onClick={() => navigate('/')}
                className="w-full py-3 bg-white border-2 border-[#5D7A8C] text-[#5D7A8C] rounded font-bold hover:bg-[#ECF0F1] transition-colors"
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-industrial text-white py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors"
          >
            <span className="font-semibold">رجوع</span>
          </button>
          <h1 className="text-2xl font-bold">طلب خدمة</h1>
          <div className="w-16 h-0.5 bg-white mt-2"></div>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                الاسم الكامل
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
                placeholder="أدخل اسمك الكامل"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                رقم الهاتف
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
                placeholder="05xxxxxxxx"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
                placeholder="example@email.com"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                العنوان
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
                placeholder="المدينة، الحي، الشارع"
              />
            </div>

            {/* Service Type */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                نوع الخدمة
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
              >
                <option value="">اختر نوع الخدمة</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                وصف المشكلة أو الطلب
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors resize-none"
                placeholder="اكتب وصفاً تفصيلياً للخدمة المطلوبة..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-gradient-industrial text-white font-bold rounded hover:opacity-90 disabled:opacity-50 transition-all industrial-shadow-lg"
            >
              {isLoading ? 'جاري إرسال الطلب...' : 'إرسال الطلب'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
