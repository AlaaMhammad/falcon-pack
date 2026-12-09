import { useNavigate } from 'react-router';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function Blog() {
  const navigate = useNavigate();

  const articles = [
    {
      id: 'react-security',
      title: 'أمان تطبيقات React: دليل شامل للمطورين',
      category: 'البرمجة والأمان',
      categoryColor: '#F59E0B',
      excerpt: 'تعرف على أفضل الممارسات لتأمين تطبيقات React من الثغرات الأمنية الشائعة مثل XSS و CSRF وحماية البيانات الحساسة.',
      date: '15 مارس 2024',
      readTime: '8 دقائق',
      icon: (
        <svg className="w-16 h-16 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
    {
      id: 'mobile-apps-development',
      title: 'تطوير تطبيقات الموبايل الاحترافية: من الفكرة إلى الإطلاق',
      category: 'تطوير التطبيقات',
      categoryColor: '#10B981',
      excerpt: 'رحلة شاملة تغطي جميع مراحل تطوير تطبيقات الموبايل من التخطيط والتصميم إلى البرمجة والاختبار والإطلاق.',
      date: '20 مارس 2024',
      readTime: '10 دقائق',
      icon: (
        <svg className="w-16 h-16 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      id: 'ui-ux-best-practices',
      title: 'أفضل ممارسات UI/UX في تطبيقات الموبايل',
      category: 'تصميم الواجهات',
      categoryColor: '#F59E0B',
      excerpt: 'دليل متكامل لتصميم واجهات مستخدم بديهية وتجربة مستخدم استثنائية تضمن نجاح تطبيقك ورضا المستخدمين.',
      date: '25 مارس 2024',
      readTime: '9 دقائق',
      icon: (
        <svg className="w-16 h-16 text-[#F59E0B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#23262D]/95 backdrop-blur-sm border-b border-[#374151] z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3"
            >
              <img src={logo} alt="FALCON PACK" className="w-12 h-12" />
              <span className="text-xl font-bold text-[#E8E9EB]">FALCON PACK</span>
            </button>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-[#9CA3AF] hover:text-[#F59E0B] transition-colors"
              >
                العودة للرئيسية
              </button>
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

      {/* Header */}
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-[#E8E9EB] mb-4">المدونة التقنية</h1>
          <div className="w-24 h-1 bg-[#F59E0B] mx-auto mb-6"></div>
          <p className="text-xl text-[#9CA3AF]">
            مقالات ونصائح متخصصة في تطوير التطبيقات والبرمجة والأمان
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                onClick={() => navigate(`/blog/${article.id}`)}
                className="bg-[#23262D] border border-[#374151] rounded-lg overflow-hidden hover:border-[#F59E0B] transition-all cursor-pointer safety-shadow hover:safety-shadow-lg group"
              >
                <div className="h-56 bg-gradient-to-br from-[#374151] to-[#1A1D23] flex items-center justify-center group-hover:from-[#F59E0B]/20 transition-all">
                  {article.icon}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${article.categoryColor}20`,
                        color: article.categoryColor,
                      }}
                    >
                      {article.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-[#E8E9EB] mb-3 group-hover:text-[#F59E0B] transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-[#9CA3AF] text-sm mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#374151]">
                    <span className="text-[#F59E0B] text-sm font-semibold">
                      اقرأ المقال كاملاً ←
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto bg-[#23262D] border border-[#374151] rounded-lg p-8 safety-shadow">
          <h2 className="text-2xl font-bold text-[#E8E9EB] mb-4 text-center">عن فريق التطوير</h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mb-6"></div>
          <p className="text-[#9CA3AF] leading-relaxed mb-6 text-center">
            جميع المقالات في هذه المدونة مكتوبة بعناية من قبل فريق من المطورين والمهندسين المحترفين.
            نحن نؤمن بمشاركة المعرفة والخبرات لبناء مجتمع تقني أقوى.
          </p>
          <div className="text-center">
            <p className="text-[#9CA3AF] mb-4">
              تطبيق FALCON PACK تم تطويره بواسطة فريق{' '}
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F59E0B] font-semibold hover:underline"
              >
                Hoska Dev
              </a>
            </p>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-colors"
            >
              زيارة موقع Hoska Dev
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#23262D] border-t border-[#374151] py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-[#9CA3AF] text-sm">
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
      </footer>
    </div>
  );
}
