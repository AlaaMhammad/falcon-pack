import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-industrial text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">تواصل معنا</h1>
          <div className="w-16 h-0.5 bg-white mx-auto mb-4"></div>
          <p className="text-white/90">نحن هنا للإجابة على استفساراتك</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="bg-white border border-[#B8C5D0] border-opacity-30 rounded-lg p-6 text-center">
              <h3 className="font-bold text-[#2C3E50] mb-2">رقم الهاتف</h3>
              <p className="text-[#5D7A8C]" dir="ltr">+966 50 123 4567</p>
            </div>
            
            <div className="bg-white border border-[#B8C5D0] border-opacity-30 rounded-lg p-6 text-center">
              <h3 className="font-bold text-[#2C3E50] mb-2">واتساب</h3>
              <a href="https://wa.me/966501234567" className="text-[#5D7A8C] hover:text-[#2C3E50]" dir="ltr">
                +966 50 123 4567
              </a>
            </div>
            
            <div className="bg-white border border-[#B8C5D0] border-opacity-30 rounded-lg p-6 text-center">
              <h3 className="font-bold text-[#2C3E50] mb-2">البريد الإلكتروني</h3>
              <p className="text-[#5D7A8C]">info@ambaimport.com</p>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white border border-[#B8C5D0] border-opacity-30 rounded-lg p-6 mb-12">
            <h3 className="font-bold text-[#2C3E50] mb-2">موقعنا</h3>
            <p className="text-[#5D7A8C]">الرياض، المملكة العربية السعودية</p>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-[#B8C5D0] border-opacity-30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-[#2C3E50] mb-6">أرسل لنا رسالة</h2>
            
            {isSuccess && (
              <div className="mb-6 bg-green-100 border border-green-200 text-green-800 rounded-lg p-4">
                <p className="font-semibold">تم إرسال رسالتك بنجاح!</p>
                <p className="text-sm">سنتواصل معك في أقرب وقت ممكن</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                  الاسم
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors"
                  placeholder="أدخل اسمك"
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

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-[#2C3E50] mb-2">
                  الرسالة
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#ECF0F1] border border-[#B8C5D0] rounded text-[#2C3E50] focus:outline-none focus:border-[#5D7A8C] transition-colors resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-industrial text-white font-bold rounded hover:opacity-90 disabled:opacity-50 transition-all industrial-shadow-lg"
              >
                {isLoading ? 'جاري الإرسال...' : 'إرسال الرسالة'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
