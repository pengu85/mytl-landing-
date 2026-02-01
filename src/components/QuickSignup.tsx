import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Bell, Check, ArrowRight, X } from 'lucide-react'

interface QuickSignupProps {
  variant?: 'inline' | 'floating'
}

const QuickSignup = ({ variant = 'inline' }: QuickSignupProps) => {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // 실제로는 서버로 이메일 전송
      console.log('Quick signup email:', email)
      setIsSubmitted(true)
    }
  }

  // Floating variant
  if (variant === 'floating') {
    return (
      <AnimatePresence>
        {!isSubmitted && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ delay: 3 }}
            className="fixed bottom-24 right-6 z-40 hidden lg:block"
          >
            {isExpanded ? (
              <motion.div
                initial={{ width: 56, height: 56 }}
                animate={{ width: 320, height: 'auto' }}
                className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-primary" />
                      <span className="font-semibold text-dark">오픈 알림 받기</span>
                    </div>
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="p-1 hover:bg-gray-100 rounded-full"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    3월 오픈 시 가장 먼저 알려드릴게요!
                  </p>
                  <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="이메일 주소"
                      required
                      className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </motion.div>
            ) : (
              <motion.button
                onClick={() => setIsExpanded(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:shadow-xl transition-shadow group"
              >
                <Bell className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-yellow rounded-full animate-pulse" />
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    )
  }

  // Inline variant (for CTA section)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gray-50 rounded-2xl p-6 mt-8"
    >
      {isSubmitted ? (
        <div className="text-center py-4">
          <div className="w-12 h-12 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Check className="w-6 h-6 text-accent-green" />
          </div>
          <p className="font-semibold text-dark mb-1">등록 완료!</p>
          <p className="text-sm text-gray-500">오픈 시 가장 먼저 알려드릴게요.</p>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-dark">아직 고민 중이신가요?</p>
              <p className="text-sm text-gray-500">일단 오픈 알림만 받아보세요</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="이메일 주소 입력"
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-gray-800 text-white font-semibold px-6 py-3 rounded-xl hover:bg-gray-900 transition-colors whitespace-nowrap"
            >
              알림 받기
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-3 text-center">
            스팸 없이 오픈 소식만 전해드려요. 언제든 구독 취소 가능합니다.
          </p>
        </>
      )}
    </motion.div>
  )
}

export default QuickSignup
