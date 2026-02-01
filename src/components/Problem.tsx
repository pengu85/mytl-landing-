import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { AlertCircle, Clock, Shuffle, ArrowRight, Check } from 'lucide-react'

const Problem = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const problems = [
    {
      icon: Clock,
      title: "매번 새로 만드는 시간",
      description: "시험지, PPT, 분석지... 매번 처음부터 만드느라 소중한 시간 낭비"
    },
    {
      icon: Shuffle,
      title: "통일성 없는 자료",
      description: "자료마다 다른 포맷, 브랜드 이미지가 흐려지는 문제"
    },
    {
      icon: AlertCircle,
      title: "전문성 어필 실패",
      description: "학원의 전문성을 보여줄 일관된 디자인의 부재"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section ref={ref} className="section-padding bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-red-100 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            선생님의 고민
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            혹시, <span className="text-red-500">매번 새로</span> 만드시나요?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            많은 선생님들이 겪는 반복적인 업무 고통, 이제 해결할 때입니다.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-red-100"
            >
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <problem.icon className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{problem.title}</h3>
              <p className="text-gray-600">{problem.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Before & After */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-8 items-stretch"
        >
          {/* Before */}
          <div className="bg-white rounded-2xl p-8 border-2 border-red-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-red-500 text-white text-sm font-bold px-4 py-1 rounded-bl-xl">
              BEFORE
            </div>
            <div className="pt-4">
              <h3 className="text-2xl font-bold text-dark mb-6">기존 방식</h3>
              <ul className="space-y-4">
                {[
                  "매번 새로운 템플릿 찾기",
                  "자료마다 다른 디자인",
                  "학원 로고 매번 삽입",
                  "일관성 없는 브랜드 이미지",
                  "시간과 노력 낭비"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-red-500 text-sm">✕</span>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* After */}
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-accent-yellow text-dark text-sm font-bold px-4 py-1 rounded-bl-xl">
              AFTER
            </div>
            <div className="pt-4">
              <h3 className="text-2xl font-bold mb-6">나만의 틀 사용 후</h3>
              <ul className="space-y-4">
                {[
                  "한 번 등록, 평생 사용",
                  "모든 자료 일관된 디자인",
                  "클릭 한 번으로 우리 학원 포맷",
                  "전문적인 브랜드 이미지 구축",
                  "시간 절약, 퀄리티 UP"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-accent-yellow" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Problem
