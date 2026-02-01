import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calculator, TrendingUp, Infinity, Clock, Palette, Shield } from 'lucide-react'

const ValueProposition = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const calculations = [
    {
      label: "외부 디자인 의뢰",
      cost: "50~100만원",
      note: "1회성, 수정 추가비용"
    },
    {
      label: "프리랜서 디자이너",
      cost: "30~50만원",
      note: "소통 비용, 퀄리티 불안정"
    },
    {
      label: "직접 제작 (시간비용)",
      cost: "월 10시간+",
      note: "매번 반복, 전문성 부족"
    }
  ]

  const benefits = [
    {
      icon: Infinity,
      title: "평생 사용",
      description: "한 번 등록하면 추가 비용 없이 무한 사용"
    },
    {
      icon: Clock,
      title: "시간 절약",
      description: "클릭 한 번으로 전문적인 자료 즉시 생성"
    },
    {
      icon: Palette,
      title: "일관된 브랜딩",
      description: "모든 자료에 통일된 학원 이미지 적용"
    },
    {
      icon: Shield,
      title: "전문가 퀄리티",
      description: "수학비서 전문 디자인팀의 검증된 결과물"
    }
  ]

  return (
    <section ref={ref} className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            투자 가치
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            가격이 <span className="text-primary">비싸다</span>고 느껴지시나요?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            한 번 등록하면 <strong className="text-dark">전문적인 디자인을 평생 사용</strong>할 수 있습니다.
            <br />장기적으로 보면 가장 현명한 투자입니다.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Cost Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-dark text-lg">다른 방법으로 하면?</h3>
                  <p className="text-gray-500 text-sm">비용 비교</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {calculations.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-4 border border-gray-200 transition-all duration-300 hover:scale-105 hover:border-red-300 hover:shadow-lg cursor-default"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-dark">{item.label}</span>
                      <span className="font-bold text-red-500">{item.cost}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.note}</p>
                  </div>
                ))}
              </div>

              {/* VS Divider */}
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-dashed border-gray-300" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-gray-100 px-4 text-gray-500 font-semibold">VS</span>
                </div>
              </div>

              {/* Our Solution */}
              <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 text-white mt-4 transition-all duration-300 hover:scale-[1.02] glow-gradient cursor-default">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">나만의 틀 (디자인 맡기기)</span>
                  <span className="font-bold text-2xl text-accent-yellow">70만원</span>
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>무한 수정 + 평생 사용 + 3가지 틀 모두 포함</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-dark mb-2">
              왜 <span className="gradient-text">현명한 투자</span>일까요?
            </h3>
            <p className="text-gray-600 mb-8">
              외주 디자인은 1회성이지만, 나만의 틀은 한 번 등록하면 끝입니다.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="bg-light rounded-2xl p-5 transition-all duration-300 card-interactive glow-blue icon-bounce cursor-default"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                    <benefit.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-bold text-dark mb-1">{benefit.title}</h4>
                  <p className="text-gray-500 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Highlight Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-8 bg-accent-yellow/10 border-2 border-accent-yellow/30 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">💡</span>
                </div>
                <div>
                  <p className="font-bold text-dark mb-1">생각해보세요</p>
                  <p className="text-gray-600 text-sm">
                    매번 자료 만들 때마다 들이는 <strong>시간과 에너지</strong>를
                    학생 관리와 수업 준비에 쓴다면 얼마나 좋을까요?
                    <br /><br />
                    <strong className="text-primary">나만의 틀</strong>은 그 시간을 돌려드립니다.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ValueProposition
