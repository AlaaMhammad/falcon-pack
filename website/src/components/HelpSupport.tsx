import { useNavigate } from 'react-router';

export function HelpSupport() {
  const navigate = useNavigate();

  const faqs = [
    {
      question: 'كيف أبلغ عن تسرب غاز؟',
      answer: 'اضغط على زر "إبلاغ" في القائمة السفلية، ثم املأ النموذج البسيط بموقعك ووصف الحالة. سيتم الرد فوراً.'
    },
    {
      question: 'ما هي علامات تسرب الغاز؟',
      answer: 'رائحة كريهة (مثل البيض الفاسد)، صوت صفير بالقرب من الأنابيب، لهب أصفر بدلاً من الأزرق، أو موت النباتات قرب خطوط الغاز.'
    },
    {
      question: 'كم يستغرق وصول الفني؟',
      answer: 'في حالات الطوارئ، يصل الفني خلال 15-30 دقيقة. للفحوصات الروتينية، يتم تحديد موعد مناسب.'
    },
    {
      question: 'هل الخدمة متاحة على مدار الساعة؟',
      answer: 'نعم، فريقنا الفني متاح 24/7 للاستجابة لحالات الطوارئ.'
    },
    {
      question: 'كيف أتتبع حالة البلاغ؟',
      answer: 'يمكنك متابعة حالة البلاغ من خلال قسم "السجل" أو الضغط على البلاغ النشط لمشاهدة التفاصيل.'
    },
    {
      question: 'ماذا أفعل في حالة الطوارئ؟',
      answer: 'أغلق مصدر الغاز فوراً، افتح النوافذ، لا تستخدم الكهرباء، اخرج من المكان، واتصل بنا على رقم الطوارئ.'
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#E8E9EB] mb-3 transition-colors"
        >
          <span className="text-sm font-medium">رجوع</span>
        </button>
        <h1 className="text-2xl font-bold text-[#E8E9EB]">المساعدة والدعم</h1>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        {/* Emergency Contact */}
        <div className="bg-[#EF4444]/15 border border-[#EF4444]/30 rounded-lg p-6 mb-6 text-center">
          <p className="text-sm text-[#9CA3AF] mb-2">رقم الطوارئ</p>
          <h2 className="text-3xl font-bold text-[#EF4444]" dir="ltr">+966 50 123 4567</h2>
          <p className="text-xs text-[#9CA3AF] mt-2">متاح 24/7</p>
        </div>

        {/* Quick Contact */}
        <div className="bg-[#23262D] border border-[#374151] rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-[#E8E9EB] mb-4">تواصل معنا</h2>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">رقم الهاتف</p>
              <p className="font-medium text-[#E8E9EB]" dir="ltr">+966 50 123 4567</p>
            </div>
            <div className="border-t border-[#374151]"></div>
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">واتساب</p>
              <a href="https://wa.me/966501234567" className="font-medium text-[#F59E0B] hover:text-[#FBB040]" dir="ltr">
                +966 50 123 4567
              </a>
            </div>
            <div className="border-t border-[#374151]"></div>
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">البريد الإلكتروني</p>
              <p className="font-medium text-[#E8E9EB]">support@falconpack.com</p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-xl font-bold text-[#E8E9EB] mb-6">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#23262D] border border-[#374151] rounded-lg p-5">
                <h3 className="font-semibold text-[#E8E9EB] mb-2">{faq.question}</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Button */}
        <div className="mt-8 text-center">
          <p className="text-[#9CA3AF] mb-4 text-sm">لم تجد إجابة لسؤالك؟</p>
          <a
            href="tel:+966501234567"
            className="block w-full py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-all safety-shadow-lg"
          >
            اتصل بنا الآن
          </a>
        </div>
      </div>
    </div>
  );
}
