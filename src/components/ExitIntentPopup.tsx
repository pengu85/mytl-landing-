import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Gift, ArrowRight, Clock } from 'lucide-react'

const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)

  useEffect(() => {
    // 이미 본 적 있는지 체크
    const hasSeenPopup = sessionStorage.getItem('exitPopupSeen')
    if (hasSeenPopup) {
      setHasShown(true)
      return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // 마우스가 화면 상단으로 나갈 때만 (브라우저 닫기/탭 이동 의도)
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true)
        setHasShown(true)
        sessionStorage.setItem('exitPopupSeen', 'true')
      }
    }

    // 5초 후부터 Exit Intent 감지 시작 (즉시 뜨는 것 방지)
    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave)
    }, 5000)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [hasShown])

  const handleClose = () => {
    setIsVisible(false)
  }

  const handleCTA = () => {
    setIsVisible(false)
    // CTA 섹션으로 스크롤
    const ctaSection = document.getElementById('cta')
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Popup */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            {/* Header with gradient */}
            <div className="bg-gradient-to-r from-primary to-accent-green p-6 text-white text-center">
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Gift className="w-8 h-8" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">잠깐만요!</h3>
              <p className="text-white/90">
                지금 떠나시면 특별 혜택을 놓치세요
              </p>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Benefit highlight */}
              <div className="bg-accent-yellow/10 border-2 border-accent-yellow/30 rounded-2xl p-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-dark">20%</span>
                  </div>
                  <div>
                    <p className="font-bold text-dark">사전신청 보너스</p>
                    <p className="text-sm text-gray-600">
                      결제액의 20%를 포인트로 돌려드려요
                    </p>
                  </div>
                </div>
              </div>

              {/* Urgency */}
              <div className="flex items-center gap-2 text-orange-600 mb-6 justify-center">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">
                  사전신청 혜택은 3월 오픈 전까지만!
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleCTA}
                  className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
                >
                  혜택 받고 신청하기
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={handleClose}
                  className="w-full text-gray-500 font-medium py-3 hover:text-gray-700 transition-colors"
                >
                  나중에 할게요
                </button>
              </div>
            </div>

            {/* Bottom decoration */}
            <div className="h-1 bg-gradient-to-r from-primary via-accent-green to-accent-yellow" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ExitIntentPopup
