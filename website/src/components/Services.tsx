import { useNavigate } from 'react-router';

export function Services() {
  const navigate = useNavigate();

  const services = [
    {
      id: 'window-repair',
      title: 'إصلاح الشبابيك',
      description: 'إصلاح وصيانة جميع أنواع الشبابيك الألمنيوم مع ضمان الجودة',
      image: 'https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'window-installation',
      title: 'تركيب نوافذ ألمنيوم',
      description: 'تركيب نوافذ ألمنيوم حديثة بأعلى معايير الجودة والدقة',
      image: 'https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGFsdW1pbnVtJTIwZmFjYWRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc0NDQ5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'door-maintenance',
      title: 'صيانة الأبواب',
      description: 'صيانة شاملة لجميع أنواع الأبواب الألمنيوم والمعدنية',
      image: 'https://images.unsplash.com/photo-1719050817004-c76eb7c75c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGRvb3IlMjBpbnN0YWxsYXRpb24lMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'custom-fabrication',
      title: 'تفصيل حسب الطلب',
      description: 'تصميم وتنفيذ هياكل ألمنيوم حسب المواصفات المطلوبة',
      image: 'https://images.unsplash.com/photo-1542672701-016c8230322c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGZyYW1lJTIwc3RydWN0dXJlJTIwZGV0YWlsfGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'facade-installation',
      title: 'تركيب الواجهات',
      description: 'تركيب واجهات ألمنيوم وزجاج للمباني التجارية والسكنية',
      image: 'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWx3b3JrJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'maintenance-contracts',
      title: 'عقود الصيانة',
      description: 'عقود صيانة دورية للمنشآت والمباني',
      image: 'https://images.unsplash.com/photo-1726041452947-c91302d15c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdpbmRvdyUyMHJlcGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-industrial text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">خدماتنا</h1>
          <div className="w-16 h-0.5 bg-white mx-auto mb-4"></div>
          <p className="text-white/90">نقدم مجموعة شاملة من خدمات الألمنيوم عالية الجودة</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg overflow-hidden industrial-shadow border border-[#B8C5D0] border-opacity-30 hover:industrial-shadow-lg transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-2">{service.title}</h3>
                  <p className="text-sm text-[#5D7A8C] mb-4">{service.description}</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => navigate(`/services/${service.id}`)}
                      className="flex-1 px-4 py-2 bg-[#5D7A8C] text-white rounded font-semibold hover:bg-[#2C3E50] transition-colors text-sm"
                    >
                      عرض التفاصيل
                    </button>
                    <button
                      onClick={() => navigate(`/order/${service.id}`)}
                      className="flex-1 px-4 py-2 bg-white border-2 border-[#5D7A8C] text-[#5D7A8C] rounded font-semibold hover:bg-[#ECF0F1] transition-colors text-sm"
                    >
                      طلب الخدمة
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 py-12 bg-[#ECF0F1]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-[#2C3E50] mb-4">لم تجد ما تبحث عنه؟</h3>
          <p className="text-[#5D7A8C] mb-6">تواصل معنا وسنوفر لك الحل المناسب</p>
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-3 bg-gradient-industrial text-white font-bold rounded hover:opacity-90 transition-all industrial-shadow"
          >
            تواصل معنا
          </button>
        </div>
      </div>
    </div>
  );
}
