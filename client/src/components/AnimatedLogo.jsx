import { motion } from 'framer-motion'

/** Tricolor badge with wave shimmer — no rotating circles */
export default function AnimatedLogo({ size = 120, showText = false, className = '' }) {
  const w = size
  const h = Math.round(size * 0.72)

  return (
    <motion.div
      className={`flex flex-col items-center ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <motion.div
        className="relative overflow-hidden shadow-xl"
        style={{ width: w, height: h, borderRadius: 10 }}
        whileHover={{ scale: 1.06, y: -2 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {/* Saffron band */}
        <motion.div
          className="absolute left-0 right-0 top-0 bg-[#FF9933]"
          style={{ height: '33.33%' }}
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        {/* White band */}
        <motion.div
          className="absolute left-0 right-0 bg-white"
          style={{ top: '33.33%', height: '33.34%' }}
        >
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <span style={{ fontSize: h * 0.38 }}>🇮🇳</span>
          </motion.div>
          {/* Ashoka chakra dots — subtle pulse, not a circle ring */}
          <motion.div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            animate={{ opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span className="text-[#000080] text-xs font-bold tracking-[0.3em]">● ● ●</span>
          </motion.div>
        </motion.div>
        {/* Green band */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-[#138808]"
          style={{ height: '33.33%' }}
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />

        {/* Light sweep — video-like shine */}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          style={{ width: '40%' }}
          animate={{ x: ['-120%', '320%'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.8 }}
        />
      </motion.div>

      {showText && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-5 text-center"
        >
          <motion.h1
            className="text-2xl font-extrabold sm:text-3xl"
            style={{
              backgroundImage: 'linear-gradient(90deg, #FF9933, #fff, #138808, #FF9933)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            animate={{ backgroundPosition: ['0% center', '200% center', '0% center'] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Bharat Seva
          </motion.h1>
          <p className="mt-1 text-sm text-white/70">Government Services Hub</p>
        </motion.div>
      )}
    </motion.div>
  )
}
