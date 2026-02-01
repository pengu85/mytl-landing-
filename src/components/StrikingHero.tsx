import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles, FileText, Zap, CheckCircle2, MousePointer2 } from 'lucide-react'

const StrikingHero = () => {
  const [isHovered, setIsHovered] = useState(false)
  const [hasTransformed, setHasTransformed] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

  // Mouse tracking for parallax effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height
        mouseX.set(x * 30)
        mouseY.set(y * 30)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Auto transform animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasTransformed(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const floatingParticles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2
  }))

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-80"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, #0066FF 0%, transparent 50%), radial-gradient(circle at 80% 50%, #10B981 0%, transparent 50%), radial-gradient(circle at 50% 100%, #FFD700 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, #0066FF 0%, transparent 50%), radial-gradient(circle at 20% 50%, #10B981 0%, transparent 50%), radial-gradient(circle at 50% 0%, #FFD700 0%, transparent 50%)',
              'radial-gradient(circle at 50% 20%, #0066FF 0%, transparent 50%), radial-gradient(circle at 50% 80%, #10B981 0%, transparent 50%), radial-gradient(circle at 100% 50%, #FFD700 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, #0066FF 0%, transparent 50%), radial-gradient(circle at 80% 50%, #10B981 0%, transparent 50%), radial-gradient(circle at 50% 100%, #FFD700 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Floating Particles */}
      {floatingParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.1, 0.5, 0.1],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Glowing Orbs with mouse parallax */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] bg-primary/30"
        style={{
          x: useTransform(smoothX, (v) => v * 2),
          y: useTransform(smoothY, (v) => v * 2),
          left: '10%',
          top: '20%'
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[80px] bg-accent-green/30"
        style={{
          x: useTransform(smoothX, (v) => -v * 1.5),
          y: useTransform(smoothY, (v) => -v * 1.5),
          right: '10%',
          bottom: '20%'
        }}
      />
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full blur-[60px] bg-accent-yellow/20"
        style={{
          x: useTransform(smoothX, (v) => v),
          y: useTransform(smoothY, (v) => v),
          left: '50%',
          top: '60%',
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-4 h-4 text-accent-yellow" />
              </motion.div>
              <span className="text-white/90 text-sm font-medium">수학비서의 새로운 혁신</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              <span className="block whitespace-nowrap">클릭 한 번으로</span>
              <span className="block mt-2 whitespace-nowrap">
                <motion.span
                  className="relative inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="relative z-10 bg-gradient-to-r from-accent-yellow via-accent-green to-primary bg-clip-text text-transparent">
                    우리&nbsp;학원
                  </span>
                  <motion.span
                    className="absolute -inset-2 bg-gradient-to-r from-accent-yellow/20 to-primary/20 blur-xl rounded-lg"
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.span>
                &nbsp;문제지&nbsp;완성
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              로고, 디자인, 양식을 <strong className="text-white">한 번만 등록</strong>하세요.<br />
              이후 모든 문제지가 <strong className="text-accent-yellow">자동으로</strong> 우리 학원 스타일로 출력됩니다.
            </motion.p>

            {/* Key Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
            >
              {['한글파일 제공', '1회 설정 영구 사용', '디자인 요청 가능'].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent-green" />
                  <span className="text-white text-sm font-medium">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#cta"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center justify-center gap-2 bg-accent-yellow text-dark font-bold py-4 px-8 rounded-full overflow-hidden"
              >
                <motion.span
                  className="absolute inset-0 bg-white"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  지금 사전신청하기
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>
              <motion.a
                href="#revolution-story"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 text-white font-semibold py-4 px-8 rounded-full border-2 border-white/30 backdrop-blur-sm transition-all"
              >
                자세히 알아보기
              </motion.a>
            </motion.div>
          </div>

          {/* Right: Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div
              className="relative cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => setHasTransformed(!hasTransformed)}
            >
              {/* Glow effect behind card */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary via-accent-green to-accent-yellow rounded-3xl blur-2xl"
                animate={{
                  opacity: hasTransformed ? 0.6 : 0.3,
                  scale: hasTransformed ? 1.1 : 1
                }}
                transition={{ duration: 0.5 }}
              />

              {/* Main Card */}
              <motion.div
                className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20"
                style={{
                  x: useTransform(smoothX, (v) => -v * 0.5),
                  y: useTransform(smoothY, (v) => -v * 0.5),
                }}
                animate={{
                  rotateY: isHovered ? 5 : 0,
                  rotateX: isHovered ? -5 : 0
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Document Preview */}
                <div className="relative">
                  <AnimatePresence mode="wait">
                    {!hasTransformed ? (
                      // Before: Generic document
                      <motion.div
                        key="before"
                        initial={{ opacity: 0, rotateY: -90 }}
                        animate={{ opacity: 1, rotateY: 0 }}
                        exit={{ opacity: 0, rotateY: 90 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl p-6 shadow-2xl"
                      >
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                          <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-gray-300" />
                            <div className="w-3 h-3 rounded-full bg-gray-300" />
                            <div className="w-3 h-3 rounded-full bg-gray-300" />
                          </div>
                          <span className="text-sm text-gray-400 font-medium">일반 문제지.pdf</span>
                        </div>

                        <div className="aspect-[3/4] bg-gray-50 rounded-xl p-4 flex flex-col">
                          {/* Generic header placeholder */}
                          <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-4" />

                          {/* Content lines */}
                          <div className="space-y-3 flex-1">
                            <div className="h-3 bg-gray-200 rounded w-full" />
                            <div className="h-3 bg-gray-200 rounded w-5/6" />
                            <div className="h-3 bg-gray-200 rounded w-4/6" />
                            <div className="h-3 bg-gray-200 rounded w-full" />
                            <div className="h-3 bg-gray-200 rounded w-3/4" />
                          </div>

                          {/* Generic footer */}
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="h-3 bg-gray-200 rounded w-1/3" />
                          </div>
                        </div>

                        {/* Click hint */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1 }}
                          className="absolute bottom-4 right-4 flex items-center gap-2 text-gray-400 text-sm"
                        >
                          <MousePointer2 className="w-4 h-4" />
                          클릭해서 변환
                        </motion.div>
                      </motion.div>
                    ) : (
                      // After: Branded document
                      <motion.div
                        key="after"
                        initial={{ opacity: 0, rotateY: -90 }}
                        animate={{ opacity: 1, rotateY: 0 }}
                        exit={{ opacity: 0, rotateY: 90 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl p-6 shadow-2xl ring-4 ring-accent-yellow/50"
                      >
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-primary/20">
                          <div className="flex gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-primary" />
                            <div className="w-3 h-3 rounded-full bg-accent-green" />
                            <div className="w-3 h-3 rounded-full bg-accent-yellow" />
                          </div>
                          <span className="text-sm text-primary font-bold">우리학원_문제지.hwp</span>
                          <span className="ml-auto text-xs bg-accent-green text-white px-2 py-0.5 rounded-full">나만의 틀</span>
                        </div>

                        <div className="aspect-[3/4] bg-gradient-to-br from-primary/5 to-accent-green/5 rounded-xl p-4 flex flex-col border-2 border-primary/20">
                          {/* Academy Logo */}
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring' }}
                            className="w-16 h-16 bg-gradient-to-br from-primary to-accent-green rounded-xl mx-auto mb-3 flex items-center justify-center"
                          >
                            <span className="text-white font-bold text-lg">LOGO</span>
                          </motion.div>

                          {/* Academy Name */}
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-center mb-4"
                          >
                            <p className="text-primary font-bold">우리수학학원</p>
                            <p className="text-xs text-gray-500">02-123-4567</p>
                          </motion.div>

                          {/* Content lines with branding */}
                          <div className="space-y-3 flex-1">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '100%' }}
                              transition={{ delay: 0.4, duration: 0.3 }}
                              className="h-3 bg-primary/20 rounded"
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '83%' }}
                              transition={{ delay: 0.5, duration: 0.3 }}
                              className="h-3 bg-gray-200 rounded"
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: '66%' }}
                              transition={{ delay: 0.6, duration: 0.3 }}
                              className="h-3 bg-gray-200 rounded"
                            />
                          </div>

                          {/* Branded footer */}
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="mt-4 pt-4 border-t border-primary/20 flex justify-between items-center"
                          >
                            <span className="text-xs text-primary font-medium">우리수학학원</span>
                            <span className="text-xs text-accent-green font-medium">수학비서</span>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Transformation Effect */}
                <AnimatePresence>
                  {hasTransformed && (
                    <>
                      {/* Sparkles around the card */}
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, opacity: 1 }}
                          animate={{
                            scale: [0, 1.5, 0],
                            opacity: [1, 1, 0],
                            x: Math.cos(i * Math.PI / 4) * 100,
                            y: Math.sin(i * Math.PI / 4) * 100
                          }}
                          transition={{ duration: 0.6, delay: i * 0.05 }}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <Sparkles className="w-6 h-6 text-accent-yellow" />
                        </motion.div>
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -top-6 -right-6"
              >
                <motion.div
                  animate={{ y: [-5, 5, -5], rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="bg-accent-yellow text-dark font-bold px-4 py-2 rounded-full shadow-lg text-sm"
                >
                  클릭 한 번!
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 -left-6"
              >
                <motion.div
                  animate={{ y: [5, -5, 5], rotate: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                  className="bg-accent-green text-white font-bold px-4 py-2 rounded-full shadow-lg text-sm flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  영구 사용
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute top-1/2 -right-12 -translate-y-1/2"
              >
                <motion.div
                  animate={{ x: [-3, 3, -3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-primary text-white font-bold px-4 py-2 rounded-full shadow-lg text-sm flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  HWP
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 pt-10 border-t border-white/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { value: '22,000+', label: '가입자' },
              { value: '420만+', label: '문제 DB' },
              { value: '3월', label: '오픈 예정' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
                className="text-center"
              >
                <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs">스크롤하여 더 알아보기</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default StrikingHero
