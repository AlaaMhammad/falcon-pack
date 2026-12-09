import { useNavigate } from 'react-router';
import { useState } from 'react';
import logo from 'figma:asset/90bc445d48d0bd189d7fea76fb2cee45829e5a3d.png';

export function Dashboard() {
  const navigate = useNavigate();
  const [systemStatus, setSystemStatus] = useState<'safe' | 'warning' | 'danger'>('safe');

  const statusConfig = {
    safe: {
      label: 'آمن',
      color: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]',
      dimBg: 'bg-[#10B981]/15',
      glow: 'glow-safe',
    },
    warning: {
      label: 'تحذير',
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#F59E0B]',
      dimBg: 'bg-[#F59E0B]/15',
      glow: 'glow-warning',
    },
    danger: {
      label: 'خطر',
      color: 'text-[#EF4444]',
      bgColor: 'bg-[#EF4444]',
      dimBg: 'bg-[#EF4444]/15',
      glow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)]',
    },
  };

  const status = statusConfig[systemStatus];

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <div className="flex items-center gap-4 mb-3">
          <img src={logo} alt="FALCON PACK" className="w-16 h-16" />
          <div>
            <h1 className="text-2xl font-bold text-[#E8E9EB]">FALCON PACK</h1>
            <p className="text-sm text-[#9CA3AF]">نظام مراقبة تسريبات الغاز</p>
          </div>
        </div>
      </div>

      {/* Main Status */}
      <div className="px-6 py-8">
        <div className={`bg-[#23262D] rounded-lg border border-[#374151] p-8 text-center safety-shadow-lg ${status.glow}`}>
          <p className="text-sm text-[#9CA3AF] mb-3 tracking-wide">حالة الأمان</p>
          
          {/* Status Indicator */}
          <div className={`w-32 h-32 ${status.dimBg} rounded-full flex items-center justify-center mx-auto mb-6`}>
            <div className={`w-20 h-20 ${status.bgColor} rounded-full`}></div>
          </div>
          
          <h2 className={`text-4xl font-bold ${status.color} mb-2`}>{status.label}</h2>
          <p className="text-[#9CA3AF] text-sm">النظام يعمل بشكل طبيعي</p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          {/* Last Check */}
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-5">
            <p className="text-xs text-[#9CA3AF] mb-2">آخر فحص</p>
            <p className="text-lg font-semibold text-[#E8E9EB]">منذ ساعتين</p>
          </div>

          {/* Risk Level */}
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-5">
            <p className="text-xs text-[#9CA3AF] mb-2">مستوى الخطر</p>
            <p className="text-lg font-semibold text-[#10B981]">منخفض</p>
          </div>

          {/* Pipeline Status */}
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-5 col-span-2">
            <p className="text-xs text-[#9CA3AF] mb-2">حالة الأنابيب</p>
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-[#E8E9EB]">جيدة</p>
              <div className="flex gap-1">
                <div className="w-2 h-8 bg-[#10B981] rounded"></div>
                <div className="w-2 h-8 bg-[#10B981] rounded"></div>
                <div className="w-2 h-8 bg-[#10B981] rounded"></div>
                <div className="w-2 h-8 bg-[#10B981] rounded"></div>
                <div className="w-2 h-8 bg-[#374151] rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => navigate('/report')}
          className="w-full mt-6 py-4 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-all safety-shadow-lg"
        >
          طلب فحص فوري
        </button>

        {/* Quick Links */}
        <div className="mt-6 space-y-3">
          <button
            onClick={() => navigate('/safety')}
            className="w-full bg-[#23262D] border border-[#374151] rounded-lg p-4 text-right hover:bg-[#2D3139] transition-colors"
          >
            <p className="font-semibold text-[#E8E9EB]">إرشادات السلامة</p>
            <p className="text-xs text-[#9CA3AF] mt-1">تعرف على إجراءات الطوارئ</p>
          </button>

          <button
            onClick={() => navigate('/history')}
            className="w-full bg-[#23262D] border border-[#374151] rounded-lg p-4 text-right hover:bg-[#2D3139] transition-colors"
          >
            <p className="font-semibold text-[#E8E9EB]">سجل الحالات</p>
            <p className="text-xs text-[#9CA3AF] mt-1">عرض الفحوصات السابقة</p>
          </button>
        </div>

        {/* System Info */}
        <div className="mt-6 bg-[#2D3139] border border-[#374151] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-[#9CA3AF]">حالة النظام</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></div>
              <p className="text-xs text-[#10B981]">متصل</p>
            </div>
          </div>
          <p className="text-xs text-[#9CA3AF]">آخر تحديث: الآن</p>
        </div>
      </div>
    </div>
  );
}