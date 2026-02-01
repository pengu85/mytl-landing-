import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'

const Pricing = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const plans = [
    {
      id: 1,
      name: "템플릿 구매",
      price: "15만원",
      priceNote: "(또는 15만 포인트)",
      description: "빠르게 시작하고 싶은 분",
      features: [
        "수학비서 기본 템플릿 제공",
        "로고 삽입",
        "색상 변경 가능",
        "PPT / 분석지 / 문제지 3종",
        "2-3일 내 등록 완료"
      ],
      limitations: [
        "다른 학원과 비슷한 디자인 가능"
      ],
      cta: "템플릿으로 시작하기",
      popular: false,
      highlighted: false
    },
    {
      id: 2,
      name: "나만의 틀 등록",
      price: "30만원",
      priceNote: "(또는 30만 포인트)",
      description: "이미 디자인이 있는 분",
      features: [
        "기존 디자인 수학비서에 등록",
        "PPT / 분석지 / 문제지 3종",
        "개발팀이 직접 작업",
        "2-3일 내 등록 완료",
        "등록 후 바로 사용 가능"
      ],
      requirements: [
        "디자인 파일 직접 제공 필요"
      ],
      cta: "내 디자인 등록하기",
      popular: false,
      highlighted: false
    },
    {
      id: 3,
      name: "디자인 맡기기",
      price: "70만원",
      priceNote: "(또는 70만 포인트)",
      description: "맞춤 디자인을 원하는 분",
      features: [
        "전문 디자인팀 맞춤 제작",
        "학원 브랜드 맞춤 디자인",
        "무한 수정 가능",
        "PPT / 분석지 / 문제지 3종",
        "등록비 포함",
        "로고/사진/컬러 반영"
      ],
      requirements: [
        "학원 로고, 사진, 학생 정보 필요"
      ],
      cta: "디자인 의뢰하기",
      popular: false,
      highlighted: false
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section ref={ref} id="pricing" className="section-padding bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-accent-yellow/20 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            가격 안내
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            나에게 맞는 <span className="text-primary">플랜</span>을 선택하세요
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            모든 플랜에 PPT, 분석지, 문제지 3가지 틀이 포함됩니다.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className={`relative bg-white rounded-3xl p-8 transition-all duration-300 card-interactive ${
                plan.highlighted
                  ? 'shadow-2xl shadow-primary/20 border-2 border-primary scale-105 md:scale-110 z-10 glow-gradient hover-pulse'
                  : 'shadow-lg border border-gray-100 glow-blue border-glow'
              }`}
            >
              {/* Header */}
              <div className={`text-center pb-6 border-b ${plan.highlighted ? 'border-primary/20' : 'border-gray-100'}`}>
                <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? 'text-primary' : 'text-dark'}`}>
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl font-bold ${plan.highlighted ? 'text-primary' : 'text-dark'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-gray-400 text-xs mt-1">{plan.priceNote}</p>
              </div>

              {/* Features */}
              <div className="pt-6 pb-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? 'bg-primary' : 'bg-accent-green'
                      }`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Limitations or Requirements */}
                {plan.limitations && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-400 flex items-start gap-2">
                      <span className="text-yellow-500">※</span>
                      {plan.limitations[0]}
                    </p>
                  </div>
                )}
                {plan.requirements && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {plan.requirements[0]}
                    </p>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <a
                href="#cta"
                className={`block w-full text-center py-4 rounded-2xl font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30 glow-blue'
                    : 'bg-gray-100 text-gray-700 hover:bg-primary hover:text-white glow-blue'
                }`}
              >
                {plan.cta}
              </a>

            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-500 text-sm mt-12"
        >
          * 포인트로 결제 시 수학비서 포인트가 차감됩니다. 신규 구매도 가능합니다.
        </motion.p>
      </div>
    </section>
  )
}

export default Pricing
