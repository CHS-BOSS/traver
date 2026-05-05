import { useState, useEffect } from 'react'

function Splash() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-primary flex flex-col items-center justify-center z-50">
      <div className="w-48 h-48 rounded-full bg-white/10 flex items-center justify-center animate-pulse mb-6">
        <i className="fa fa-map-o text-6xl text-white"></i>
      </div>
      <h1 className="text-white text-3xl font-bold">游点红</h1>
      <p className="text-white text-lg mt-2 opacity-80">传承红色基因，追寻革命足迹</p>
      <div className="mt-8 w-64 h-2 bg-white/30 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  )
}

export default Splash
