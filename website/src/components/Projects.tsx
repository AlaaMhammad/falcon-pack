export function Projects() {
  const projects = [
    {
      id: 1,
      title: 'تركيب واجهة ألمنيوم',
      location: 'الرياض',
      before: 'https://images.unsplash.com/photo-1699823504234-2c92bf857ef3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWZvcmUlMjBhZnRlciUyMGhvbWUlMjByZW5vdmF0aW9uJTIwd2luZG93c3xlbnwxfHx8fDE3NzQ0NDk0NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGFsdW1pbnVtJTIwZmFjYWRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc0NDQ5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      title: 'إصلاح شبابيك ألمنيوم',
      location: 'جدة',
      before: 'https://images.unsplash.com/photo-1726041452947-c91302d15c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdpbmRvdyUyMHJlcGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      title: 'تركيب أبواب ألمنيوم',
      location: 'الدمام',
      before: 'https://images.unsplash.com/photo-1745449562896-71ba57d1e2b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMG1ldGFsJTIwZmFicmljYXRpb258ZW58MXx8fHwxNzc0NDQ5NDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1719050817004-c76eb7c75c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGRvb3IlMjBpbnN0YWxsYXRpb24lMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      title: 'تصنيع هياكل معدنية',
      location: 'مكة',
      before: 'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWx3b3JrJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
      after: 'https://images.unsplash.com/photo-1542672701-016c8230322c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGZyYW1lJTIwc3RydWN0dXJlJTIwZGV0YWlsfGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1758998256408-ab2c9fbec19b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbHVtaW51bSUyMHdpbmRvdyUyMGZyYW1lfGVufDF8fHx8MTc3NDQ0OTQ0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGFsdW1pbnVtJTIwZmFjYWRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc0NDQ5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1719050817004-c76eb7c75c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGRvb3IlMjBpbnN0YWxsYXRpb24lMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1542672701-016c8230322c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHVtaW51bSUyMGZyYW1lJTIwc3RydWN0dXJlJTIwZGV0YWlsfGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1726041452947-c91302d15c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHdpbmRvdyUyMHJlcGFpciUyMGRldGFpbHxlbnwxfHx8fDE3NzQ0NDk0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1761479867761-7a8b11f54449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbWV0YWx3b3JrJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3NDQ0OTQ0NHww&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-industrial text-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">مشاريعنا</h1>
          <div className="w-16 h-0.5 bg-white mx-auto mb-4"></div>
          <p className="text-white/90">شاهد بعض من أعمالنا المميزة</p>
        </div>
      </div>

      {/* Before/After Projects */}
      <div className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#2C3E50] mb-2 text-center">قبل وبعد</h2>
          <div className="w-16 h-0.5 bg-[#5D7A8C] mx-auto mb-8"></div>

          <div className="space-y-12">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg overflow-hidden industrial-shadow-lg border border-[#B8C5D0] border-opacity-30">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#2C3E50] mb-1">{project.title}</h3>
                  <p className="text-sm text-[#5D7A8C] mb-4">{project.location}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#2C3E50] mb-2">قبل</p>
                      <div className="aspect-square rounded-lg overflow-hidden industrial-shadow">
                        <img
                          src={project.before}
                          alt="قبل"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#2C3E50] mb-2">بعد</p>
                      <div className="aspect-square rounded-lg overflow-hidden industrial-shadow">
                        <img
                          src={project.after}
                          alt="بعد"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#B8C5D0] mx-6"></div>

      {/* Gallery */}
      <div className="px-6 py-12 bg-[#ECF0F1]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#2C3E50] mb-2 text-center">معرض الأعمال</h2>
          <div className="w-16 h-0.5 bg-[#5D7A8C] mx-auto mb-8"></div>

          <div className="grid grid-cols-2 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden industrial-shadow">
                <img
                  src={image}
                  alt={`عمل ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
