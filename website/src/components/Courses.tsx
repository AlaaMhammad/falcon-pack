import { Search, Filter, Clock, Star, TrendingUp, Users, ChevronRight, BookOpen } from 'lucide-react';
import { useState } from 'react';

interface CoursesProps {
  onCourseSelect?: (course: any) => void;
}

export function Courses({ onCourseSelect }: CoursesProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'جميع الدورات', count: 48 },
    { id: 'design', label: 'التصميم', count: 12 },
    { id: 'development', label: 'البرمجة', count: 18 },
    { id: 'business', label: 'الأعمال', count: 10 },
    { id: 'marketing', label: 'التسويق', count: 8 }
  ];

  const courses = [
    {
      id: 1,
      title: 'مفاهيم JavaScript المتقدمة',
      category: 'البرمجة',
      instructor: 'أحمد محمود',
      duration: '6 ساعات',
      students: 2453,
      rating: 4.8,
      price: '299 ر.س',
      image: 'https://images.unsplash.com/photo-1669023414162-5bb06bbff0ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwc2tpbGxzJTIwY29kaW5nJTIwc2NyZWVufGVufDF8fHx8MTc3MzIyNTc5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      progress: 0,
      isNew: true
    },
    {
      id: 2,
      title: 'أساسيات تصميم UI/UX',
      category: 'التصميم',
      instructor: 'فاطمة حسن',
      duration: '4.5 ساعة',
      students: 3821,
      rating: 4.9,
      price: '249 ر.س',
      image: 'https://images.unsplash.com/photo-1769069918451-0e8ee342a3cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjB3b3JraW5nJTIwZGlnaXRhbCUyMHRhYmxldCUyMG1vZGVybiUyMG9mZmljZXxlbnwxfHx8fDE3NzMyMjU3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      progress: 0,
      isPopular: true
    },
    {
      id: 3,
      title: 'تحليل البيانات باستخدام Python',
      category: 'البرمجة',
      instructor: 'محمد علي',
      duration: '8 ساعات',
      students: 1967,
      rating: 4.7,
      price: '349 ر.س',
      image: 'https://images.unsplash.com/photo-1652212976547-16d7e2841b8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjB0ZWNobm9sb2d5JTIwYmx1ZXxlbnwxfHx8fDE3NzMyMjU3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      progress: 0,
      isTrending: true
    },
    {
      id: 4,
      title: 'استراتيجية التسويق الرقمي',
      category: 'التسويق',
      instructor: 'سارة عبدالله',
      duration: '5 ساعات',
      students: 2134,
      rating: 4.6,
      price: '199 ر.س',
      image: 'https://images.unsplash.com/photo-1759646827278-27c5733e0cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbiUyMGxlYXJuaW5nJTIwb25saW5lJTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzczMjI1Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      progress: 0,
      isNew: true
    }
  ];

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-xl border-b border-gray-100/50 px-6 pt-16 pb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-gray-900">استكشف الدورات</h1>
        </div>
        <p className="text-gray-600 text-sm">اكتشف مهارات جديدة وطور مسيرتك المهنية</p>
      </div>

      {/* Search Bar */}
      <div className="px-6 mt-6">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن دورات..."
              className="w-full pr-12 pl-4 py-4 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
            />
          </div>
          <button className="w-14 h-14 bg-white/70 backdrop-blur-xl border border-gray-200/50 rounded-2xl flex items-center justify-center hover:bg-blue-50 transition-all">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-white/70 backdrop-blur-xl text-gray-600 border border-gray-200/50 hover:bg-gray-50'
              }`}
            >
              {category.label}
              <span className={`mr-2 text-xs ${
                selectedCategory === category.id ? 'text-blue-100' : 'text-gray-400'
              }`}>
                ({category.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Course */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">الدورة المميزة</h2>
        <div className="bg-gradient-to-br from-blue-600 to-green-500 rounded-3xl overflow-hidden shadow-xl">
          <div className="relative h-48">
            <img 
              src="https://images.unsplash.com/photo-1770200395451-58bbe896a57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5JTIwZGV2aWNlc3xlbnwxfHx8fDE3NzMyMjU3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Featured"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1.5 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">
                ⭐ مميزة
              </span>
            </div>
          </div>
          <div className="p-6 text-white">
            <h3 className="text-xl font-bold mb-2">دورة التطوير الكامل للمواقع</h3>
            <p className="text-white/90 text-sm mb-4">احترف تطوير المواقع من الواجهة إلى الخلفية</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  12 أسبوع
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  5.2k طالب
                </span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onCourseSelect && onCourseSelect({
                    id: 0,
                    title: 'دورة التطوير الكامل للمواقع',
                    category: 'البرمجة',
                    instructor: 'د. محمد السيد',
                    duration: '12 أسبوع',
                    students: 5200,
                    rating: 4.9,
                    price: '799 ر.س',
                    image: 'https://images.unsplash.com/photo-1770200395451-58bbe896a57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5JTIwZGV2aWNlc3xlbnwxfHx8fDE3NzMyMjU3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
                    progress: 0,
                    isFeatured: true
                  });
                }}
                className="px-6 py-2.5 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all"
              >
                سجل الآن
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* All Courses */}
      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">جميع الدورات</h2>
          <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">عرض الل</button>
        </div>

        <div className="space-y-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group bg-white/70 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-100/50 shadow-sm hover:shadow-md transition-all cursor-pointer"
              onClick={() => onCourseSelect && onCourseSelect(course)}
            >
              <div className="flex gap-4 p-4">
                {/* Course Image */}
                <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {course.isNew && (
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-0.5 bg-green-500 text-white text-xs font-bold rounded-full">جديد</span>
                    </div>
                  )}
                  {course.isPopular && (
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-0.5 bg-orange-500 text-white text-xs font-bold rounded-full">🔥 الأكثر طلباً</span>
                    </div>
                  )}
                  {course.isTrending && (
                    <div className="absolute top-2 right-2">
                      <span className="px-2 py-0.5 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        رائج
                      </span>
                    </div>
                  )}
                </div>

                {/* Course Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-bold text-gray-900 line-clamp-1">{course.title}</h3>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{course.instructor}</p>
                  
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {course.students.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                      <span className="text-sm font-bold text-gray-900">{course.rating}</span>
                    </div>
                    <span className="text-base font-bold text-blue-600">{course.price}</span>
                  </div>
                </div>

                {/* Arrow */}
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:-translate-x-1 transition-all flex-shrink-0 self-center rotate-180" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}