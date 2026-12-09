import { ChevronRight, FileText, CheckCircle2, AlertCircle, Scale, RefreshCw } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

const sections = [
  {
    icon: CheckCircle2,
    title: 'قبول الشروط',
    content: 'باستخدامك لخدمات EL SAWANI INVEST، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.',
    emoji: '✅'
  },
  {
    icon: Scale,
    title: 'الخدمات المقدمة',
    content: 'نقدم برامج وجبات دايت أسبوعية متنوعة. نحتفظ بالحق في تعديل أو إيقاف أي خدمة دون إشعار مسبق. نبذل قصارى جهدنا لضمان جودة الوجبات وتوصيلها في الوقت المحدد.',
    emoji: '🥗'
  },
  {
    icon: AlertCircle,
    title: 'المسؤولية',
    content: 'نحن غير مسؤولين عن أي حساسية غذائية لم يتم الإبلاغ عنها. يجب على العميل إبلاغنا بأي حساسية أو قيود غذائية عند تقديم الطلب.',
    emoji: '⚠️'
  },
  {
    icon: RefreshCw,
    title: 'الإلغاء والاسترجاع',
    content: 'يمكن إلغاء الطلب قبل 24 ساعة من بدء التوصيل مع استرداد كامل المبلغ. الطلبات الملغاة بعد هذه المدة غير قابلة للاسترداد.',
    emoji: '🔄'
  }
];

const rules = [
  'يجب أن تكون جميع المعلومات المقدمة صحيحة ومحدثة',
  'لا يُسمح باستخدام الخدمة لأي غرض غير قانوني',
  'يحق لنا رفض الخدمة لأي شخص دون إبداء الأسباب',
  'الأسعار قابلة للتغيير دون إشعار مسبق',
  'العميل مسؤول عن توفير عنوان توصيل صحيح ودقيق',
  'لا يُسمح بإعادة بيع خدماتنا لأطراف ثالثة'
];

export function Terms({ onBack }: TermsProps) {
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
          <div className="w-16 h-16 bg-[#F59121] rounded-2xl flex items-center justify-center shadow-md">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">الشروط والأحكام</h1>
            <p className="text-gray-500 text-sm">قواعد استخدام الخدمة</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Introduction */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-[#F59121]/10 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📜</span>
            </div>
            <div className="flex-1">
              <h2 className="text-[#2D2D2D] font-bold text-base mb-3">مقدمة</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                مرحباً بك في EL SAWANI INVEST. هذه الشروط والأحكام تحكم استخدامك لخدماتنا. يرجى قراءتها بعناية قبل البدء باستخدام التطبيق.
              </p>
            </div>
          </div>
        </div>

        {/* Main Sections */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#F59121]/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#F59121]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{section.emoji}</span>
                      <h3 className="text-[#2D2D2D] font-semibold text-sm">{section.title}</h3>
                    </div>
                    <p className="text-gray-500 text-xs leading-relaxed">{section.content}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* General Rules */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#2D2D2D] font-semibold text-sm mb-4 flex items-center gap-2">
            <span className="text-lg">📋</span>
            القواعد العامة
          </h3>
          <div className="space-y-3">
            {rules.map((rule, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-1.5 h-1.5 bg-[#A8D158] rounded-full"></div>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed flex-1">{rule}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact for Terms */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="text-[#2D2D2D] font-semibold text-sm mb-3 flex items-center gap-2">
            <span className="text-lg">📧</span>
            الاستفسارات القانونية
          </h3>
          <p className="text-gray-500 text-xs leading-relaxed mb-3">
            للاستفسارات المتعلقة بالشروط والأحكام، يرجى التواصل معنا:
          </p>
          <a href="mailto:legal@elsawaniinvest.shop" className="text-[#F59121] text-sm font-bold hover:text-[#A8D158] transition-colors">
            legal@elsawaniinvest.shop
          </a>
        </div>

        {/* Last Update */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100">
            <div className="w-2 h-2 bg-[#F59121] rounded-full"></div>
            <p className="text-gray-400 text-xs">آخر تحديث: فبراير 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
