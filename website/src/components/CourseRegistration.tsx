import { ArrowRight, Clock, Star, Users, CheckCircle2, Phone, Mail, User, CreditCard, Calendar } from 'lucide-react';
import { useState } from 'react';

interface Course {
  id: number;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  price: string;
  image: string;
}

interface CourseRegistrationProps {
  course: Course;
  onBack: () => void;
}

export function CourseRegistration({ course, onBack }: CourseRegistrationProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    paymentMethod: 'card',
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pb-32">
        <div className="bg-white/70 backdrop-blur-xl border-b border-gray-100/50 px-6 pt-16 pb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span className="font-semibold">رجوع</span>
          </button>
        </div>

        <div className="px-6 py-12 flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">تم التسجيل بنجاح!</h2>
          <p className="text-gray-600 text-center mb-8 max-w-sm">
            تم تسجيلك في دورة "{course.title}" بنجاح. ستصلك رسالة تأكيد على بريدك الإلكتروني قريباً.
          </p>

          <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 w-full mb-6">
            <h3 className="font-bold text-gray-900 mb-4">تفاصيل التسجيل</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">الاسم الكامل</p>
                  <p className="font-semibold text-gray-900">{formData.fullName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">البريد الإلكتروني</p>
                  <p className="font-semibold text-gray-900">{formData.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">طريقة الدفع</p>
                  <p className="font-semibold text-gray-900">
                    {formData.paymentMethod === 'card' ? 'بطاقة ائتمان' : 'تحويل بنكي'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl font-bold hover:shadow-lg transition-all"
          >
            العودة للدورات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-xl border-b border-gray-100/50 px-6 pt-16 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          <span className="font-semibold">رجوع</span>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">التسجيل في الدورة</h1>
      </div>

      {/* Course Summary */}
      <div className="px-6 mt-6">
        <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl overflow-hidden">
          <div className="relative h-40">
            <img 
              src={course.image} 
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-bold text-lg mb-1">{course.title}</h3>
              <p className="text-white/90 text-sm">{course.instructor}</p>
            </div>
          </div>
          
          <div className="p-4 flex items-center justify-between border-t border-gray-100">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{course.rating}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-600">
                <Users className="w-4 h-4" />
                <span>{course.students}</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-blue-600">{course.price}</div>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="px-6 mt-6 space-y-6">
        {/* Personal Information */}
        <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            المعلومات الشخصية
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                الاسم الكامل <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="أدخل اسمك الكامل"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                رقم الهاتف <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="05xxxxxxxx"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            طريقة الدفع
          </h3>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 bg-white border-2 border-blue-600 rounded-xl cursor-pointer transition-all">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={formData.paymentMethod === 'card'}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-900">بطاقة ائتمان</p>
                <p className="text-sm text-gray-500">Visa, Mastercard, Mada</p>
              </div>
              <CreditCard className="w-5 h-5 text-blue-600" />
            </label>

            <label className="flex items-center gap-3 p-4 bg-white border-2 border-gray-200 rounded-xl cursor-pointer hover:border-gray-300 transition-all">
              <input
                type="radio"
                name="paymentMethod"
                value="bank"
                checked={formData.paymentMethod === 'bank'}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600"
              />
              <div className="flex-1">
                <p className="font-semibold text-gray-900">تحويل بنكي</p>
                <p className="text-sm text-gray-500">تحويل مباشر للحساب البنكي</p>
              </div>
              <Calendar className="w-5 h-5 text-gray-400" />
            </label>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              required
              className="mt-1 w-5 h-5 text-blue-600 rounded"
            />
            <div className="flex-1">
              <p className="text-sm text-gray-700">
                أوافق على{' '}
                <a href="#" className="text-blue-600 font-semibold hover:underline">
                  شروط الخدمة
                </a>
                {' '}و{' '}
                <a href="#" className="text-blue-600 font-semibold hover:underline">
                  سياسة الخصوصية
                </a>
                {' '}الخاصة بـ SARL SALAH GCO
              </p>
            </div>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!formData.agreeToTerms || isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl font-bold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              جاري التسجيل...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              تأكيد التسجيل
            </>
          )}
        </button>
      </form>
    </div>
  );
}