import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const duration = 2800
    const start = Date.now()
    const tick = setInterval(() => {
      const elapsed = Date.now() - start
      setProgress(Math.min(100, (elapsed / duration) * 100))
      if (elapsed >= duration) {
        clearInterval(tick)
        setVisible(false)
        setTimeout(onComplete, 500)
      }
    }, 30)
    return () => clearInterval(tick)
  }, [onComplete])

  const skip = () => {
    setVisible(false)
    sessionStorage.setItem('bharat-seva-intro', '1')
    setTimeout(onComplete, 400)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-indigo-950 to-slate-900"
        >
          {/* Animated background particles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white/20"
              style={{
                left: `${10 + (i * 7) % 80}%`,
                top: `${15 + (i * 11) % 70}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 2 + (i % 3),
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10"
          >
            <AnimatedLogo size={140} showText />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="relative z-10 mt-8 text-sm text-white/60"
          >
            Loading official government portals…
          </motion.p>

          {/* Progress bar */}
          <motion.div className="relative z-10 mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-saffron via-white to-india-green"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={skip}
            className="relative z-10 mt-8 rounded-full border border-white/30 px-6 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            Skip intro →
          </motion.button>

          {/* Tricolor sweep */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-saffron/10 via-transparent to-india-green/10"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
