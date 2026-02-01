import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Send, Check, AlertCircle, X, Sparkles } from 'lucide-react'
import QuickSignup from './QuickSignup'

const CTASection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    option: '',
    agreeRefund: false,
    agreePrivacy: false
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const options = [
    { id: 'template', name: '템플릿 수정', price: '15만원' },
    { id: 'register', name: '나만의 틀 등록', price: '30만원' },
    { id: 'design', name: '디자인 맡기기', price: '70만원', recommended: true }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agreeRefund || !formData.agreePrivacy) {
      alert('모든 동의 항목에 체크해주세요.')
      return
    }
    setShowModal(true)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  return (
    <section ref={ref} id="cta" className="section-padding bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            사전신청 진행 중
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            우리 학원의 첫 번째 브랜딩,
            <br />
            <span className="text-accent-yellow">지금 시작하세요</span>
          </h2>
          <p className="text-white/70 text-lg">
            아래 양식을 작성하시면 담당자가 연락드립니다.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Option Selection */}
            <div>
              <label className="block text-sm font-semibold text-dark mb-3">
                희망 옵션 선택 <span className="text-red-500">*</span>
              </label>
              <div className="grid md:grid-cols-3 gap-4">
                {options.map((option) => (
                  <label
                    key={option.id}
                    className={`relative cursor-pointer rounded-2xl border-2 p-4 transition-all duration-300 ${
                      formData.option === option.id
                        ? 'border-primary bg-primary/5 shadow-lg shadow-primary/20 scale-[1.02]'
                        : 'border-gray-200 hover:border-primary/50 hover:shadow-lg hover:scale-[1.02] hover:bg-primary/5'
                    }`}
                  >
                    <input
                      type="radio"
                      name="option"
                      value={option.id}
                      checked={formData.option === option.id}
                      onChange={handleChange}
                      className="sr-only"
                      required
                    />
                    {option.recommended && (
                      <span className="absolute -top-2 -right-2 bg-accent-yellow text-dark text-xs font-bold px-2 py-0.5 rounded-full">
                        추천
                      </span>
                    )}
                    <div className="text-center">
                      <p className={`font-semibold mb-1 ${
                        formData.option === option.id ? 'text-primary' : 'text-dark'
                      }`}>
                        {option.name}
                      </p>
                      <p className="text-gray-500 text-sm">{option.price}</p>
                    </div>
                    {formData.option === option.id && (
                      <div className="absolute top-3 left-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </label>
                ))}
              </div>
            </div>

            {/* Personal Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  이름 (학원명) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="홍길동 / OO수학학원"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all hover:border-primary/50 focus:shadow-[0_0_15px_rgba(0,82,255,0.2)]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="010-0000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all hover:border-primary/50 focus:shadow-[0_0_15px_rgba(0,82,255,0.2)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-2">
                이메일 <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all hover:border-primary/50 focus:shadow-[0_0_15px_rgba(0,82,255,0.2)]"
              />
            </div>

            {/* Agreements */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeRefund"
                  checked={formData.agreeRefund}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-dark">[필수]</span> 신청 후 취소 시 3만원만 환불됨에 동의합니다.
                  <span className="block text-xs text-gray-400 mt-1">
                    (신청비 5만원 중 2만원은 취소 방지 비용으로 차감됩니다)
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreePrivacy"
                  checked={formData.agreePrivacy}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-600">
                  <span className="font-semibold text-dark">[필수]</span> 개인정보 수집 및 이용에 동의합니다.
                </span>
              </label>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-primary mb-1">신청 안내</p>
                  <p className="text-gray-600">
                    신청비 <strong>5만원</strong>은 오픈 후 실제 결제 시 전액 환불됩니다.
                    신청 완료 후 담당자가 입금 안내를 드립니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitted}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                isSubmitted
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30 hover:-translate-y-0.5 glow-blue'
              }`}
            >
              {isSubmitted ? (
                <>
                  <Check className="w-5 h-5" />
                  신청 완료
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  사전신청하기
                </>
              )}
            </button>
          </form>

          {/* Quick Signup for hesitant users */}
          <QuickSignup />
        </motion.div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              <div className="w-20 h-20 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-accent-green" />
              </div>

              <h3 className="text-2xl font-bold text-dark mb-2">
                신청이 접수되었습니다!
              </h3>
              <p className="text-gray-600 mb-6">
                담당자가 입금 안내를 위해<br />
                빠른 시일 내 연락드리겠습니다.
              </p>

              <div className="bg-gray-100 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-500 mb-1">선택하신 옵션</p>
                <p className="font-semibold text-dark">
                  {options.find(o => o.id === formData.option)?.name}
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="w-full btn-primary"
              >
                확인
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default CTASection
