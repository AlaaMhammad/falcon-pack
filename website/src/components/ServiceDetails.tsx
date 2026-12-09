import { useNavigate, useParams } from 'react-router';

export function ServiceDetails() {
  const navigate = useNavigate();
  const { serviceId } = useParams();

  const servicesData: Record<string, any> = {
    'window-repair': {
      title: 'إصلاح الشبابيك',
      description: 'نقدم خدمات إصلاح شاملة لجميع أنواع الشبابيك الألمنيوم بأعلى معايير الجودة والدقة',
      image: 'https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      steps: [
        { title: 'الفحص الأولي', description: 'فحص شامل للشباك وتحديد المشكلة بدقة' },
        { title: 'تقديم العرض', description: 'تقديم عرض سعر واضح ومفصل للعميل' },
        { title: 'الإصلاح', description: 'البدء في عملية الإصلاح باستخدام أفضل المواد' },
        { title: 'التسليم', description: 'تسليم العمل بعد الفحص النهائي والتأكد من الجودة' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1726041452947-c91302d15c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdpbmRvdyUyMHJlcGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
    'window-installation': {
      title: 'تركيب نوافذ ألمنيوم',
      description: 'تركيب نوافذ ألمنيوم حديثة بأعلى معايير الجودة مع ضمان شامل على التركيب',
      image: 'https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGFsdW1pbnVtJTIwZmFjYWRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc0NDQ5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      steps: [
        { title: 'الزيارة الميدانية', description: 'زيارة الموقع وأخذ القياسات الدقيقة' },
        { title: 'التصميم', description: 'تصميم النوافذ حسب المواصفات المطلوبة' },
        { title: 'التصنيع', description: 'تصنيع النوافذ في مصنعنا بأعلى جودة' },
        { title: 'التركيب', description: 'تركيب النوافذ بدقة واحترافية عالية' },
      ],
      gallery: [
        'https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGFsdW1pbnVtJTIwZmFjYWRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc0NDQ5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1542672701-016c8230322c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGZyYW1lJTIwc3RydWN0dXJlJTIwZGV0YWlsfGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
  };

  const service = servicesData[serviceId || 'window-repair'] || servicesData['window-repair'];

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="px-6 pt-6">
        <button
          onClick={() => navigate('/services')}
          className="flex items-center gap-2 text-[#5D7A8C] hover:text-[#2C3E50] transition-colors"
        >
          <span className="font-semibold">رجوع إلى الخدمات</span>
        </button>
      </div>

      {/* Hero Image */}
      <div className="relative h-64 overflow-hidden mt-4">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-white text-shadow-subtle">{service.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#2C3E50] mb-3">وصف الخدمة</h2>
            <p className="text-[#5D7A8C] leading-relaxed">{service.description}</p>
          </div>

          {/* Divider */}
          <div className="border-t border-[#B8C5D0] mb-8"></div>

          {/* Steps */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#2C3E50] mb-6">مراحل العمل</h2>
            <div className="space-y-4">
              {service.steps.map((step: any, index: number) => (
                <div key={index} className="bg-[#ECF0F1] rounded-lg p-5 border-r-4 border-[#5D7A8C]">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#5D7A8C] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#2C3E50] mb-1">{step.title}</h3>
                      <p className="text-sm text-[#5D7A8C]">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#B8C5D0] mb-8"></div>

          {/* Gallery */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#2C3E50] mb-6">معرض الصور</h2>
            <div className="grid grid-cols-2 gap-4">
              {service.gallery.map((image: string, index: number) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden industrial-shadow">
                  <img
                    src={image}
                    alt={`صورة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate(`/order/${serviceId}`)}
            className="w-full py-4 bg-gradient-industrial text-white font-bold rounded hover:opacity-90 transition-all industrial-shadow-lg"
          >
            طلب الخدمة الآن
          </button>
        </div>
      </div>
    </div>
  );
}
