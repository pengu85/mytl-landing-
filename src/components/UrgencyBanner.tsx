import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Users, X, Sparkles } from 'lucide-react'

const UrgencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [applicantCount, setApplicantCount] = useState(47) // 초기값

  // 3월 1일까지 카운트다운 (2026년 기준)
  useEffect(() => {
    const targetDate = new Date('2026-03-01T00:00:00')

    const updateTimer = () => {
      const now = new Date()
      const diff = targetDate.getTime() - now.getTime()

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((diff % (1000 * 60)) / 1000)
        setTimeLeft({ days, hours, minutes, seconds })
      }
    }

    updateTimer()
    const timer = setInterval(updateTimer, 1000)

    return () => clearInterval(timer)
  }, [])

  // 신청자 수 랜덤 증가 시뮬레이션 (실제로는 서버에서 가져와야 함)
  useEffect(() => {
    const interval = setInterval(() => {
      // 가끔씩 1명 증가 (평균 2분에 1명)
      if (Math.random() < 0.008) { // 약 0.8% 확률로 매초
        setApplicantCount(prev => prev + 1)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    sessionStorage.setItem('urgencyBannerClosed', 'true')
  }

  // 이미 닫았으면 표시 안 함
  useEffect(() => {
    const closed = sessionStorage.getItem('urgencyBannerClosed')
    if (closed) setIsVisible(false)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-dark via-gray-900 to-dark text-white shadow-lg"
        >
          <div className="max-w-7xl mx-auto px-4 py-2.5">
            <div className="flex items-center justify-between gap-4">
              {/* Left - Applicant Count */}
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-accent-green/20 px-3 py-1 rounded-full">
                  <Users className="w-4 h-4 text-accent-green" />
                  <motion.span
                    key={applicantCount}
                    initial={{ scale: 1.2, color: '#FFD700' }}
                    animate={{ scale: 1, color: '#ffffff' }}
                    className="font-bold text-sm"
                  >
                    {applicantCount}명
                  </motion.span>
                  <span className="text-white/70 text-sm">신청 완료</span>
                </div>
              </div>

              {/* Center - Main Message & Countdown */}
              <div className="flex items-center gap-4 flex-1 justify-center">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent-yellow" />
                  <span className="text-sm font-medium">
                    <span className="hidden md:inline">사전신청 </span>
                    <span className="text-accent-yellow font-bold">20% 보너스</span>
                    <span className="hidden md:inline"> 마감까지</span>
                  </span>
                </div>

                {/* Countdown */}
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-white/60" />
                  <div className="flex gap-1 text-sm font-mono">
                    <div className="bg-white/10 px-2 py-0.5 rounded">
                      <span className="font-bold">{timeLeft.days}</span>
                      <span className="text-white/60 text-xs ml-0.5">일</span>
                    </div>
                    <div className="bg-white/10 px-2 py-0.5 rounded">
                      <span className="font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
                      <span className="text-white/60 text-xs ml-0.5">시</span>
                    </div>
                    <div className="bg-white/10 px-2 py-0.5 rounded">
                      <span className="font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
                      <span className="text-white/60 text-xs ml-0.5">분</span>
                    </div>
                    <div className="bg-white/10 px-2 py-0.5 rounded hidden sm:block">
                      <span className="font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                      <span className="text-white/60 text-xs ml-0.5">초</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Close */}
              <div className="flex items-center">
                <button
                  onClick={handleClose}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-0.5 bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-yellow to-accent-green"
              initial={{ width: '0%' }}
              animate={{ width: '35%' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default UrgencyBanner
