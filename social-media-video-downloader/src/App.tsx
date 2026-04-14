import { useState, useRef } from 'react'
import {
  Download,
  Video,
  Music,
  FileVideo,
  Link as LinkIcon,
  Zap,
  Shield,
  Smartphone,
  Globe,
  Star,
  Upload,
  Check,
  X,
  ChevronDown,
} from 'lucide-react'

type Tab = 'download' | 'convert'
type DownloadType = 'video' | 'audio'
type AudioFormat = 'MP3' | 'WAV' | 'AAC'
type AudioQuality = '320kbps' | '256kbps' | '128kbps'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('download')

  // Download tab state
  const [videoUrl, setVideoUrl] = useState('')
  const [downloadType, setDownloadType] = useState<DownloadType>('video')
  const [downloading, setDownloading] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [downloadDone, setDownloadDone] = useState(false)

  // Convert tab state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [audioFormat, setAudioFormat] = useState<AudioFormat>('MP3')
  const [audioQuality, setAudioQuality] = useState<AudioQuality>('320kbps')
  const [converting, setConverting] = useState(false)
  const [convertProgress, setConvertProgress] = useState(0)
  const [convertDone, setConvertDone] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  // Toast
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const detectPlatform = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube'
    if (url.includes('facebook.com') || url.includes('fb.watch')) return 'Facebook'
    if (url.includes('instagram.com')) return 'Instagram'
    if (url.includes('tiktok.com')) return 'TikTok'
    if (url.includes('twitter.com') || url.includes('x.com')) return 'Twitter / X'
    if (url.includes('vimeo.com')) return 'Vimeo'
    if (url.includes('soundcloud.com')) return 'SoundCloud'
    if (url.includes('reddit.com')) return 'Reddit'
    if (url.includes('snapchat.com')) return 'Snapchat'
    return null
  }

  const detectedPlatform = detectPlatform(videoUrl)

  const showToast = (msg: string, type: 'success' | 'error') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const simulateProgress = (
    setter: (v: number) => void,
    doneSetter: (v: boolean) => void,
    activeSetter: (v: boolean) => void,
    onDone: () => void,
    speed = 8
  ) => {
    setter(0)
    doneSetter(false)
    activeSetter(true)
    let current = 0
    const interval = setInterval(() => {
      current += speed
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setter(100)
        activeSetter(false)
        doneSetter(true)
        onDone()
      } else {
        setter(current)
      }
    }, 200)
  }

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoUrl.trim()) {
      showToast('الرجاء إدخال رابط الفيديو أولاً', 'error')
      return
    }
    setDownloadDone(false)
    simulateProgress(
      setDownloadProgress,
      setDownloadDone,
      setDownloading,
      () => showToast(downloadType === 'video' ? '✅ تم تنزيل الفيديو بنجاح!' : '✅ تم تنزيل الصوت بنجاح!', 'success'),
      10
    )
  }

  const handleFileChange = (file: File | null) => {
    if (!file) return
    if (!file.type.startsWith('video/')) {
      showToast('الرجاء رفع ملف فيديو صالح فقط', 'error')
      return
    }
    setUploadedFile(file)
    setConvertDone(false)
    setConvertProgress(0)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    handleFileChange(file)
  }

  const handleConvert = () => {
    if (!uploadedFile) {
      showToast('الرجاء رفع ملف فيديو أولاً', 'error')
      return
    }
    setConvertDone(false)
    simulateProgress(
      setConvertProgress,
      setConvertDone,
      setConverting,
      () => showToast(`✅ تم تحويل الفيديو إلى ${audioFormat} بنجاح!`, 'success'),
      5
    )
  }

  const platforms = [
    { name: 'YouTube', color: 'from-red-500 to-red-700', icon: '▶' },
    { name: 'Facebook', color: 'from-blue-500 to-blue-700', icon: 'f' },
    { name: 'Instagram', color: 'from-pink-500 to-purple-600', icon: '◈' },
    { name: 'TikTok', color: 'from-slate-700 to-black', icon: '♪' },
    { name: 'Twitter / X', color: 'from-slate-600 to-slate-900', icon: '✕' },
    { name: 'Snapchat', color: 'from-yellow-400 to-yellow-500', icon: '👻' },
    { name: 'Vimeo', color: 'from-cyan-500 to-blue-600', icon: '⬡' },
    { name: 'SoundCloud', color: 'from-orange-400 to-orange-600', icon: '☁' },
    { name: 'Reddit', color: 'from-orange-500 to-red-500', icon: '●' },
    { name: 'LinkedIn', color: 'from-blue-600 to-blue-800', icon: 'in' },
    { name: 'Pinterest', color: 'from-red-500 to-red-700', icon: '𝐏' },
    { name: 'Dailymotion', color: 'from-blue-400 to-indigo-600', icon: '▷' },
  ]

  const features = [
    { icon: Zap, title: 'سرعة فائقة', desc: 'تنزيل خلال ثوانٍ بأعلى سرعة ممكنة', color: 'from-yellow-400 to-orange-500' },
    { icon: Shield, title: 'آمن 100%', desc: 'بدون فيروسات أو إعلانات مزعجة', color: 'from-green-400 to-emerald-600' },
    { icon: Star, title: 'جودة 4K / 8K', desc: 'تنزيل بأعلى جودة متاحة', color: 'from-purple-400 to-pink-500' },
    { icon: Music, title: 'صوت عالي الجودة', desc: 'تحويل بجودة تصل إلى 320kbps', color: 'from-cyan-400 to-blue-500' },
    { icon: Globe, title: '+50 منصة', desc: 'يدعم جميع منصات السوشيال ميديا', color: 'from-indigo-400 to-violet-600' },
    { icon: Smartphone, title: 'كل الأجهزة', desc: 'يعمل على موبايل، تابلت، وكمبيوتر', color: 'from-rose-400 to-pink-600' },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white" dir="rtl">

      {/* ===== TOAST ===== */}
      {toast && (
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-bold text-sm transition-all
          ${toast.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-red-500 to-rose-600'}`}>
          {toast.type === 'success' ? <Check size={20} /> : <X size={20} />}
          {toast.msg}
        </div>
      )}

      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/40">
              <Video size={22} className="text-white" />
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
              AHMED ERROR
            </span>
          </div>
          {/* Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#download-section" className="hover:text-white transition-colors">التنزيل</a>
            <a href="#convert-section" className="hover:text-white transition-colors">التحويل</a>
            <a href="#features" className="hover:text-white transition-colors">المميزات</a>
            <a href="#platforms" className="hover:text-white transition-colors">المنصات</a>
          </nav>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        {/* BG Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/70 mb-6">
            <Zap size={14} className="text-yellow-400" />
            أسرع أداة تنزيل فيديوهات على الإنترنت
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              AHMED ERROR
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-8 leading-relaxed">
            نزّل فيديوهاتك من أي منصة سوشيال ميديا أو حوّل فيديو إلى صوت بجودة عالية — مجاناً وبدون تسجيل
          </p>
          <a
            href="#download-section"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 px-8 py-4 rounded-2xl font-bold text-white shadow-xl shadow-violet-500/30 transition-all hover:scale-105"
          >
            <Download size={20} />
            ابدأ التنزيل الآن
          </a>
        </div>
      </section>

      {/* ===== MAIN TOOL (TABS) ===== */}
      <section id="download-section" className="max-w-3xl mx-auto px-6 pb-20">
        {/* Tab Switcher */}
        <div className="flex bg-white/5 border border-white/10 p-1.5 rounded-2xl mb-8">
          <button
            onClick={() => setActiveTab('download')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'download'
                ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <Download size={18} />
            تنزيل بالرابط
          </button>
          <button
            id="convert-section"
            onClick={() => setActiveTab('convert')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'convert'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <FileVideo size={18} />
            تحويل فيديو إلى صوت
          </button>
        </div>

        {/* ---- DOWNLOAD TAB ---- */}
        {activeTab === 'download' && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
            {/* URL Input */}
            <div>
              <label className="block text-sm font-semibold text-white/70 mb-2">رابط الفيديو</label>
              <div className="relative">
                <LinkIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={videoUrl}
                  onChange={(e) => { setVideoUrl(e.target.value); setDownloadDone(false); setDownloadProgress(0) }}
                  className="w-full bg-black/30 border border-white/10 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-white/25 text-sm outline-none transition-all"
                />
              </div>
              {/* Platform badge */}
              {detectedPlatform && (
                <div className="mt-3 inline-flex items-center gap-2 bg-green-500/15 border border-green-500/30 rounded-xl px-4 py-2 text-green-400 text-sm font-semibold">
                  <Check size={16} />
                  تم التعرف على: {detectedPlatform}
                </div>
              )}
            </div>

            {/* Download Type */}
            <div>
              <label className="block text-sm font-semibold text-white/70 mb-3">اختر نوع التنزيل</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setDownloadType('video')}
                  className={`flex flex-col items-center gap-3 py-5 rounded-2xl font-bold transition-all border ${
                    downloadType === 'video'
                      ? 'bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 border-violet-500/60 text-white scale-[1.02]'
                      : 'border-white/10 text-white/50 hover:text-white hover:border-white/20 bg-white/5'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${downloadType === 'video' ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500' : 'bg-white/10'}`}>
                    <Video size={24} />
                  </div>
                  <span>تنزيل فيديو</span>
                  <span className="text-xs font-normal opacity-70">MP4 · جودة أصلية</span>
                </button>
                <button
                  onClick={() => setDownloadType('audio')}
                  className={`flex flex-col items-center gap-3 py-5 rounded-2xl font-bold transition-all border ${
                    downloadType === 'audio'
                      ? 'bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 border-violet-500/60 text-white scale-[1.02]'
                      : 'border-white/10 text-white/50 hover:text-white hover:border-white/20 bg-white/5'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${downloadType === 'audio' ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500' : 'bg-white/10'}`}>
                    <Music size={24} />
                  </div>
                  <span>صوت فقط</span>
                  <span className="text-xs font-normal opacity-70">MP3 · 320kbps</span>
                </button>
              </div>
            </div>

            {/* Progress */}
            {(downloading || downloadDone) && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-white/60">
                  <span>{downloadDone ? 'اكتمل التنزيل!' : 'جاري التنزيل...'}</span>
                  <span className="font-bold text-white">{downloadProgress}%</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-200 rounded-full"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="w-full py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 disabled:opacity-60 disabled:cursor-not-allowed rounded-2xl font-black text-lg text-white shadow-xl shadow-violet-500/30 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {downloading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> جاري التنزيل...</>
              ) : downloadDone ? (
                <><Check size={22} /> تم التنزيل بنجاح!</>
              ) : (
                <><Download size={22} /> ابدأ التنزيل</>
              )}
            </button>
          </div>
        )}

        {/* ---- CONVERT TAB ---- */}
        {activeTab === 'convert' && (
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">

            {/* File Upload Zone */}
            <div>
              <label className="block text-sm font-semibold text-white/70 mb-3">ارفع ملف الفيديو</label>
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                  dragOver
                    ? 'border-cyan-400 bg-cyan-500/10'
                    : uploadedFile
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-white/20 bg-white/5 hover:border-cyan-400/60 hover:bg-cyan-500/5'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                />
                {uploadedFile ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                      <FileVideo size={32} className="text-green-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm truncate max-w-xs">{uploadedFile.name}</p>
                      <p className="text-white/50 text-xs mt-1">{(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); setUploadedFile(null); setConvertDone(false); setConvertProgress(0) }}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                    >
                      <X size={14} /> إزالة الملف
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                      <Upload size={32} className="text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-white">اسحب الفيديو هنا أو اضغط للاختيار</p>
                      <p className="text-white/40 text-sm mt-1">MP4, AVI, MOV, MKV, WEBM وغيرها</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Format + Quality — side by side */}
            <div className="grid grid-cols-2 gap-4">
              {/* Audio Format */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-3">صيغة الصوت</label>
                <div className="flex flex-col gap-2">
                  {(['MP3', 'WAV', 'AAC'] as AudioFormat[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setAudioFormat(f)}
                      className={`py-2.5 rounded-xl font-bold text-sm transition-all border ${
                        audioFormat === f
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-transparent text-white'
                          : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Audio Quality */}
              <div>
                <label className="block text-sm font-semibold text-white/70 mb-3">جودة الصوت</label>
                <div className="flex flex-col gap-2">
                  {(['320kbps', '256kbps', '128kbps'] as AudioQuality[]).map((q) => (
                    <button
                      key={q}
                      onClick={() => setAudioQuality(q)}
                      className={`py-2.5 rounded-xl font-bold text-sm transition-all border ${
                        audioQuality === q
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-transparent text-white'
                          : 'bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress */}
            {(converting || convertDone) && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-white/60">
                  <span>{convertDone ? 'اكتمل التحويل!' : 'جاري التحويل...'}</span>
                  <span className="font-bold text-white">{convertProgress}%</span>
                </div>
                <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-200 rounded-full"
                    style={{ width: `${convertProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Convert Button */}
            <button
              onClick={handleConvert}
              disabled={converting || !uploadedFile}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-black text-lg text-white shadow-xl shadow-cyan-500/30 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              {converting ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> جاري التحويل...</>
              ) : convertDone ? (
                <><Check size={22} /> تم التحويل! اضغط لتنزيل</>
              ) : (
                <><Music size={22} /> حوّل إلى {audioFormat}</>
              )}
            </button>
          </div>
        )}
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">كيف يعمل؟</h2>
            <p className="text-white/50">ثلاث خطوات بسيطة وسريعة</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01', icon: LinkIcon, title: 'انسخ الرابط', desc: 'انسخ رابط الفيديو من أي منصة سوشيال ميديا والصقه في حقل الرابط', color: 'from-violet-500 to-fuchsia-500' },
              { step: '02', icon: ChevronDown, title: 'اختر الصيغة', desc: 'اختر تنزيل فيديو كامل أو صوت فقط بالجودة التي تريدها', color: 'from-cyan-500 to-blue-500' },
              { step: '03', icon: Download, title: 'نزّل فوراً', desc: 'اضغط على زر التنزيل واستمتع بملفك في ثوانٍ معدودة', color: 'from-green-500 to-emerald-500' },
            ].map((item) => (
              <div key={item.step} className="relative bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:border-white/20 transition-all hover:-translate-y-1">
                <div className="absolute -top-4 right-6 text-5xl font-black text-white/5">{item.step}</div>
                <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                  <item.icon size={30} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              لماذا <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">AHMED ERROR</span>؟
            </h2>
            <p className="text-white/50">مميزات لن تجدها في أي مكان آخر</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div
                key={i}
                className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:-translate-y-1 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <f.icon size={24} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PLATFORMS ===== */}
      <section id="platforms" className="py-20 bg-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
              منصات <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">مدعومة</span>
            </h2>
            <p className="text-white/50">أكثر من 50 منصة سوشيال ميديا</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {platforms.map((p, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 hover:-translate-y-1 transition-all cursor-default"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center font-black text-white text-sm shadow-md`}>
                  {p.icon}
                </div>
                <span className="text-white/70 text-xs font-medium text-center leading-tight">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Video size={18} className="text-white" />
            </div>
            <span className="font-black text-xl bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              AHMED ERROR
            </span>
          </div>
          <p className="text-white/30 text-sm">© 2024 AHMED ERROR — جميع الحقوق محفوظة</p>
          <p className="text-white/20 text-xs mt-1">تنزيل الفيديوهات من جميع منصات السوشيال ميديا</p>
        </div>
      </footer>
    </div>
  )
}

export default App
