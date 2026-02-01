import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Presentation, FileText, ClipboardList, ChevronRight } from 'lucide-react'

const Solution = () => {
  const [activeTab, setActiveTab] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const templates = [
    {
      id: 0,
      icon: Presentation,
      name: "PPT 틀",
      title: "수업용 프레젠테이션",
      description: "수업, 설명회, 상담용 PPT를 우리 학원 스타일로 통일하세요. 매번 새로 만들 필요 없이, 클릭 한 번으로 전문적인 PPT가 완성됩니다.",
      features: ["수업 자료 PPT", "학부모 설명회용", "상담 자료", "커리큘럼 소개"]
    },
    {
      id: 1,
      icon: ClipboardList,
      name: "분석지 틀",
      title: "학생 성적 분석 리포트",
      description: "학생별 성적 분석 리포트를 우리 학원만의 포맷으로 제공하세요. 전문적인 분석 리포트가 학원의 신뢰도를 높여줍니다.",
      features: ["시험 결과 분석", "취약점 진단 리포트", "학습 피드백", "상담 자료"]
    },
    {
      id: 2,
      icon: FileText,
      name: "문제지 틀",
      title: "시험지/학습지",
      description: "시험지, 숙제지, 학습지를 일관된 디자인으로 출력하세요. 학원의 전문성이 문제지 하나에서도 드러납니다.",
      features: ["단원평가 시험지", "숙제지/학습지", "모의고사", "오답노트"]
    }
  ]

  return (
    <section ref={ref} id="solution" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            나만의 틀
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            <span className="gradient-text">3가지 틀</span>로 학원을 브랜딩하세요
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            PPT, 분석지, 문제지 - 모든 자료에 우리 학원만의 통일된 디자인을 적용할 수 있습니다.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => setActiveTab(template.id)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 icon-bounce ${
                activeTab === template.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 glow-blue'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 glow-blue hover:scale-105'
              }`}
            >
              <template.icon className="w-5 h-5" />
              {template.name}
            </button>
          ))}
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Mockup Preview */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Main Preview */}
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 aspect-[4/3] flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-2xl w-full h-full p-6 flex flex-col">
                  {/* Header Bar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 h-6 bg-gray-100 rounded-lg" />
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 border-2 border-dashed border-primary/30 rounded-xl flex flex-col items-center justify-center p-6">
                    <div className="w-16 h-16 bg-hero-gradient rounded-2xl flex items-center justify-center mb-4">
                      {(() => {
                        const IconComponent = templates[activeTab].icon
                        return <IconComponent className="w-8 h-8 text-white" />
                      })()}
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-gray-700 mb-1">{templates[activeTab].name}</p>
                      <p className="text-sm text-gray-500">우리 학원 로고 & 디자인 적용</p>
                    </div>

                    {/* Sample Content Lines */}
                    <div className="mt-6 w-full space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-full" />
                      <div className="h-3 bg-gray-200 rounded w-4/5" />
                      <div className="h-3 bg-gray-200 rounded w-3/5" />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex justify-between items-center">
                    <div className="text-xs text-gray-400">학원명 · 연락처</div>
                    <div className="text-xs text-primary font-semibold">수학비서</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-accent-yellow text-dark font-bold px-4 py-2 rounded-full text-sm shadow-lg">
                클릭 한 번으로 생성!
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-6">
              {(() => {
                const IconComponent = templates[activeTab].icon
                return <IconComponent className="w-5 h-5 text-primary" />
              })()}
              <span className="text-primary font-semibold">{templates[activeTab].name}</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
              {templates[activeTab].title}
            </h3>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {templates[activeTab].description}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {templates[activeTab].features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-xl transition-all duration-300 hover:bg-accent-green/10 hover:scale-105 cursor-default group">
                  <div className="w-8 h-8 bg-accent-green/10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-accent-green group-hover:shadow-lg group-hover:shadow-accent-green/30">
                    <ChevronRight className="w-4 h-4 text-accent-green transition-colors group-hover:text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all"
            >
              가격 확인하기
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Solution
