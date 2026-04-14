const PlatformsSection = () => {
  const platforms = [
    { name: 'YouTube', icon: '▶️', color: 'bg-red-500' },
    { name: 'Facebook', icon: '📘', color: 'bg-blue-600' },
    { name: 'Instagram', icon: '📷', color: 'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400' },
    { name: 'Twitter/X', icon: '🐦', color: 'bg-gray-800' },
    { name: 'TikTok', icon: '🎵', color: 'bg-black' },
    { name: 'Snapchat', icon: '👻', color: 'bg-yellow-400' },
    { name: 'Vimeo', icon: '🎬', color: 'bg-blue-400' },
    { name: 'Dailymotion', icon: '▶️', color: 'bg-gray-700' },
    { name: 'SoundCloud', icon: '🎧', color: 'bg-orange-500' },
    { name: 'Reddit', icon: '💬', color: 'bg-orange-600' },
    { name: 'LinkedIn', icon: '💼', color: 'bg-blue-700' },
    { name: 'Pinterest', icon: '📌', color: 'bg-red-600' }
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-black mb-4 text-white">
            المنصات <span className="text-pink-400">المدعومة</span>
          </h3>
          <p className="text-gray-400 text-lg">
            والمزيد في التحديثات القادمة
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {platforms.map((platform, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 flex flex-col items-center justify-center gap-2 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl ${platform.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {platform.icon}
              </div>
              <span className="text-white text-sm font-medium text-center">{platform.name}</span>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl px-6 py-4 border border-purple-500/20">
            <span className="text-3xl">🚀</span>
            <div className="text-right">
              <div className="text-white font-bold">AHMED ERROR</div>
              <div className="text-gray-400 text-sm">أداة تنزيل الفيديوهات الأقوى</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PlatformsSection