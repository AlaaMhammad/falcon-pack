import { ChevronRight, MessageCircle, Mail, Phone, Clock } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

const faqs = [
  {
    question: 'كيف أطلب برنامج دايت؟',
    answer: 'اضغط على "اطلب" من القائمة السفلية، ثم اختر البرنامج المناسب، وقم بتعبئة البيانات المطلوبة.',
    emoji: '🥗'
  },
  {
    question: 'ما هي مدة البرامج المتاحة؟',
    answer: 'نوفر برامج أسبوعية (7 أيام)، أسبوعين (14 يوم)، 3 أسابيع (21 يوم)، وشهرية (30 يوم).',
    emoji: '📅'
  },
  {
    question: 'هل يمكن تخصيص الوجبات؟',
    answer: 'نعم! يمكنك إضافة ملاحظاتك وتفضيلاتك عند الطلب، وسنقوم بتخصيص الوجبات حسب احتياجاتك.',
    emoji: '✨'
  },
  {
    question: 'متى يبدأ التوصيل؟',
    answer: 'يبدأ التوصيل في التاريخ والوقت الذي تختاره عند تقديم الطلب. نوصل الوجبات طازجة يومياً.',
    emoji: '🚚'
  },
  {
    question: 'هل التوصيل مجاني؟',
    answer: 'نعم، التوصيل مجاني تماماً لجميع أنحاء المملكة العربية السعودية.',
    emoji: '🎁'
  },
  {
    question: 'كيف أتابع طلبي؟',
    answer: 'يمكنك متابعة جميع طلباتك من خلال قسم "طلباتي" في القائمة السفلية.',
    emoji: '📋'
  }
];

const contactMethods = [
  {
    icon: Mail,
    title: 'البريد الإلكتروني',
    value: 'support@elsawaniinvest.shop'
  },
  {
    icon: Phone,
    title: 'الهاتف',
    value: '+966 XX XXX XXXX'
  },
  {
    icon: Clock,
    title: 'أوقات العمل',
    value: 'السبت - الخميس: 9 صباحاً - 9 مساءً'
  }
];

export function Help({ onBack }: HelpProps) {
  return (
    <div className="min-h-screen bg-[#FAFAF5] pb-28 max-w-[430px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="bg-white pt-16 pb-8 px-6 border-b border-gray-100">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 group"
        >
          <div className="p-2 bg-gray-100 rounded-xl group-hover:bg-gray-200 transition-all">
            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="font-semibold text-gray-700">رجوع</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-[#A8D158] rounded-2xl flex items-center justify-center shadow-md">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">مركز المساعدة</h1>
            <p className="text-gray-500 text-sm">الأسئلة الشائعة والدعم الفني</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* FAQs Section */}
        <div className="mb-6">
          <h2 className="text-[#2D2D2D] font-bold text-base mb-4">الأسئلة الشائعة</h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#A8D158]/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl">{faq.emoji}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#2D2D2D] font-semibold text-sm mb-2">{faq.question}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-6">
          <h2 className="text-[#2D2D2D] font-bold text-base mb-4">تواصل معنا</h2>

          <div className="space-y-3">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <div key={index} className="bg-white rounded-2xl border border-gray-100 p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#A8D158] rounded-xl flex items-center justify-center shadow-sm">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-400 text-xs mb-1">{method.title}</p>
                      <p className="text-[#2D2D2D] text-sm font-semibold">{method.value}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Support Button */}
        <button className="w-full bg-[#A8D158] hover:bg-[#5F8C31] transition-all rounded-2xl py-4 shadow-md mb-6">
          <div className="flex items-center justify-center gap-2 text-white font-bold">
            <MessageCircle className="w-5 h-5" />
            <span>تحدث مع فريق الدعم</span>
          </div>
        </button>

        {/* Info Box */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
          <div className="w-12 h-12 bg-[#A8D158]/10 rounded-xl flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl">💬</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            نحن هنا لمساعدتك! لا تتردد في التواصل معنا في أي وقت
          </p>
        </div>
      </div>
    </div>
  );
}
