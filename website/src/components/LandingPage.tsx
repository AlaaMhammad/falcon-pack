import { useState } from 'react';
import { useNavigate } from 'react-router';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function LandingPage() {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setShowSuccessModal(false), 3000);
  };

  const testimonials = [
    {
      name: 'أحمد السالم',
      role: 'مدير مجمع سكني',
      rating: 5,
      text: 'تطبيق رائع ساعدنا في اكتشاف تسريب غاز خطير في الوقت المناسب. الفريق محترف والاستجابة سريعة جداً.',
    },
    {
      name: 'فاطمة المطيري',
      role: 'صاحبة مطعم',
      rating: 5,
      text: 'خدمة ممتازة وموثوقة. التطبيق سهل الاستخدام والتقارير واضحة ومفصلة. أنصح به بشدة.',
    },
    {
      name: 'خالد العتيبي',
      role: 'مهندس سلامة',
      rating: 5,
      text: 'التطبيق يوفر راحة البال. نظام المراقبة الذكي والإشعارات الفورية جعلت عملنا أكثر أماناً وكفاءة.',
    },
  ];

  const features = [
    {
      title: 'كشف فوري',
      description: 'نظام ذكي لكشف تسريبات الغاز في ثوانٍ مع إشعارات فورية',
    },
    {
      title: 'مراقبة مستمرة',
      description: 'لوحة تحكم متطورة لمراقبة الحالة على مدار الساعة',
    },
    {
      title: 'استجابة سريعة',
      description: 'فريق فنيين محترفين للتدخل السريع في حالات الطوارئ',
    },
    {
      title: 'تقارير تفصيلية',
      description: 'سجل كامل لجميع عمليات الفحص والصيانة مع تقارير PDF',
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#23262D]/95 backdrop-blur-sm border-b border-[#374151] z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="FALCON PACK" className="w-12 h-12" />
              <span className="text-xl font-bold text-[#E8E9EB]">FALCON PACK</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">المميزات</a>
              <a href="#testimonials" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">آراء العملاء</a>
              <a href="#download" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">التحميل</a>
              <a href="#blog" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">المدونة</a>
              <a href="#contact" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">تواصل معنا</a>
              <button
                onClick={() => navigate('/auth/login')}
                className="px-6 py-2 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-colors"
              >
                تسجيل الدخول
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="mb-8">
              <img src={logo} alt="FALCON PACK" className="w-32 h-32 mx-auto mb-6" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#E8E9EB] mb-6">
              نظام ذكي لكشف وإصلاح
              <span className="block text-[#F59E0B] mt-2">تسريبات الغاز</span>
            </h1>
            <p className="text-xl text-[#9CA3AF] mb-8 leading-relaxed">
              حماية متقدمة لمنزلك ومنشأتك مع تقنية Safety System الحديثة
              <br />
              مراقبة مستمرة • كشف فوري • استجابة سريعة
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#download"
                className="px-8 py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold text-lg hover:bg-[#FBB040] transition-colors safety-shadow-lg"
              >
                حمّل التطبيق الآن
              </a>
              <button
                onClick={() => navigate('/auth/login')}
                className="px-8 py-4 bg-[#23262D] border-2 border-[#F59E0B] text-[#F59E0B] rounded-lg font-bold text-lg hover:bg-[#2D3139] transition-colors"
              >
                تجربة مباشرة
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-[#23262D]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#E8E9EB] mb-4">لماذا FALCON PACK؟</h2>
            <div className="w-24 h-1 bg-[#F59E0B] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#1A1D23] border border-[#374151] rounded-lg p-6 hover:border-[#F59E0B] transition-all hover:safety-shadow"
              >
                <h3 className="text-xl font-bold text-[#E8E9EB] mb-3">{feature.title}</h3>
                <p className="text-[#9CA3AF] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-[#F59E0B] mb-2">+5000</div>
              <div className="text-[#9CA3AF] text-lg">مستخدم نشط</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#10B981] mb-2">+12000</div>
              <div className="text-[#9CA3AF] text-lg">عملية كشف ناجحة</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-[#F59E0B] mb-2">99.8%</div>
              <div className="text-[#9CA3AF] text-lg">معدل الرضا</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-[#23262D]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#E8E9EB] mb-4">آراء عملائنا</h2>
            <div className="w-24 h-1 bg-[#F59E0B] mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#1A1D23] border border-[#374151] rounded-lg p-6 safety-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#F59E0B]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#9CA3AF] mb-4 leading-relaxed">{testimonial.text}</p>
                <div className="border-t border-[#374151] pt-4">
                  <div className="font-bold text-[#E8E9EB]">{testimonial.name}</div>
                  <div className="text-sm text-[#9CA3AF]">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#23262D] to-[#1A1D23] border border-[#374151] rounded-2xl p-12 text-center safety-shadow-lg">
            <h2 className="text-4xl font-bold text-[#E8E9EB] mb-4">حمّل التطبيق الآن</h2>
            <p className="text-xl text-[#9CA3AF] mb-8">متاح على جميع المنصات</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center gap-3 px-8 py-4 bg-[#1A1D23] border border-[#374151] rounded-lg hover:border-[#F59E0B] transition-colors">
                <svg className="w-8 h-8 text-[#E8E9EB]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-[#9CA3AF]">متاح على</div>
                  <div className="text-lg font-bold text-[#E8E9EB]">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 px-8 py-4 bg-[#1A1D23] border border-[#374151] rounded-lg hover:border-[#F59E0B] transition-colors">
                <svg className="w-8 h-8 text-[#E8E9EB]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                </svg>
                <div className="text-right">
                  <div className="text-xs text-[#9CA3AF]">متاح على</div>
                  <div className="text-lg font-bold text-[#E8E9EB]">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section id="blog" className="py-20 px-6 bg-[#23262D]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#E8E9EB] mb-4">المدونة</h2>
            <div className="w-24 h-1 bg-[#F59E0B] mx-auto mb-4"></div>
            <p className="text-[#9CA3AF]">آخر المقالات والنصائح التقنية</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div
              onClick={() => navigate('/blog/react-security')}
              className="bg-[#1A1D23] border border-[#374151] rounded-lg overflow-hidden hover:border-[#F59E0B] transition-all cursor-pointer safety-shadow hover:safety-shadow-lg"
            >
              <div className="h-48 bg-gradient-to-br from-[#F59E0B]/20 to-[#374151] flex items-center justify-center">
                <svg className="w-20 h-20 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="p-6">
                <span className="text-xs text-[#F59E0B] font-semibold">البرمجة والأمان</span>
                <h3 className="text-xl font-bold text-[#E8E9EB] mt-2 mb-3">أمان تطبيقات React: دليل شامل للمطورين</h3>
                <p className="text-[#9CA3AF] text-sm mb-4 line-clamp-2">
                  تعرف على أفضل الممارسات لتأمين تطبيقات React من الثغرات الأمنية الشائعة
                </p>
                <div className="text-[#F59E0B] text-sm font-semibold">اقرأ المزيد ←</div>
              </div>
            </div>
            <div
              onClick={() => navigate('/blog/mobile-apps-development')}
              className="bg-[#1A1D23] border border-[#374151] rounded-lg overflow-hidden hover:border-[#F59E0B] transition-all cursor-pointer safety-shadow hover:safety-shadow-lg"
            >
              <div className="h-48 bg-gradient-to-br from-[#10B981]/20 to-[#374151] flex items-center justify-center">
                <svg className="w-20 h-20 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="p-6">
                <span className="text-xs text-[#10B981] font-semibold">تطوير التطبيقات</span>
                <h3 className="text-xl font-bold text-[#E8E9EB] mt-2 mb-3">تطوير تطبيقات الموبايل الاحترافية</h3>
                <p className="text-[#9CA3AF] text-sm mb-4 line-clamp-2">
                  رحلة شاملة من الفكرة إلى الإطلاق في بناء تطبيقات موبايل ناجحة
                </p>
                <div className="text-[#10B981] text-sm font-semibold">اقرأ المزيد ←</div>
              </div>
            </div>
            <div
              onClick={() => navigate('/blog/ui-ux-best-practices')}
              className="bg-[#1A1D23] border border-[#374151] rounded-lg overflow-hidden hover:border-[#F59E0B] transition-all cursor-pointer safety-shadow hover:safety-shadow-lg"
            >
              <div className="h-48 bg-gradient-to-br from-[#F59E0B]/20 to-[#374151] flex items-center justify-center">
                <svg className="w-20 h-20 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div className="p-6">
                <span className="text-xs text-[#F59E0B] font-semibold">تصميم الواجهات</span>
                <h3 className="text-xl font-bold text-[#E8E9EB] mt-2 mb-3">أفضل ممارسات UI/UX للتطبيقات</h3>
                <p className="text-[#9CA3AF] text-sm mb-4 line-clamp-2">
                  دليل متكامل لتصميم واجهات مستخدم بديهية وتجربة مستخدم استثنائية
                </p>
                <div className="text-[#F59E0B] text-sm font-semibold">اقرأ المزيد ←</div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <button
              onClick={() => navigate('/blog')}
              className="px-8 py-3 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-colors"
            >
              عرض جميع المقالات
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#E8E9EB] mb-4">تواصل معنا</h2>
            <div className="w-24 h-1 bg-[#F59E0B] mx-auto mb-4"></div>
            <p className="text-[#9CA3AF]">نحن هنا للإجابة على استفساراتك</p>
          </div>
          <form onSubmit={handleContactSubmit} className="bg-[#23262D] border border-[#374151] rounded-lg p-8 safety-shadow-lg">
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  id="name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#E8E9EB] mb-2">
                  الرسالة
                </label>
                <textarea
                  id="message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1A1D23] border border-[#374151] rounded-lg text-[#E8E9EB] focus:outline-none focus:border-[#F59E0B] transition-colors resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold text-lg hover:bg-[#FBB040] transition-colors safety-shadow"
              >
                إرسال الرسالة
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#23262D] border-t border-[#374151] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="FALCON PACK" className="w-12 h-12" />
                <span className="text-xl font-bold text-[#E8E9EB]">FALCON PACK</span>
              </div>
              <p className="text-[#9CA3AF] text-sm">
                نظام ذكي لكشف وإصلاح تسريبات الغاز بتقنية Safety System المتقدمة
              </p>
            </div>
            <div>
              <h3 className="font-bold text-[#E8E9EB] mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">التحميل</a></li>
                <li><button onClick={() => navigate('/blog')} className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">المدونة</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#E8E9EB] mb-4">الدعم</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('/help')} className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">المساعدة والدعم</button></li>
                <li><button onClick={() => navigate('/privacy')} className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">سياسة الخصوصية</button></li>
                <li><button onClick={() => navigate('/terms')} className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">الشروط والأحكام</button></li>
                <li><a href="#contact" className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors">تواصل معنا</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#E8E9EB] mb-4">تطوير وتصميم</h3>
              <p className="text-[#9CA3AF] text-sm mb-3">
                تم تطوير هذا التطبيق بواسطة فريق محترف من المطورين والمصممين
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-[#F59E0B]/20 text-[#F59E0B] rounded-lg text-sm font-semibold hover:bg-[#F59E0B]/30 transition-colors"
              >
                Hoska Dev →
              </a>
            </div>
          </div>
          <div className="border-t border-[#374151] pt-8 text-center text-[#9CA3AF] text-sm">
            <p>© 2024 FALCON PACK. جميع الحقوق محفوظة</p>
            <p className="mt-2">
              Developed with ❤️ by{' '}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] hover:underline"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>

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
              <h3 className="text-xl font-bold text-[#E8E9EB] mb-2">تم الإرسال بنجاح</h3>
              <p className="text-[#9CA3AF]">سنتواصل معك في أقرب وقت ممكن</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
