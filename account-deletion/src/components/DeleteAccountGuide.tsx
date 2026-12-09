import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/bfd20721557cd55f03e3097626b84d7a51bf569d.png";
import step2Image from "figma:asset/46db073d6f9f6f2f91abf19c8ddca633e30b8d8a.png";
import step3Image from "figma:asset/5861ab95fa4f09ba6e2299f22d4caf832ec89a14.png";
import logoImage from "figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على صورة الحساب",
      description: "في أسفل التطبيق، اضغط على نص \"الحساب\" في أقصى اليسار من شريط التنقل السفلي للوصول إلى صفحة الملف الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الحساب، قم بالتمرير للأسفل حتى نهاية الصفحة، ثم اضغط على زر "حذف الحساب" باللون الأحمر في الأسفل.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تأكيد بعنوان "تأكيد حذف الحساب". اقرأ التحذير، ثم اضغط على زر "نعم، احذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-amber-50 to-orange-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-900 to-blue-950 text-white py-16 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="FALCON PACK Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">FALCON PACK</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border-r-4 border-red-500 p-6 rounded-3xl mb-12 flex gap-4 shadow-md">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-red-800 text-lg mb-2 font-semibold">تحذير هام</h3>
            <p className="text-red-700">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من FALCON PACK.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow border-2 border-amber-200">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-slate-800 via-blue-900 to-amber-600 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg">
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-amber-600" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4 font-bold">{step.title}</h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-slate-100 to-amber-100 rounded-3xl p-4 shadow-inner border-2 border-amber-200">
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 text-amber-600 animate-bounce" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}