import { Trophy, Star, Award, Target, Zap, Lock } from 'lucide-react';

interface AchievementsProps {
  userData: {
    name: string;
    totalPoints: number;
    completedCourses: number;
    streak: number;
  };
}

export function Achievements({ userData }: AchievementsProps) {
  const achievements = [
    {
      id: 1,
      title: 'الخطوات الأولى',
      description: 'أكمل دورتك الأولى',
      icon: Star,
      color: 'from-blue-500 to-blue-600',
      unlocked: true,
      points: 100,
      date: 'حققته في 15 يناير 2026'
    },
    {
      id: 2,
      title: 'متعلم سريع',
      description: 'أكمل 5 دورات في شهر واحد',
      icon: Zap,
      color: 'from-yellow-500 to-orange-600',
      unlocked: true,
      points: 250,
      date: 'حققته في 3 فبراير 2026'
    },
    {
      id: 3,
      title: 'طالب مجتهد',
      description: 'حافظ على 7 أيام تعلم متواصلة',
      icon: Award,
      color: 'from-green-500 to-emerald-600',
      unlocked: true,
      points: 200,
      date: 'حققته في 8 مارس 2026'
    },
    {
      id: 4,
      title: 'مستوى خبير',
      description: 'أكمل 10 دورات',
      icon: Trophy,
      color: 'from-purple-500 to-purple-600',
      unlocked: true,
      points: 500,
      date: 'حققته في 10 مارس 2026'
    },
    {
      id: 5,
      title: 'عقل متميز',
      description: 'احصل على 5000 نقطة إجمالية',
      icon: Lock,
      color: 'from-pink-500 to-rose-600',
      unlocked: false,
      points: 1000,
      date: 'لم يتم تحقيقه بعد'
    },
    {
      id: 6,
      title: 'عداء السرعة',
      description: 'أكمل دورة في أقل من 24 ساعة',
      icon: Lock,
      color: 'from-cyan-500 to-blue-600',
      unlocked: false,
      points: 300,
      date: 'لم يتم تحقيقه بعد'
    }
  ];

  const stats = [
    {
      label: 'إجمالي النقاط',
      value: userData.totalPoints,
      icon: Award,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      label: 'الإنجازات',
      value: `${achievements.filter(a => a.unlocked).length}/${achievements.length}`,
      icon: Trophy,
      color: 'bg-green-100 text-green-600'
    },
    {
      label: 'الأيام المتتالية',
      value: `${userData.streak} يوم`,
      icon: Zap,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 opacity-10"></div>
        
        <div className="relative px-6 pt-16 pb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-gray-900">الإنجازات</h1>
          </div>
          <p className="text-gray-600 text-sm">تتبع إنجازاتك في التعلم</p>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 mt-6">
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-gray-100/50 shadow-sm"
              >
                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Overview */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-6 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>
          
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg font-bold">التقدم الإجمالي</h3>
                <p className="text-white/80 text-sm">استمر في العمل الرائع!</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-white/90 text-sm mb-2">
                  <span>الإنجازات</span>
                  <span className="font-semibold">{Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                  <div 
                    className="h-full bg-white rounded-full shadow-lg transition-all" 
                    style={{ width: `${(achievements.filter(a => a.unlocked).length / achievements.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-white/90 text-sm mb-2">
                  <span>النقاط للوصول للإتقان</span>
                  <span className="font-semibold">{Math.round((userData.totalPoints / 5000) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-full shadow-lg transition-all" 
                    style={{ width: `${(userData.totalPoints / 5000) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements List */}
      <div className="px-6 mt-8">
        <h2 className="text-lg font-bold text-gray-900 mb-4">جميع الإنجازات</h2>

        <div className="space-y-4">
          {achievements.map((achievement) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.id}
                className={`group bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-gray-100/50 shadow-sm transition-all ${
                  achievement.unlocked 
                    ? 'hover:shadow-md cursor-pointer' 
                    : 'opacity-60'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                    {achievement.unlocked && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                        <Star className="w-3 h-3 text-white" fill="currentColor" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-base font-bold text-gray-900">{achievement.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        achievement.unlocked 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        +{achievement.points} نقطة
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                    <p className={`text-xs font-medium ${
                      achievement.unlocked 
                        ? 'text-green-600' 
                        : 'text-gray-400'
                    }`}>
                      {achievement.date}
                    </p>
                  </div>
                </div>

                {/* Progress indicator for locked achievements */}
                {!achievement.unlocked && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-gray-300 to-gray-400 rounded-full" style={{ width: '30%' }}></div>
                      </div>
                      <span className="font-semibold whitespace-nowrap">30% مكتمل</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}