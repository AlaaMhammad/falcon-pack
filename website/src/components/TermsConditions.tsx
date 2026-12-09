import { useNavigate } from 'react-router';

export function TermsConditions() {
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
        <h1 className="text-2xl font-bold text-[#E8E9EB]">الشروط والأحكام</h1>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        <div className="space-y-6">
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">الموافقة على الشروط</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              باستخدام تطبيق FALCON PACK، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">الخدمات المقدمة</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed mb-3">
              نقدم خدمات كشف وإصلاح تسريبات الغاز، الفحوصات الدورية، الصيانة الوقائية، والاستجابة للطوارئ على مدار الساعة.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">البلاغات والطوارئ</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              جميع البلاغات تخضع للمراجعة الفنية. في حالات الطوارئ، سيتم الاستجابة فوراً وفقاً لمعايير السلامة المعتمدة.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">المسؤولية</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              نبذل قصارى جهدنا لتقديم خدمات آمنة وموثوقة. العميل مسؤول عن توفير معلومات دقيقة وتنفيذ إرشادات السلامة.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">السلامة والأمان</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              يجب على العميل الالتزام بجميع إرشادات السلامة المقدمة والسماح للفنيين بالوصول إلى مواقع التسرب المحتملة.
            </p>
          </div>

          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6">
            <h2 className="text-lg font-bold text-[#E8E9EB] mb-3">القانون الحاكم</h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية ومعايير السلامة المعتمدة.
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
