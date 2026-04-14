import { useState } from 'react'
import { Download, Link2, CheckCircle, Music, Video, Loader2, AlertCircle } from 'lucide-react'

interface DownloadOption {
  id: string
  label: string
  icon: any
  description: string
}

const DownloadSection = () => {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [downloadType, setDownloadType] = useState<'video' | 'audio' | 'convert'>('video')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const downloadOptions: DownloadOption[] = [
    {
      id: 'video',
      label: 'تنزيل فيديو',
      icon: Video,
      description: 'تنزيل الفيديو بأعلى جودة متاحة'
    },
    {
      id: 'audio',
      label: 'تنزيل صوت فقط',
      icon: Music,
      description: 'استخراج الصوت من الفيديو'
    },
    {
      id: 'convert',
      label: 'تحويل إلى MP3',
      icon: Music,
      description: 'تحويل الفيديو إلى صوت MP3'
    }
  ]

  const detectPlatform = (inputUrl: string) => {
    const url = inputUrl.toLowerCase()
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube'
    if (url.includes('facebook.com') || url.includes('fb.watch')) return 'Facebook'
    if (url.includes('instagram.com')) return 'Instagram'
    if (url.includes('twitter.com') || url.includes('x.com')) return 'Twitter/X'
    if (url.includes('tiktok.com')) return 'TikTok'
    if (url.includes('snapchat.com')) return 'Snapchat'
    if (url.includes('vimeo.com')) return 'Vimeo'
    if (url.includes('dailymotion.com')) return 'Dailymotion'
    if (url.includes('soundcloud.com')) return 'SoundCloud'
    return null
  }

  const handleDownload = async () => {
    setError('')
    setSuccess(false)
    
    if (!url.trim()) {
      setError('الرجاء إدخال رابط الفيديو')
      return
    }

    const platform = detectPlatform(url)
    if (!platform) {
      setError('الرجاء إدخال رابط صحيح من إحدى منصات السوشيال ميديا')
      return
    }

    setLoading(true)
    
    // محاكاة عملية التنزيل
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 3000)
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Text */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            تنزيل الفيديوهات
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            حمل فيديوهاتك المفضلة من جميع منصات السوشيال ميديا مجاناً
          </p>
        </div>

        {/* Main Download Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl shadow-purple-500/10">
          {/* URL Input */}
          <div className="relative mb-6">
            <Link2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                setError('')
                setSuccess(false)
              }}
              placeholder="ألصق رابط الفيديو هنا..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-lg"
            />
          </div>

          {/* Detected Platform */}
          {url && detectPlatform(url) && (
            <div className="flex items-center gap-2 text-purple-400 mb-4 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>تم اكتشاف: {detectPlatform(url)}</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 text-red-400 mb-4 bg-red-500/10 rounded-xl p-3">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Download Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {downloadOptions.map((option) => {
              const Icon = option.icon
              const isSelected = downloadType === option.id
              return (
                <button
                  key={option.id}
                  onClick={() => setDownloadType(option.id as any)}
                  className={`relative p-4 rounded-2xl border-2 transition-all duration-300 group ${
                    isSelected
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-white/10 bg-white/5 hover:border-purple-500/30 hover:bg-purple-500/5'
                  }`}
                >
                  <div className={`flex flex-col items-center gap-2 ${isSelected ? 'text-purple-400' : 'text-gray-400 group-hover:text-gray-300'}`}>
                    <Icon className={`w-8 h-8 transition-transform ${isSelected ? 'scale-110' : 'group-hover:scale-105'}`} />
                    <span className="font-bold">{option.label}</span>
                    <span className="text-xs opacity-70">{option.description}</span>
                  </div>
                  {isSelected && (
                    <div className="absolute top-2 left-2 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-500 hover:via-pink-500 hover:to-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98]"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>جاري المعالجة...</span>
              </>
            ) : success ? (
              <>
                <CheckCircle className="w-6 h-6" />
                <span>تم! جاري التنزيل...</span>
              </>
            ) : (
              <>
                <Download className="w-6 h-6" />
                <span>بدء التنزيل</span>
              </>
            )}
          </button>

          {/* Success Message */}
          {success && (
            <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-2xl text-center">
              <div className="flex items-center justify-center gap-2 text-green-400">
                <CheckCircle className="w-5 h-5" />
                <span className="font-bold">تم تحضير الملف بنجاح!</span>
              </div>
              <p className="text-gray-400 text-sm mt-1">
                {downloadType === 'video' ? 'الفيديو جاهز للتنزيل' : 
                 downloadType === 'audio' ? 'الملف الصوتي جاهز للتنزيل' : 
                 'تم تحويل الفيديو إلى MP3 بنجاح'}
              </p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-2xl md:text-3xl font-black text-purple-400">+50</div>
            <div className="text-gray-400 text-sm">منصة مدعومة</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-2xl md:text-3xl font-black text-pink-400">4K</div>
            <div className="text-gray-400 text-sm">أعلى جودة</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="text-2xl md:text-3xl font-black text-red-400">100%</div>
            <div className="text-gray-400 text-sm">مجاني</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DownloadSection