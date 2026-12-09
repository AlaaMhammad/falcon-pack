import { ChevronRight, Shield, Lock, Eye, Database, UserCheck } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

const sections = [
  {
    icon: Database,
    title: 'جمع البيانات',
    content: 'نقوم بجمع المعلومات الأساسية فقط اللازمة لتقديم خدماتنا، مثل الاسم والبريد الإلكتروني ورقم الهاتف وعنوان التوصيل. لا نقوم بجمع أي بيانات حساسة أو غير ضرورية.',
    emoji: '📊'
  },
  {
    icon: Lock,
    title: 'حماية البيانات',
    content: 'نستخدم أحدث تقنيات التشفير والحماية لضمان سرية وأمان بياناتك الشخصية. جميع البيانات محمية بموجب معايير الأمان الدولية.',
    emoji: '🔒'
  },
  {
    icon: Eye,
    title: 'استخدام البيانات',
    content: 'نستخدم معلوماتك فقط لتوصيل الوجبات والتواصل معك بخصوص طلباتك. لا نشارك بياناتك مع أي طرف ثالث دون موافقتك الصريحة.',
    emoji: '👁️'
  },
  {
    icon: UserCheck,
    title: 'حقوقك',
    content: 'لديك الحق في الوصول إلى بياناتك، تعديلها، أو حذفها في أي وقت. يمكنك طلب نسخة من بياناتك أو حذف حسابك نهائياً من إعدادات الحساب.',
    emoji: '✅'
  }
];

export function Privacy({ onBack }: PrivacyProps) {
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
          <div className="w-16 h-16 bg-[#5F8C31] rounded-2xl flex items-center justify-center shadow-md">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">سياسة الخصوصية</h1>
            <p className="text-gray-500 text-sm">حماية بياناتك أولويتنا</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Introduction */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-[#A8D158]/10 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🛡️</span>
            </div>
            <div className="flex-1">
              <h2 className="text-[#2D2D2D] font-bold text-base mb-3">التزامنا بالخصوصية</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                في EL SAWANI INVEST، نحن ملتزمون بحماية خصوصيتك وأمان معلوماتك الشخصية. نوضح لك في هذه السياسة كيفية جمع واستخدام وحماية بياناتك.
              </p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-4 mb-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#A8D158]/10 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#5F8C31]" />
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

        {/* Additional Info */}
        <div className="space-y-4 mb-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#2D2D2D] font-semibold text-sm mb-3 flex items-center gap-2">
              <span className="text-lg">📝</span>
              ملفات تعريف الارتباط (Cookies)
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed">
              نستخدم ملفات تعريف الارتباط لتحسين تجربتك في استخدام التطبيق. يمكنك التحكم في هذه الملفات من خلال إعدادات المتصفح.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-[#2D2D2D] font-semibold text-sm mb-3 flex items-center gap-2">
              <span className="text-lg">📧</span>
              التواصل والاستفسارات
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-3">
              إذا كان لديك أي استفسار بخصوص سياسة الخصوصية، يمكنك التواصل معنا على:
            </p>
            <a href="mailto:privacy@elsawaniinvest.shop" className="text-[#5F8C31] text-sm font-bold hover:text-[#A8D158] transition-colors">
              privacy@elsawaniinvest.shop
            </a>
          </div>
        </div>

        {/* Last Update */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100">
            <div className="w-2 h-2 bg-[#A8D158] rounded-full"></div>
            <p className="text-gray-400 text-xs">آخر تحديث: فبراير 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
