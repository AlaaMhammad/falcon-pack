import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeleteAccountModal({ isOpen, onClose }: DeleteAccountModalProps) {
  const [confirmText, setConfirmText] = useState('');

  const handleDelete = () => {
    if (confirmText === 'حذف حسابي') {
      alert('تم حذف حسابك بنجاح!');
      onClose();
      setConfirmText('');
      // Here you would typically call an API to delete the account
    } else {
      alert('يرجى كتابة "حذف حسابي" بشكل صحيح للتأكيد');
    }
  };

  const handleClose = () => {
    onClose();
    setConfirmText('');
  };

  return (
    <>
      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 w-full max-w-md overflow-hidden mx-auto" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
            {/* Header with gradient */}
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-orange-500 to-red-600 opacity-10"></div>
              
              <div className="relative p-6 pb-4">
                <button 
                  onClick={handleClose}
                  className="absolute left-4 top-4 w-10 h-10 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>

                <div className="flex flex-col items-center text-center pt-2">
                  <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl flex items-center justify-center mb-4 shadow-lg">
                    <AlertTriangle className="w-10 h-10 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">تحذير: حذف الحساب</h2>
                  <p className="text-sm text-gray-600">هذا الإجراء دائم ولا يمكن التراجع عنه</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 pt-4">
              <div className="bg-red-50/70 backdrop-blur-xl rounded-2xl p-5 border border-red-100/50 mb-6">
                <h3 className="text-sm font-bold text-red-900 mb-3">ماذا سيحدث عند حذف حسابك:</h3>
                <ul className="space-y-2 text-right">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 text-xs mt-1">●</span>
                    <span className="text-sm text-red-700 flex-1">سيتم حذف جميع بياناتك الشخصية نهائياً</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 text-xs mt-1">●</span>
                    <span className="text-sm text-red-700 flex-1">سيتم فقدان الوصول إلى جميع الدورات المسجلة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 text-xs mt-1">●</span>
                    <span className="text-sm text-red-700 flex-1">سيتم حذف جميع الشهادات والإنجازات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 text-xs mt-1">●</span>
                    <span className="text-sm text-red-700 flex-1">لن تتمكن من استرجاع حسبك مرة أخرى</span>
                  </li>
                </ul>
              </div>

              {/* Confirmation Input */}
              <div className="mb-6">
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  className="w-full bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl px-4 py-3 text-right text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                  placeholder="حذف حسابي"
                  dir="rtl"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 py-3 bg-white/70 backdrop-blur-xl border border-gray-200/50 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleDelete}
                  disabled={confirmText !== 'حذف حسابي'}
                  className={`flex-1 py-3 font-bold rounded-xl transition-all ${
                    confirmText === 'حذف حسابي'
                      ? 'bg-gradient-to-br from-red-500 to-orange-500 text-white hover:shadow-lg'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  حذف نهائي
                </button>
              </div>

              {/* Warning Text */}
              <p className="text-xs text-center text-gray-500 mt-4">
                بعد الحذف، سيتم إرسال تأكيد إلى بريدك الإلكتروني
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}