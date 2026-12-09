import { Sparkles, TrendingUp, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ServiceRequestData } from './ServiceRequestForm';
import healthyBowl from 'figma:asset/75f661a5d3681d91a6cb3ac3f32bfe4dc9484210.png';
import snackPlate from 'figma:asset/46d35f53476bc34fc475bb6f1d28de23bf2e8fbc.png';
import mealBoxes from 'figma:asset/3736de74ce1a3132c3e57e287ca47d1f5356f34a.png';
import healthyPlate from 'figma:asset/4f5237d7c8c09691f7b8e88d869ee6e23f1e67e8.png';
import mealContainers from 'figma:asset/8125a0bf5514ae35e7617336a7e14efef4dcb995.png';
import avocadoBowl from 'figma:asset/2c3b7450b684e53258c3481540512730009003f4.png';
import proteinPlate from 'figma:asset/cc0d80f2cd15b7e73737e364457a0086dbe23163.png';
import mixedMeals from 'figma:asset/fb2e8dd926f25d0598b04e3eb8dd695522516e3a.png';

interface HomeScreenProps {
  userName: string;
  onDesignCard: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  cardsData: ServiceRequestData[];
}

const programs = [
  {
    title: 'برنامج تخسيس',
    subtitle: 'حرق الدهون وفقدان الوزن',
    emoji: '🔥',
    color: 'from-[#E23D28] to-[#F59121]',
    image: healthyBowl
  },
  {
    title: 'برنامج تضخيم',
    subtitle: 'بناء العضلات والقوة',
    emoji: '💪',
    color: 'from-[#A8D158] to-[#5F8C31]',
    image: snackPlate
  },
  {
    title: 'برنامج متوازن',
    subtitle: 'حياة صحية متكاملة',
    emoji: '⚖️',
    color: 'from-[#F59121] to-[#A8D158]',
    image: healthyPlate
  },
  {
    title: 'برنامج كيتو',
    subtitle: 'نظام منخفض الكربوهيدرات',
    emoji: '🥑',
    color: 'from-[#5F8C31] to-[#558B2F]',
    image: mealBoxes
  }
];

const features = [
  {
    title: 'توصيل يومي',
    description: 'وجبات طازجة تصلك كل يوم',
    image: mealContainers
  },
  {
    title: 'جودة مضمونة',
    description: 'مكونات طبيعية 100%',
    image: avocadoBowl
  },
  {
    title: 'خطط مخصصة',
    description: 'برامج تناسب أهدافك',
    image: proteinPlate
  }
];

const howItWorks = [
  {
    step: '1',
    title: 'اختر برنامجك',
    description: 'اختر البرنامج الغذائي المناسب لهدفك',
    image: mixedMeals
  },
  {
    step: '2',
    title: 'حدد التفاصيل',
    description: 'اختر عدد الأشخاص والمدة والموعد',
    image: avocadoBowl
  },
  {
    step: '3',
    title: 'استلم وجباتك',
    description: 'نوصل لك وجبات طازجة يومياً',
    image: mealContainers
  }
];

export function HomeScreen({ userName, onDesignCard, onViewHistory, cardsData }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-[#FAFAF5] pb-28" dir="rtl">
      {/* Hero Section with Image */}
      <div className="relative h-[400px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={healthyBowl} 
            alt="Healthy Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#FAFAF5]"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center p-6 pt-12">
          {/* Greeting */}
          <div>
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-xl rounded-full border border-white/30 mb-4">
              <p className="text-white/90 text-sm font-medium">مرحباً بك، {userName} 👋</p>
            </div>
            <h1 className="text-4xl font-black text-white mb-2">
              وجبة صحية<br/>
              <span className="text-[#A8D158]">صحة أفضل</span>
            </h1>
            <p className="text-white/80 text-base">ابدأ رحلتك نحو حياة صحية اليوم</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-6 relative z-20">
        {/* Quick Order CTA */}
        <button
          onClick={onDesignCard}
          className="w-full relative overflow-hidden rounded-3xl shadow-2xl mb-6 group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#A8D158] via-[#5F8C31] to-[#A8D158] bg-[length:200%_auto] animate-gradient"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <div className="relative flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div className="text-right">
                <h3 className="text-white font-black text-xl mb-1">اطلب برنامجك الآن</h3>
                <p className="text-white/80 text-sm">وجبات صحية طازجة يومياً</p>
              </div>
            </div>
            <ArrowLeft className="w-6 h-6 text-white group-hover:-translate-x-2 transition-transform" />
          </div>
        </button>

        {/* Features Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black text-[#2D2D2D]">لماذا نحن؟</h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="relative overflow-hidden rounded-2xl shadow-lg aspect-square group">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                </div>
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-3">
                  <h3 className="text-white font-black text-sm mb-1">{feature.title}</h3>
                  <p className="text-white/90 text-xs leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black text-[#2D2D2D]">كيف يعمل؟</h2>
          </div>

          <div className="space-y-3">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative overflow-hidden rounded-2xl shadow-lg h-24 group">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex items-center gap-4 p-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center border-2 border-white/30 shadow-lg">
                    <span className="text-white font-black text-xl">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-black text-base mb-1">{item.title}</h3>
                    <p className="text-white/90 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Programs Section with Images */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black text-[#2D2D2D]">البرامج المتاحة</h2>
            <div className="px-3 py-1 bg-[#A8D158]/10 rounded-full">
              <span className="text-[#5F8C31] text-sm font-bold">4 برامج</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {programs.map((program, index) => (
              <button
                key={index}
                onClick={onDesignCard}
                className="relative overflow-hidden rounded-2xl shadow-lg group aspect-square"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-85`}></div>
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center border-2 border-white/30 text-2xl group-hover:rotate-12 transition-transform">
                    {program.emoji}
                  </div>
                  <div className="text-right">
                    <h3 className="text-white font-black text-base mb-1">{program.title}</h3>
                    <p className="text-white/90 text-xs">{program.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Meal Boxes Image Section */}
        <div className="mb-6 relative overflow-hidden rounded-3xl shadow-lg">
          <img 
            src={mealBoxes} 
            alt="Meal Boxes"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="text-white font-black text-xl mb-2">وجبات متنوعة وشهية</h3>
            <p className="text-white/90 text-sm">نحضر لك وجبات متوازنة بمكونات طبيعية 100%</p>
          </div>
        </div>

        {/* Tips Card with Image */}
        <div className="relative overflow-hidden rounded-3xl shadow-lg">
          <div className="absolute inset-0">
            <img 
              src={healthyPlate} 
              alt="Healthy Plate"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>
          </div>
          <div className="relative p-6">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border-2 border-white/30">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-black text-xl mb-2">نصيحة اليوم</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  تناول 5-6 وجبات صغيرة يومياً أفضل من 3 وجبات كبيرة للحفاظ على معدل حرق ثابت
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}