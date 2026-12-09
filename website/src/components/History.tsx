import { useNavigate } from 'react-router';

export function History() {
  const navigate = useNavigate();

  const cases = [
    {
      id: '12345',
      date: '2024-03-20',
      time: '14:30',
      type: 'فحص روتيني',
      status: 'مكتمل',
      result: 'آمن',
      statusColor: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/15',
    },
    {
      id: '12344',
      date: '2024-03-18',
      time: '10:15',
      type: 'بلاغ تسرب',
      status: 'جاري',
      result: 'قيد المعالجة',
      statusColor: 'text-[#F59E0B]',
      bgColor: 'bg-[#F59E0B]/15',
    },
    {
      id: '12343',
      date: '2024-03-15',
      time: '16:45',
      type: 'صيانة دورية',
      status: 'مكتمل',
      result: 'تم الإصلاح',
      statusColor: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/15',
    },
    {
      id: '12342',
      date: '2024-03-10',
      time: '09:20',
      type: 'فحص طارئ',
      status: 'مكتمل',
      result: 'آمن',
      statusColor: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/15',
    },
    {
      id: '12341',
      date: '2024-03-05',
      time: '13:30',
      type: 'بلاغ تسرب',
      status: 'مكتمل',
      result: 'تم الإصلاح',
      statusColor: 'text-[#10B981]',
      bgColor: 'bg-[#10B981]/15',
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-6">
        <h1 className="text-2xl font-bold text-[#E8E9EB]">سجل الحالات</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">عرض جميع الفحوصات والبلاغات السابقة</p>
      </div>

      {/* Stats */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-[#23262D] rounded-lg border border-[#374151] p-4 text-center">
            <p className="text-2xl font-bold text-[#E8E9EB]">5</p>
            <p className="text-xs text-[#9CA3AF] mt-1">إجمالي</p>
          </div>
          <div className="bg-[#10B981]/15 rounded-lg border border-[#10B981]/30 p-4 text-center">
            <p className="text-2xl font-bold text-[#10B981]">4</p>
            <p className="text-xs text-[#9CA3AF] mt-1">مكتمل</p>
          </div>
          <div className="bg-[#F59E0B]/15 rounded-lg border border-[#F59E0B]/30 p-4 text-center">
            <p className="text-2xl font-bold text-[#F59E0B]">1</p>
            <p className="text-xs text-[#9CA3AF] mt-1">جاري</p>
          </div>
        </div>

        {/* Cases List */}
        <div className="space-y-4">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              onClick={() => caseItem.status === 'جاري' && navigate(`/inspection/${caseItem.id}`)}
              className={`bg-[#23262D] rounded-lg border border-[#374151] p-5 safety-shadow ${
                caseItem.status === 'جاري' ? 'cursor-pointer hover:bg-[#2D3139]' : ''
              } transition-colors`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-[#E8E9EB]">{caseItem.type}</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">رقم البلاغ: {caseItem.id}</p>
                </div>
                <div className={`px-3 py-1 ${caseItem.bgColor} rounded-full`}>
                  <span className={`text-xs font-semibold ${caseItem.statusColor}`}>
                    {caseItem.status}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="flex items-center justify-between pt-3 border-t border-[#374151]">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">التاريخ</p>
                    <p className="text-sm text-[#E8E9EB] font-medium">{caseItem.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF]">الوقت</p>
                    <p className="text-sm text-[#E8E9EB] font-medium">{caseItem.time}</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-xs text-[#9CA3AF]">النتيجة</p>
                  <p className={`text-sm font-semibold ${caseItem.statusColor}`}>{caseItem.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No More Data */}
        <div className="text-center mt-6">
          <p className="text-sm text-[#9CA3AF]">نهاية السجل</p>
        </div>
      </div>
    </div>
  );
}
