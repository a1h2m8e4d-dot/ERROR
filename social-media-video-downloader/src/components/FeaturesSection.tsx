import { Zap, Shield, Smartphone, Globe, Sparkles, Clock } from 'lucide-react'

interface Feature {
  icon: any
  title: string
  description: string
  gradient: string
}

const FeaturesSection = () => {
  const features: Feature[] = [
    {
      icon: Zap,
      title: 'سرعة فائقة',
      description: 'تنزيل سريع جداً بدون أي انتظار',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'آمن تماماً',
      description: 'لا نخزن أي بيانات شخصية',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Smartphone,
      title: 'يعمل على كل الأجهزة',
      description: 'موبايل، تابلت، كمبيوتر',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Globe,
      title: 'جميع المنصات',
      description: 'يدعم أكثر من 50 منصة',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Sparkles,
      title: 'جودة عالية',
      description: 'تنزيل حتى 4K و 8K',
      gradient: 'from-red-500 to-rose-500'
    },
    {
      icon: Clock,
      title: 'متاح دائماً',
      description: 'خدمة 24/7 بدون توقف',
      gradient: 'from-indigo-500 to-violet-500'
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-black mb-4 text-white">
            مميزات <span className="text-purple-400">AHMED ERROR</span>
          </h3>
          <p className="text-gray-400 text-lg">
            كل ما تحتاجه في مكان واحد
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
                <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection