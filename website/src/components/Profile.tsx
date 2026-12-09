import { useState } from 'react';
import { useNavigate } from 'react-router';

export function Profile() {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const userData = {
    name: 'محمد أحمد',
    email: 'demo@falconpack.shop',
    phone: '0501234567',
    address: 'الرياض، حي النخيل',
  };

  const stats = [
    { label: 'إجمالي البلاغات', value: '5' },
    { label: 'الفحوصات المكتملة', value: '4' },
    { label: 'قيد المعالجة', value: '1' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('falcon_auth');
    navigate('/auth/login');
  };

  const handleDeleteAccount = () => {
    localStorage.removeItem('falcon_auth');
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-[#1A1D23] pb-20">
      {/* Header */}
      <div className="bg-[#23262D] border-b border-[#374151] px-6 py-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-[#F59E0B]/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl font-bold text-[#F59E0B]">{userData.name.charAt(0)}</span>
          </div>
          <h1 className="text-2xl font-bold text-[#E8E9EB] mb-1">{userData.name}</h1>
          <p className="text-sm text-[#9CA3AF]">{userData.email}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-[#23262D] rounded-lg border border-[#374151] p-4 text-center">
              <p className="text-2xl font-bold text-[#E8E9EB]">{stat.value}</p>
              <p className="text-xs text-[#9CA3AF] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* User Info */}
        <div className="bg-[#23262D] rounded-lg border border-[#374151] p-6 mb-6 safety-shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#E8E9EB]">معلومات الحساب</h2>
            <button
              onClick={() => navigate('/app/edit-profile')}
              className="px-4 py-2 bg-[#F59E0B]/20 text-[#F59E0B] rounded-lg text-sm font-semibold hover:bg-[#F59E0B]/30 transition-colors"
            >
              تعديل
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">الاسم</p>
              <p className="font-medium text-[#E8E9EB]">{userData.name}</p>
            </div>
            <div className="border-t border-[#374151]"></div>
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">البريد الإلكتروني</p>
              <p className="font-medium text-[#E8E9EB]">{userData.email}</p>
            </div>
            <div className="border-t border-[#374151]"></div>
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">رقم الهاتف</p>
              <p className="font-medium text-[#E8E9EB]" dir="ltr">{userData.phone}</p>
            </div>
            <div className="border-t border-[#374151]"></div>
            <div>
              <p className="text-xs text-[#9CA3AF] mb-1">العنوان</p>
              <p className="font-medium text-[#E8E9EB]">{userData.address}</p>
            </div>
          </div>
        </div>

        {/* Settings Links */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => navigate('/app/privacy')}
            className="w-full bg-[#23262D] border border-[#374151] rounded-lg p-4 text-right hover:bg-[#2D3139] transition-colors"
          >
            <span className="font-semibold text-[#E8E9EB]">سياسة الخصوصية</span>
          </button>
          
          <button
            onClick={() => navigate('/app/terms')}
            className="w-full bg-[#23262D] border border-[#374151] rounded-lg p-4 text-right hover:bg-[#2D3139] transition-colors"
          >
            <span className="font-semibold text-[#E8E9EB]">الشروط والأحكام</span>
          </button>
          
          <button
            onClick={() => navigate('/app/help')}
            className="w-full bg-[#23262D] border border-[#374151] rounded-lg p-4 text-right hover:bg-[#2D3139] transition-colors"
          >
            <span className="font-semibold text-[#E8E9EB]">المساعدة والدعم</span>
          </button>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={handleLogout}
            className="w-full py-3 bg-[#F59E0B] text-[#1A1D23] rounded-lg font-bold hover:bg-[#FBB040] transition-colors safety-shadow"
          >
            تسجيل الخروج
          </button>
          
          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full py-3 bg-[#23262D] border-2 border-[#EF4444] text-[#EF4444] rounded-lg font-bold hover:bg-[#EF4444]/10 transition-colors"
          >
            حذف الحساب
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center px-6 z-50">
          <div className="bg-[#23262D] rounded-lg p-6 max-w-md w-full safety-shadow-lg border border-[#374151]">
            <h3 className="text-xl font-bold text-[#E8E9EB] mb-4">تأكيد حذف الحساب</h3>
            <p className="text-[#9CA3AF] mb-6 leading-relaxed">
              هل أنت متأكد من رغبتك في حذف حسابك؟ هذا الإجراء لا يمكن التراجع عنه وسيتم حذف جميع بياناتك بشكل نهائي.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={handleDeleteAccount}
                className="flex-1 py-3 bg-[#EF4444] text-white rounded-lg font-bold hover:bg-[#DC2626] transition-colors"
              >
                نعم، احذف الحساب
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 bg-[#2D3139] text-[#E8E9EB] rounded-lg font-bold hover:bg-[#374151] transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}