import { ChevronRight, User as UserIcon, Mail, Camera, Save } from 'lucide-react';
import { useState } from 'react';
import { User } from '../App';
import profileImage from 'figma:asset/45b33d4f0f850ef787f5b7d59d433f9263136a87.png';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [photoURL, setPhotoURL] = useState(user.photoURL);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdateUser({ name, email, photoURL });
      setIsEditing(false);
      setIsSaving(false);
    }, 1000);
  };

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
          <div className="w-16 h-16 bg-[#A8D158] rounded-2xl flex items-center justify-center shadow-md">
            <UserIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2D2D2D] mb-1">معلومات الحساب</h1>
            <p className="text-gray-500 text-sm">تحديث بياناتك الشخصية</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 mt-6">
        {/* Profile Photo */}
        <div className="mb-6 bg-white rounded-2xl border border-gray-100 p-8">
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#A8D158] shadow-lg">
                <img 
                  src={profileImage} 
                  alt={name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button 
                className="absolute -bottom-2 -right-2 p-3 bg-[#A8D158] hover:bg-[#5F8C31] rounded-xl shadow-lg transition-all"
                onClick={() => setIsEditing(true)}
              >
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <p className="text-gray-400 text-sm">اضغط على الأيقونة لتغيير الصورة</p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Name Field */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <label className="block text-gray-600 text-sm mb-3 font-medium">
              الاسم الكامل
            </label>
            <div className="relative flex items-center">
              <UserIcon className="absolute right-0 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setIsEditing(true);
                }}
                className="w-full bg-transparent border-none outline-none text-[#2D2D2D] pr-8 text-base font-medium placeholder-gray-400 focus:ring-0"
                placeholder="أدخل اسمك"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <label className="block text-gray-600 text-sm mb-3 font-medium">
              البريد الإلكتروني
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute right-0 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setIsEditing(true);
                }}
                className="w-full bg-transparent border-none outline-none text-[#2D2D2D] pr-8 text-base font-medium placeholder-gray-400 focus:ring-0"
                placeholder="example@email.com"
              />
            </div>
          </div>

          {/* Photo URL Field */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <label className="block text-gray-600 text-sm mb-3 font-medium">
              رابط الصورة (اختياري)
            </label>
            <div className="relative flex items-center">
              <Camera className="absolute right-0 text-gray-400 w-5 h-5" />
              <input
                type="url"
                value={photoURL}
                onChange={(e) => {
                  setPhotoURL(e.target.value);
                  setIsEditing(true);
                }}
                className="w-full bg-transparent border-none outline-none text-[#2D2D2D] pr-8 text-sm font-medium placeholder-gray-400 focus:ring-0"
                placeholder="https://example.com/photo.jpg"
              />
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="w-full bg-[#A8D158] hover:bg-[#5F8C31] transition-all rounded-2xl py-4 shadow-md disabled:opacity-50"
            >
              <div className="flex items-center justify-center gap-2 text-white font-bold">
                {isSaving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>جاري الحفظ...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>حفظ التغييرات</span>
                  </>
                )}
              </div>
            </button>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-[#A8D158]/10 rounded-xl flex items-center justify-center">
              <span className="text-xl">💡</span>
            </div>
            <div className="flex-1">
              <p className="text-gray-500 text-sm leading-relaxed">
                يمكنك تحديث معلوماتك الشخصية في أي وقت. تأكد من استخدام بريد إلكتروني صحيح للتواصل.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}