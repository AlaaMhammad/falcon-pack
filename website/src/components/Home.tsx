import { useNavigate } from 'react-router';

export function Home() {
  const navigate = useNavigate();

  const services = [
    { id: 'window-repair', title: 'إصلاح الشبابيك', description: 'إصلاح وصيانة جميع أنواع الشبابيك' },
    { id: 'window-installation', title: 'تركيب نوافذ ألمنيوم', description: 'تركيب نوافذ ألمنيوم بأعلى جودة' },
    { id: 'door-maintenance', title: 'صيانة الأبواب', description: 'صيانة شاملة لجميع أنواع الأبواب' },
    { id: 'custom-fabrication', title: 'تفصيل حسب الطلب', description: 'تصميم وتنفيذ حسب المواصفات المطلوبة' },
  ];

  const whyUs = [
    { title: 'خبرة طويلة', description: 'أكثر من 15 سنة في مجال الألمنيوم' },
    { title: 'جودة عالية', description: 'استخدام أفضل المواد والتقنيات' },
    { title: 'أسعار منافسة', description: 'أفضل الأسعار في السوق' },
    { title: 'ضمان الجودة', description: 'ضمان شامل على جميع الأعمال' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Modern Aluminum Windows"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-shadow-subtle">
            AMBA IMPORT
          </h1>
          <div className="w-24 h-1 bg-[#5D7A8C] mb-6"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            حلول احترافية لإصلاح وتركيب الألمنيوم
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-lg">
            خبرة طويلة في تركيب وإصلاح جميع أنواع الشبابيك والأبواب الألمنيوم بأعلى معايير الجودة
          </p>
          <button
            onClick={() => navigate('/order')}
            className="px-8 py-4 bg-[#5D7A8C] text-white font-bold rounded hover:bg-[#2C3E50] transition-colors industrial-shadow-lg"
          >
            اطلب خدمة
          </button>
        </div>
      </div>

      {/* Quick Services */}
      <div className="px-6 py-12 bg-[#ECF0F1]">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-[#2C3E50] mb-2 text-center">خدماتنا</h3>
          <div className="w-16 h-0.5 bg-[#5D7A8C] mx-auto mb-8"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => navigate(`/services/${service.id}`)}
                className="bg-white rounded-lg p-6 industrial-shadow hover:industrial-shadow-lg transition-all cursor-pointer border border-[#B8C5D0] border-opacity-30"
              >
                <h4 className="text-lg font-bold text-[#2C3E50] mb-2">{service.title}</h4>
                <p className="text-sm text-[#5D7A8C]">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/services')}
              className="text-[#5D7A8C] font-semibold hover:text-[#2C3E50] transition-colors"
            >
              عرض جميع الخدمات
            </button>
          </div>
        </div>
      </div>

      {/* Why Us Section */}
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-[#2C3E50] mb-2 text-center">لماذا نحن</h3>
          <div className="w-16 h-0.5 bg-[#5D7A8C] mx-auto mb-8"></div>
          
          <div className="space-y-4">
            {whyUs.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 border border-[#B8C5D0] border-opacity-30"
              >
                <h4 className="text-lg font-bold text-[#2C3E50] mb-2">{item.title}</h4>
                <p className="text-sm text-[#5D7A8C]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-12 bg-gradient-industrial">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-4">هل تحتاج لخدماتنا؟</h3>
          <p className="text-white/90 mb-6">تواصل معنا الآن وسنكون سعداء بخدمتك</p>
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-4 bg-white text-[#2C3E50] font-bold rounded hover:bg-[#ECF0F1] transition-colors industrial-shadow-lg"
          >
            تواصل معنا
          </button>
        </div>
      </div>
    </div>
  );
}
