import { ChevronRight, FileText } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

export function TermsOfService({ onBack }: TermsOfServiceProps) {
  const sections = [
    {
      title: '1. قبول الشروط',
      content: 'باستخدامك لتطبيق SARL SALAH GCO، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يجب عليك عدم استخدام التطبيق.'
    },
    {
      title: '2. الحساب والتسجيل',
      content: 'يجب عليك إنشاء حساب لاستخدام بعض ميزات التطبيق. أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور الخاصة بك. توافق على قبول المسؤولية عن جميع الأنشطة التي تحدث تحت حسابك.'
    },
    {
      title: '3. الاستخدام المقبول',
      content: 'يجب عليك استخدام التطبيق للأغراض القانونية فقط. لا يجوز استخدام التطبيق بأي طريقة يمكن أن تلحق الضرر بالتطبيق أو تعطله، أو تتداخل مع استخدام أي طرف آخر له.'
    },
    {
      title: '4. المحتو�� والملكية الفكرية',
      content: 'جميع المحتويات المتاحة على التطبيق، بما في ذلك الدورات والفيديوهات والنصوص والصور، هي ملكية SARL SALAH GCO وتخضع لحقوق الملكية الفكرية. لا يجوز نسخ أو توزيع أو تعديل المحتوى دون إذن كتابي.'
    },
    {
      title: '5. الرسوم والدفع',
      content: 'بعض الدورات والخدمات قد تتطلب دفعاً. الأسعار المعلنة قابلة للتغيير دون إشعار مسبق. جميع الرسوم غير قابلة للاسترداد إلا في حالات محددة تنص عليها سياسة الاسترداد.'
    },
    {
      title: '6. الشهادات والإنجازات',
      content: 'الشهادات التي يتم إصدارها عند إتمام الدورات هي للاستخدام الشخصي فقط. لا يضمن SARL SALAH GCO قبول هذه الشهادات من قبل أطراف ثالثة أو مؤسسات تعليمية أو جهات توظيف.'
    },
    {
      title: '7. إنهاء الحساب',
      content: 'نحتفظ بالحق في تعليق أو إنهاء حسابك في أي وقت وبدون إشعار مسبق إذا انتهكت هذه الشروط أو إذا رأينا أن استخدامك للتطبيق يضر بالآخرين أو بسمعتنا.'
    },
    {
      title: '8. إخلاء المسؤولية',
      content: 'يتم توفير التطبيق "كما هو" و"كما هو متاح" دون أي ضمانات من أي نوع. لا نضمن أن التطبيق سيكون متاحاً دائماً أو خالياً من الأخطاء.'
    },
    {
      title: '9. تحديد المسؤولية',
      content: 'لن نكون مسؤولين عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية أو خاصة ناتجة عن استخدامك أو عدم قدرتك على استخدام التطبيق.'
    },
    {
      title: '10. التغييرات على الشروط',
      content: 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار في التطبيق. استمرارك في استخدام التطبيق بعد التغييرات يعني قبولك للشروط المحدثة.'
    },
    {
      title: '11. القانون الحاكم',
      content: 'تخضع هذه الشروط وتفسر وفقاً للقوانين المعمول بها في الجزائر. أي نزاع ناشئ عن هذه الشروط سيتم حله في المحاكم المختصة.'
    },
    {
      title: '12. الاتصال',
      content: 'لأي أسئلة حول هذه الشروط، يرجى الاتصال بنا عبر: terms@sarlsalahgco.com'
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
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">شروط الخدمة</h1>
            </div>
          </div>
          <p className="text-sm text-gray-600">آخر تحديث: مارس 2026</p>
        </div>
      </div>

      {/* Introduction */}
      <div className="px-6 mt-6">
        <div className="bg-orange-50/50 backdrop-blur-xl rounded-2xl p-5 border border-orange-100/50">
          <p className="text-sm text-gray-700 leading-relaxed">
            مرحباً بك في <span className="font-bold">SARL SALAH GCO</span>. تحدد هذه الشروط والأحكام القواعد واللوائح الخاصة باستخدام تطبيقنا. يرجى قراءتها بعناية قبل استخدام خدماتنا.
          </p>
        </div>
      </div>

      {/* Sections */}
      <div className="px-6 mt-6 space-y-4">
        {sections.map((section, index) => (
          <div 
            key={index}
            className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-gray-100/50 shadow-sm"
          >
            <h2 className="text-base font-bold text-gray-900 mb-3">{section.title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{section.content}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-6 text-center shadow-xl">
          <h3 className="text-lg font-bold text-white mb-2">شكراً لثقتك بنا</h3>
          <p className="text-white/90 text-sm">نلتزم بتوفير أفضل تجربة تعليمية لك</p>
        </div>
      </div>
    </div>
  );
}
