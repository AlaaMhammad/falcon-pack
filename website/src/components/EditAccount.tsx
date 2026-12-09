import { ChevronRight, User, Mail, Smartphone, MapPin, Calendar, Camera, Save } from 'lucide-react';
import { useState } from 'react';
import { DeleteAccountButton } from './DeleteAccountButton';

interface EditAccountProps {
  onBack: () => void;
  userData: {
    name: string;
    email: string;
    avatar: string;
  };
  onDeleteAccount?: () => void;
}

export function EditAccount({ onBack, userData, onDeleteAccount }: EditAccountProps) {
  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: '0123 456 7890',
    city: 'الجزائر العاصمة',
    birthDate: '1995-05-15'
  });

  const handleSave = () => {
    // Here you would typically save the data
    alert('تم حفظ التغييرات بنجاح!');
    onBack();
  };

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl border-b border-gray-100/50">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 opacity-5"></div>
        
        <div className="relative px-6 pt-16 pb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={onBack}
                className="w-10 h-10 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900">تعديل الحساب</h1>
            </div>
            <button 
              onClick={handleSave}
              className="px-4 py-2 bg-gradient-to-br from-blue-600 to-green-500 text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all"
            >
              حفظ
            </button>
          </div>
          <p className="text-sm text-gray-600">قم بتحديث معلوماتك الشخصية</p>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="px-6 mt-8">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <img 
              src={userData.avatar} 
              alt={userData.name}
              className="w-28 h-28 rounded-3xl object-cover ring-4 ring-white shadow-xl"
            />
            <button className="absolute -bottom-2 -left-2 w-12 h-12 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <Camera className="w-5 h-5 text-white" />
            </button>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">{userData.name}</h3>
          <p className="text-sm text-gray-500">اضغط على أيقونة الكاميرا لتغيير الصورة</p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="px-6 mt-8 space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
          <div className="relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <User className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-12 py-4 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="أدخل اسمك الكامل"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
          <div className="relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-12 py-4 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="example@email.com"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
          <div className="relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Smartphone className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-12 py-4 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="0123 456 7890"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">المدينة</label>
          <div className="relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <MapPin className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-12 py-4 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="أدخل المدينة"
            />
          </div>
        </div>

        {/* Birth Date */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">تاريخ الميلاد</label>
          <div className="relative">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="date"
              value={formData.birthDate}
              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-12 py-4 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Additional Options */}
      <div className="px-6 mt-8">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 px-1">
          إعدادات إضافية
        </h3>
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-gray-100/50 shadow-sm overflow-hidden">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50/50 transition-all">
            <ChevronRight className="w-5 h-5 text-gray-400 rotate-180" />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold text-gray-900">تغيير كلمة المرور</p>
              <p className="text-xs text-gray-500 mt-0.5">آخر تغيير منذ 3 أشهر</p>
            </div>
          </button>
          <div className="h-px bg-gray-100 mx-4"></div>
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50/50 transition-all">
            <ChevronRight className="w-5 h-5 text-gray-400 rotate-180" />
            <div className="flex-1 text-right">
              <p className="text-sm font-semibold text-gray-900">المصادقة الثنائية</p>
              <p className="text-xs text-gray-500 mt-0.5">حماية إضافية لحسابك</p>
            </div>
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="px-6 mt-8">
        <button 
          onClick={handleSave}
          className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-br from-blue-600 to-green-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <Save className="w-5 h-5" />
          <span>حفظ التغييرات</span>
        </button>
      </div>

      {/* Danger Zone */}
      <div className="px-6 mt-8">
        <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-3 px-1">
          منطقة خطرة
        </h3>
        <div className="bg-red-50/50 backdrop-blur-xl rounded-2xl border border-red-100/50 overflow-hidden">
          <DeleteAccountButton onDeleteAccount={onDeleteAccount} />
        </div>
      </div>
    </div>
  );
}