import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Gift, Clock, Rocket, CheckCircle2, AlertTriangle } from 'lucide-react'

const EarlyBird = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const benefits = [
    {
      icon: Gift,
      title: "20% 보너스 포인트",
      description: "실제 결제액의 20%를 보너스 포인트로 환급받으세요",
      highlight: true
    },
    {
      icon: Rocket,
      title: "우선 작업",
      description: "신청 순서대로 작업이 진행됩니다",
      highlight: false
    },
    {
      icon: Clock,
      title: "3월 오픈 시 즉시 사용",
      description: "오픈과 동시에 가장 먼저 서비스를 이용하세요",
      highlight: false
    }
  ]

  return (
    <section ref={ref} id="earlybird" className="section-padding bg-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-green/10 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-accent-yellow/20 text-accent-yellow text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              사전신청 혜택
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              지금 신청하면 <span className="text-accent-yellow">20% 보너스!</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              3월 정식 오픈 전 사전신청 시 특별한 혜택을 드립니다.
            </p>
          </motion.div>

          {/* Benefits Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mb-16"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className={`rounded-2xl p-8 transition-all duration-300 card-interactive icon-bounce cursor-default ${
                  benefit.highlight
                    ? 'bg-gradient-to-br from-accent-yellow to-yellow-500 text-dark glow-yellow'
                    : 'bg-white/10 backdrop-blur-sm glow-gradient'
                }`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  benefit.highlight ? 'bg-dark/20' : 'bg-white/10'
                }`}>
                  <benefit.icon className={`w-7 h-7 ${benefit.highlight ? 'text-dark' : 'text-accent-yellow'}`} />
                </div>
                <h3 className={`text-xl font-bold mb-2 ${benefit.highlight ? 'text-dark' : 'text-white'}`}>
                  {benefit.title}
                </h3>
                <p className={benefit.highlight ? 'text-dark/80' : 'text-white/70'}>
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Application Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left - Info */}
              <div>
                <h3 className="text-2xl font-bold mb-6">사전신청 안내</h3>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] cursor-default group">
                    <CheckCircle2 className="w-6 h-6 text-accent-green flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,208,132,0.8)]" />
                    <div>
                      <p className="font-semibold">신청비 5만원</p>
                      <p className="text-white/60 text-sm">오픈 후 실제 결제 시 전액 환불됩니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] cursor-default group">
                    <CheckCircle2 className="w-6 h-6 text-accent-green flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,208,132,0.8)]" />
                    <div>
                      <p className="font-semibold">신청 순서대로 작업</p>
                      <p className="text-white/60 text-sm">먼저 신청하시면 먼저 작업해 드립니다.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] cursor-default group">
                    <CheckCircle2 className="w-6 h-6 text-accent-green flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(0,208,132,0.8)]" />
                    <div>
                      <p className="font-semibold">결제액 20% 보너스 포인트</p>
                      <p className="text-white/60 text-sm">정식 결제 시 20%를 포인트로 돌려드립니다.</p>
                    </div>
                  </div>
                </div>

                {/* Warning */}
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-accent-yellow flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-accent-yellow mb-1">취소 시 유의사항</p>
                      <p className="text-white/70">
                        신청 후 취소 시 <strong className="text-white">3만원만 환불</strong>됩니다.
                        (취소 방지를 위한 정책입니다)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Progress */}
              <div className="bg-white/10 rounded-2xl p-6">
                <div className="text-center mb-6">
                  <p className="text-white/60 text-sm mb-2">현재 사전신청</p>
                  <p className="text-5xl font-bold text-accent-yellow">--</p>
                  <p className="text-white/60 text-sm mt-1">명 신청 완료</p>
                </div>

                {/* Fake Progress Bar */}
                <div className="mb-6">
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '35%' } : {}}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="h-full bg-gradient-to-r from-accent-yellow to-accent-green rounded-full"
                    />
                  </div>
                  <p className="text-white/40 text-xs mt-2 text-right">선착순 마감 예정</p>
                </div>

                <a
                  href="#cta"
                  className="block w-full btn-accent text-center py-4 rounded-xl glow-yellow"
                >
                  지금 사전신청하기
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default EarlyBird
