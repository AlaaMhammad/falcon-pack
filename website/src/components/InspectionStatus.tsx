import { useNavigate, useParams } from 'react-router';

export function InspectionStatus() {
  const navigate = useNavigate();
  const { inspectionId } = useParams();

  const stages = [
    { id: 1, label: 'تم استلام البلاغ', status: 'completed', time: '14:30' },
    { id: 2, label: 'جاري التحقق', status: 'completed', time: '14:35' },
    { id: 3, label: 'الفني في الطريق', status: 'active', time: '14:45' },
    { id: 4, label: 'تم الإصلاح', status: 'pending', time: '--' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-[#10B981]';
      case 'active':
        return 'bg-[#F59E0B]';
      case 'pending':
        return 'bg-[#374151]';
      default:
        return 'bg-[#374151]';
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <button
          onClick={() => navigate('/app')}
          className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#E8E9EB] mb-3 transition-colors"
        >
          <span className="text-sm font-medium">رجوع</span>
        </button>
        <h1 className="text-2xl font-bold text-[#E8E9EB]">حالة الفحص</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">رقم البلاغ: {inspectionId}</p>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        {/* Current Status */}
        <div className="bg-[#F59E0B]/15 border border-[#F59E0B]/30 rounded-lg p-6 mb-8 text-center">
          <p className="text-sm text-[#9CA3AF] mb-2">الحالة الحالية</p>
          <h2 className="text-2xl font-bold text-[#F59E0B]">الفني في الطريق</h2>
          <p className="text-sm text-[#9CA3AF] mt-2">الوقت المتوقع للوصول: 15 دقيقة</p>
        </div>

        {/* Timeline */}
        <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6 safety-shadow-lg">
          <h3 className="text-lg font-semibold text-[#E8E9EB] mb-6">مراحل المعالجة</h3>
          
          <div className="space-y-6">
            {stages.map((stage, index) => (
              <div key={stage.id} className="flex items-start gap-4">
                {/* Timeline Line */}
                <div className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(stage.status)}`}></div>
                  {index < stages.length - 1 && (
                    <div className={`w-0.5 h-12 ${stage.status === 'completed' ? 'bg-[#10B981]' : 'bg-[#374151]'}`}></div>
                  )}
                </div>

                {/* Stage Info */}
                <div className="flex-1 -mt-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-semibold ${stage.status === 'pending' ? 'text-[#9CA3AF]' : 'text-[#E8E9EB]'}`}>
                      {stage.label}
                    </h4>
                    <span className="text-sm text-[#9CA3AF]">{stage.time}</span>
                  </div>
                  {stage.status === 'active' && (
                    <p className="text-xs text-[#F59E0B]">جاري التنفيذ...</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inspector Info */}
        <div className="mt-6 bg-[#23262D] rounded-lg border border-[#374151] p-5">
          <h4 className="text-sm font-semibold text-[#E8E9EB] mb-3">معلومات الفني</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-[#9CA3AF]">الاسم</span>
              <span className="text-sm text-[#E8E9EB] font-medium">أحمد محمد</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#9CA3AF]">رقم الهاتف</span>
              <span className="text-sm text-[#E8E9EB] font-medium" dir="ltr">+966 50 123 4567</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#9CA3AF]">الخبرة</span>
              <span className="text-sm text-[#E8E9EB] font-medium">8 سنوات</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-3">
          <button className="w-full py-3 bg-[#2D3139] border border-[#374151] text-[#E8E9EB] rounded-lg font-semibold hover:bg-[#374151] transition-colors">
            تتبع موقع الفني
          </button>
          
          <button className="w-full py-3 bg-[#2D3139] border border-[#374151] text-[#E8E9EB] rounded-lg font-semibold hover:bg-[#374151] transition-colors">
            التواصل مع الفني
          </button>
        </div>
      </div>
    </div>
  );
}