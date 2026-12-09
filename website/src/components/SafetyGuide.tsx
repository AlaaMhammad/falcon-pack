import { useNavigate } from 'react-router';

export function SafetyGuide() {
  const navigate = useNavigate();

  const guidelines = [
    {
      title: 'عند اكتشاف تسرب الغاز',
      steps: [
        'أغلق مصدر الغاز الرئيسي فوراً',
        'افتح جميع النوافذ والأبواب للتهوية',
        'لا تستخدم أي أجهزة كهربائية',
        'لا تشعل أي نار أو ولاعات',
        'اخرج من المكان واتصل بنا',
      ],
    },
    {
      title: 'ما يجب تجنبه',
      steps: [
        'لا تشغل أو تطفئ الإضاءة',
        'لا تستخدم الهاتف داخل المكان',
        'لا تستخدم المصاعد',
        'لا تحاول إصلاح التسرب بنفسك',
        'لا تتجاهل رائحة الغاز',
      ],
    },
    {
      title: 'علامات تسرب الغاز',
      steps: [
        'رائحة كريهة مشابهة للبيض الفاسد',
        'صوت صفير بالقرب من الأنابيب',
        'موت النباتات قرب الأنابيب',
        'فقاعات في المياه الراكدة',
        'لهب أصفر بدلاً من الأزرق',
      ],
    },
    {
      title: 'الصيانة الدورية',
      steps: [
        'فحص الأنابيب كل 6 أشهر',
        'تنظيف الموقد والشعلات',
        'فحص خراطيم التوصيل',
        'استبدال الخراطيم القديمة',
        'اختبار أجهزة الكشف',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <h1 className="text-2xl font-bold text-[#E8E9EB]">إرشادات السلامة</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">دليل شامل للتعامل مع الغاز بأمان</p>
      </div>

      {/* Emergency Number */}
      <div className="px-6 py-6">
        <div className="bg-[#EF4444]/15 border border-[#EF4444]/30 rounded-lg p-5 mb-6 text-center">
          <p className="text-sm text-[#9CA3AF] mb-2">رقم الطوارئ</p>
          <h2 className="text-3xl font-bold text-[#EF4444]" dir="ltr">+966 50 123 4567</h2>
          <p className="text-xs text-[#9CA3AF] mt-2">متاح 24/7</p>
        </div>

        {/* Guidelines */}
        <div className="space-y-6">
          {guidelines.map((guideline, index) => (
            <div key={index} className="bg-[#23262D] rounded-lg border border-[#374151] p-6 safety-shadow">
              <h3 className="text-lg font-bold text-[#E8E9EB] mb-4">{guideline.title}</h3>
              
              <div className="space-y-3">
                {guideline.steps.map((step, stepIndex) => (
                  <div key={stepIndex} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#2D3139] rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#F59E0B]">{stepIndex + 1}</span>
                    </div>
                    <p className="text-sm text-[#E8E9EB] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Important Note */}
        <div className="mt-6 bg-[#F59E0B]/15 border border-[#F59E0B]/30 rounded-lg p-5">
          <h4 className="text-[#F59E0B] font-bold mb-2">ملاحظة مهمة</h4>
          <p className="text-sm text-[#E8E9EB] leading-relaxed">
            في حالة الشك بوجود تسرب، لا تتردد في الإبلاغ فوراً. السلامة أولاً دائماً.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={() => navigate('/report')}
          className="w-full mt-6 py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-all safety-shadow-lg"
        >
          الإبلاغ عن تسرب الآن
        </button>
      </div>
    </div>
  );
}
