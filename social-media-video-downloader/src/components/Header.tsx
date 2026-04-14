import { Download, Wifi } from 'lucide-react'

const Header = () => {
  return (
    <header className="py-6 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Download className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
            AHMED ERROR
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2 text-gray-400 text-sm">
          <Wifi className="w-4 h-4 text-green-400" />
          <span>متصل</span>
        </div>
      </div>
    </header>
  )
}

export default Header