import { useNavigate } from 'react-router';

export function PrivacyPolicy() {
  const navigate = useNavigate();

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
        <h1 className="text-2xl font-bold text-[#E8E9EB]">سياسة الخصوصية</h1>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        <div className="space-y-6">
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">المقدمة</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              نحن في FALCON PACK نلتزم بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية المعلومات المتعلقة بخدمات كشف تسريبات الغاز.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">جمع المعلومات</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed mb-3">
              نقوم بجمع المعلومات التالية:
            </p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2"></div>
                <p className="text-sm text-[#9CA3AF]">الاسم الكامل</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2"></div>
                <p className="text-sm text-[#9CA3AF]">رقم الهاتف</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2"></div>
                <p className="text-sm text-[#9CA3AF]">البريد الإلكتروني</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2"></div>
                <p className="text-sm text-[#9CA3AF]">العنوان</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full mt-2"></div>
                <p className="text-sm text-[#9CA3AF]">تفاصيل البلاغات والفحوصات</p>
              </div>
            </div>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">استخدام المعلومات</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              نستخدم المعلومات المجمعة لتقديم خدمات كشف وإصلاح تسريبات الغاز، التواصل معك بخصوص البلاغات، تحسين جودة خدماتنا، وإرسال تحديثات حول السلامة والصيانة.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">حماية المعلومات</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              نتخذ التدابير الأمنية المناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به. جميع البيانات محمية بتشفير متقدم.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">حقوقك</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              لديك الحق في الوصول إلى معلوماتك، تصحيح المعلومات غير الدقيقة، طلب حذف معلوماتك، والاعتراض على معالجة معلوماتك.
            </p>
          </div>

          <div className="bg-[#2D3139] border border-[#374151] rounded-lg p-4">
            <p className="text-xs text-[#9CA3AF]">آخر تحديث: مارس 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}
