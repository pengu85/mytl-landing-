import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Clock, Award, Settings, Sparkles, Check, ArrowRight, Zap } from 'lucide-react'

const MyTemplateShowcase = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeTab, setActiveTab] = useState(0)
  const [showAfter, setShowAfter] = useState(false)
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" })

  // Pain points users experience
  const painPoints = [
    {
      icon: Clock,
      title: "매번 로고/디자인 넣는 게 번거로움",
      description: "시험지마다 같은 작업 반복... 로고 찾고, 크기 조정하고, 위치 맞추고..."
    },
    {
      icon: "📄",
      title: "문서마다 디자인이 달라 보임",
      description: "작성 시기나 기분에 따라 바뀌는 스타일, 학원 이미지가 산만해집니다"
    },
    {
      icon: "🎨",
      title: "디자인 감각이 없어서 고민",
      description: "예쁘게 만들고 싶은데 어떻게 해야 할지 막막합니다"
    },
    {
      icon: Award,
      title: "학원 브랜딩이 안 됨",
      description: "우리 학원만의 전문성과 정체성을 담을 수 없는 단조로운 자료들"
    }
  ]

  // Key benefits
  const benefits = [
    {
      icon: Clock,
      title: "시간 절약",
      color: "from-blue-500 to-blue-600",
      description: "한 번 설정으로 평생 사용",
      detail: "매번 5분씩 걸리던 작업이 클릭 1번으로"
    },
    {
      icon: Award,
      title: "브랜드 전문성",
      color: "from-purple-500 to-purple-600",
      description: "일관된 디자인으로 신뢰 구축",
      detail: "학원만의 정체성이 담긴 전문 자료"
    },
    {
      icon: Settings,
      title: "간편한 설정",
      color: "from-green-500 to-green-600",
      description: "복잡한 과정 없이 직관적",
      detail: "로고, 색상, 폰트 등 드래그만 하면 완성"
    },
    {
      icon: Sparkles,
      title: "차별화된 정체성",
      color: "from-orange-500 to-orange-600",
      description: "우리 학원만의 특별함",
      detail: "타 학원과 확실히 구분되는 고유 템플릿"
    }
  ]

  // Screenshots with descriptions
  const screenshots = [
    {
      image: "/기존 인터페이스에 나만의틀 들어갈 자리.png",
      title: "통합된 워크플로우",
      description: "수학비서 인터페이스에서 바로 '나만의 틀' 선택 가능"
    },
    {
      image: "/나만의틀1.png",
      title: "유연한 템플릿 구조",
      description: "표지, 본문, 빠른정답지, 해설지까지 원하는 대로 구성"
    },
    {
      image: "/나만의틀2.png",
      title: "세밀한 커스터마이징",
      description: "로고, 폰트, 색상을 드래그 앤 드롭으로 쉽게 설정"
    }
  ]

  // 3-Step Usage Flow
  const usageSteps = [
    {
      number: "1",
      icon: Settings,
      title: "설정",
      subtitle: "한 번만",
      description: "로고, 색상, 폰트 등록"
    },
    {
      number: "2",
      icon: Zap,
      title: "적용",
      subtitle: "클릭 한 번",
      description: "문서 생성 시 선택"
    },
    {
      number: "3",
      icon: Check,
      title: "완성",
      subtitle: "자동",
      description: "브랜드 자료 완성"
    }
  ]

  // Stats
  const stats = [
    {
      value: "5",
      unit: "분",
      label: "평균 초기 설정 시간",
      color: "from-blue-500 to-blue-600"
    },
    {
      value: "무제한",
      unit: "",
      label: "적용 가능한 문서 수",
      color: "from-purple-500 to-purple-600"
    },
    {
      value: "100",
      unit: "%",
      label: "브랜드 일관성",
      color: "from-green-500 to-green-600"
    },
    {
      value: "5",
      unit: "분",
      label: "문서당 시간 절약",
      color: "from-orange-500 to-orange-600"
    }
  ]

  // Count-up animation hook
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0))

  useEffect(() => {
    if (!statsInView) return

    const intervals = stats.map((stat, index) => {
      if (stat.value === "무제한") {
        return null
      }

      const target = parseInt(stat.value)
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0

      return setInterval(() => {
        current += increment
        if (current >= target) {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = target
            return newCounts
          })
          if (intervals[index]) clearInterval(intervals[index] as number)
        } else {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = Math.floor(current)
            return newCounts
          })
        }
      }, duration / steps)
    })

    return () => {
      intervals.forEach(interval => {
        if (interval) clearInterval(interval as number)
      })
    }
  }, [statsInView])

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section ref={ref} className="section-padding bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            솔루션
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            <span className="text-primary">나만의 틀</span>이 답입니다
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            한 번만 등록하면, 모든 자료에 학원의 브랜드와 전문성이 자동으로 담깁니다
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-8">
            이런 고민, 하고 계시지 않나요?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.map((point, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                  {typeof point.icon === 'string' ? (
                    <span className="text-2xl">{point.icon}</span>
                  ) : (
                    <point.icon className="w-6 h-6 text-gray-600" />
                  )}
                </div>
                <h4 className="text-base font-bold text-dark mb-2 leading-tight">{point.title}</h4>
                <p className="text-sm text-gray-600">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-8">
            변화를 직접 확인해보세요
          </h3>

          {/* Toggle Switch */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-full p-1 shadow-lg">
              <button
                onClick={() => setShowAfter(false)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  !showAfter
                    ? 'bg-gray-600 text-white'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  showAfter
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                After
              </button>
            </div>
          </div>

          {/* Comparison Content */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: showAfter ? 0.3 : 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`${showAfter ? 'scale-95' : 'scale-100'} transition-all duration-500`}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">📄</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">나만의 틀 없이</h4>
                    <p className="text-sm text-gray-500">일반 문서</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 mb-4 min-h-[300px] flex flex-col justify-between border-2 border-dashed border-gray-300">
                  <div>
                    <div className="w-20 h-6 bg-gray-300 rounded mb-4"></div>
                    <div className="space-y-2 mb-6">
                      <div className="w-full h-3 bg-gray-200 rounded"></div>
                      <div className="w-5/6 h-3 bg-gray-200 rounded"></div>
                      <div className="w-4/6 h-3 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 text-center">
                    로고 없음 • 일관성 없는 디자인
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-red-600">
                    <span className="text-lg">✗</span>
                    <span>매번 디자인 고민</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-600">
                    <span className="text-lg">✗</span>
                    <span>브랜드 정체성 부족</span>
                  </div>
                  <div className="flex items-center gap-2 text-red-600">
                    <span className="text-lg">✗</span>
                    <span>시간 낭비</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* After */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: !showAfter ? 0.3 : 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`${!showAfter ? 'scale-95' : 'scale-100'} transition-all duration-500`}
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-primary">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">나만의 틀 적용</h4>
                    <p className="text-sm text-primary">전문 브랜드 자료</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 mb-4 min-h-[300px] flex flex-col justify-between border-2 border-blue-200">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-24 h-6 bg-gradient-to-r from-primary to-blue-600 rounded"></div>
                    </div>
                    <div className="space-y-2 mb-6">
                      <div className="w-full h-3 bg-blue-200 rounded"></div>
                      <div className="w-5/6 h-3 bg-blue-200 rounded"></div>
                      <div className="w-4/6 h-3 bg-blue-200 rounded"></div>
                    </div>
                  </div>
                  <div className="text-xs text-blue-600 text-center font-semibold">
                    학원 로고 • 브랜드 컬러 • 전문 레이아웃
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-green-600">
                    <Check className="w-5 h-5" />
                    <span>클릭 한 번으로 완성</span>
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <Check className="w-5 h-5" />
                    <span>일관된 브랜드 이미지</span>
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <Check className="w-5 h-5" />
                    <span>전문성 극대화</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* 3-Step Usage Flow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-4">
            3단계면 충분합니다
          </h3>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            복잡한 과정 없이, 누구나 쉽게 시작할 수 있습니다
          </p>

          <div className="relative">
            {/* Connection Lines */}
            <div className="hidden lg:block absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -z-10"></div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {usageSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                    {/* Step Number Badge */}
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">{step.number}</span>
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>

                    {/* Content */}
                    <h4 className="text-2xl font-bold text-dark text-center mb-1">
                      {step.title}
                    </h4>
                    <p className="text-primary text-sm font-semibold text-center mb-3">
                      {step.subtitle}
                    </p>
                    <p className="text-gray-600 text-center text-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow (except last) */}
                  {index < usageSteps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-6 top-1/3 transform -translate-y-1/2 text-primary">
                      <ArrowRight className="w-8 h-8" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Screenshot Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-8">
            이렇게 간단하게 해결됩니다
          </h3>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8 flex-wrap gap-3">
            {screenshots.map((screenshot, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === index
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md'
                }`}
              >
                {screenshot.title}
              </button>
            ))}
          </div>

          {/* Screenshot Display */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-6">
                  <h4 className="text-xl font-bold text-dark mb-2">
                    {screenshots[activeTab].title}
                  </h4>
                  <p className="text-gray-600">
                    {screenshots[activeTab].description}
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                  <img
                    src={screenshots[activeTab].image}
                    alt={screenshots[activeTab].title}
                    className="w-full h-auto"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-8">
            나만의 틀로 얻는 4가지 핵심 가치
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-2xl p-6 bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-dark mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 mb-3 text-sm font-medium">{benefit.description}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{benefit.detail}</p>
                </div>

                {/* Bottom Accent Line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-dark text-center mb-4">
            숫자로 증명하는 효과
          </h3>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            나만의 틀이 가져오는 실질적인 변화
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>

                {/* Number */}
                <div className="relative z-10">
                  <div className={`text-5xl md:text-6xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.value === "무제한" ? (
                      <span>∞</span>
                    ) : (
                      <span>{counts[index]}{stat.unit}</span>
                    )}
                  </div>

                  {/* Label */}
                  <p className="text-gray-600 text-sm font-medium leading-tight">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-primary via-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-12 h-12 text-yellow-300" />
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                지금 사전등록하고<br />나만의 틀 먼저 체험하기
              </h3>

              <p className="text-blue-100 mb-6 text-sm md:text-base">
                3월 오픈 전 등록 시 <span className="text-yellow-300 font-bold">20% 보너스 포인트</span> 지급
              </p>

              <a
                href="#cta"
                className="inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
              >
                <span>무료로 시작하기</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-blue-100 text-sm mt-4">
                신용카드 필요 없음 • 즉시 사용 가능
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MyTemplateShowcase
