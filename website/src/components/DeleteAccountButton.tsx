import { ChevronRight } from 'lucide-react';

interface DeleteAccountButtonProps {
  onDeleteAccount?: () => void;
}

export function DeleteAccountButton({ onDeleteAccount }: DeleteAccountButtonProps) {
  return (
    <button 
      onClick={onDeleteAccount}
      className="w-full flex items-center justify-between p-4 hover:bg-red-100/50 transition-all group"
    >
      <ChevronRight className="w-5 h-5 text-red-400 rotate-180" />
      <div className="flex-1 text-right">
        <p className="text-sm font-semibold text-red-600">حذف الحساب</p>
        <p className="text-xs text-red-500 mt-0.5">هذا الإجراء لا يمكن التراجع عنه</p>
      </div>
    </button>
  );
}
