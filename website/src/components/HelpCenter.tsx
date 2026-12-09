import { ChevronRight, MessageCircle, Book, Video, Mail } from 'lucide-react';

interface HelpCenterProps {
  onBack: () => void;
}

export function HelpCenter({ onBack }: HelpCenterProps) {
  const helpTopics = [
    {
      id: 1,
      icon: Book,
      title: 'الأسئلة الشائعة',
      description: 'إجابات على الأسئلة الأكثر شيوعاً',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      icon: Video,
      title: 'دروس فيديو تعليمية',
      description: 'تعلم كيفية استخدام التطبيق',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 3,
      icon: MessageCircle,
      title: 'الدردشة المباشرة',
      description: 'تحدث مع فريق الدعم',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      icon: Mail,
      title: 'راسلنا عبر البريد',
      description: 'support@sarlsalahgco.com',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const faqs = [
    {
      question: 'كيف أبدأ دورة جديدة؟',
      answer: 'انتقل إلى قسم الدورات واختر الدورة التي تريد البدء بها، ثم اضغط على زر "ابدأ الآن".'
    },
    {
      question: 'هل يمكنني الوصول للدورات بدون إنترنت؟',
      answer: 'نعم، يمكنك تحميل الدروس للوصول إليها بدون اتصال بالإنترنت.'
    },
    {
      question: 'كيف أحصل على الشهادة؟',
      answer: 'بعد إكمال جميع دروس الدورة والنجاح في الاختبار النهائي، ستحصل على شهادة إتمام تلقائياً.'
    },
    {
      question: 'هل يمكنني استرجاع الأموال؟',
      answer: 'نعم، يمكنك طلب استرجاع الأموال خلال 14 يوم من تاريخ الشراء.'
    }
  ];

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 opacity-5"></div>
        
        <div className="relative px-6 pt-16 pb-6">
          <div className="flex items-center gap-4 mb-6">
            <button 
              onClick={onBack}
              className="w-10 h-10 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">مركز المساعدة</h1>
          </div>
          <p className="text-sm text-gray-600">نحن هنا لمساعدتك في أي وقت</p>
        </div>
      </div>

      {/* Help Topics */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">كيف يمكننا مساعدتك؟</h2>
        <div className="grid grid-cols-2 gap-4">
          {helpTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <button
                key={topic.id}
                className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-gray-100/50 shadow-sm hover:shadow-md transition-all text-right group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${topic.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-1">{topic.title}</h3>
                <p className="text-xs text-gray-500">{topic.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">الأسئلة الشائعة</h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-gray-100/50 shadow-sm"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-2">{faq.question}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-br from-blue-600 to-green-500 rounded-3xl p-6 text-center shadow-xl">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">هل تحتاج مساعدة إضافية؟</h3>
          <p className="text-white/90 text-sm mb-4">تواصل مع فريق الدعم الفني</p>
          <button className="w-full py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition-all">
            ابدأ المحادثة
          </button>
        </div>
      </div>
    </div>
  );
}
