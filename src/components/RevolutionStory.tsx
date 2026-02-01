import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, FileX, Check, X, Sparkles, ArrowRight, Edit3, Palette, Clock, RefreshCw, Upload, Wand2 } from 'lucide-react'

// 섹션 1: 기존 문제은행의 문제점
const ProblemSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const problems = [
    {
      icon: FileX,
      title: "PDF만 제공",
      description: "대부분의 문제은행은 PDF 파일만 제공합니다. 완성된 문서를 그대로 사용해야 해요.",
      pain: "원하는 문제만 골라 쓸 수 없어요"
    },
    {
      icon: Edit3,
      title: "편집 불가능",
      description: "PDF는 수정이 안 됩니다. 오타 하나도 고칠 수 없어요.",
      pain: "처음부터 다시 만들어야 해요"
    },
    {
      icon: Palette,
      title: "브랜딩 불가능",
      description: "우리 학원 로고나 디자인을 넣을 수 없습니다.",
      pain: "학원의 전문성을 보여줄 수 없어요"
    }
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-gray-100 to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-red-100 text-red-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            기존 문제은행의 한계
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6">
            왜 선생님들이 <span className="text-red-500 whitespace-nowrap">불만족</span>할까요?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            기존 문제은행 서비스들은 "완성된 PDF"만 제공합니다.<br/>
            선생님의 수고는 거기서부터 시작되죠.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-5">
                <problem.icon className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">{problem.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{problem.description}</p>
              <div className="flex items-center gap-2 text-red-500 text-sm font-medium bg-red-50 px-3 py-2 rounded-lg">
                <X className="w-4 h-4" />
                {problem.pain}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual: PDF Lock Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative max-w-md mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-gray-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
              <FileX className="w-8 h-8 text-gray-400" />
              <div>
                <p className="font-bold text-gray-700">문제지_최종.pdf</p>
                <p className="text-sm text-gray-400">수정 불가</p>
              </div>
            </div>
            <div className="space-y-3 opacity-50">
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-4/5" />
              <div className="h-4 bg-gray-200 rounded w-3/5" />
              <div className="h-4 bg-gray-200 rounded w-4/5" />
            </div>
            {/* Lock Overlay */}
            <div className="absolute inset-0 bg-gray-900/5 rounded-2xl flex items-center justify-center">
              <div className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// 섹션 2: 1차 혁명 - 한글문서 제공
const Revolution1Section = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const benefits = [
    { icon: FileText, text: "한글(.hwp) 파일로 제공" },
    { icon: Edit3, text: "자유롭게 편집 가능" },
    { icon: Palette, text: "로고, 디자인 삽입 가능" }
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-bold px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              1차 혁명
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6 leading-tight">
              수학비서는<br/>
              <span className="text-primary">한글문서</span>로 드립니다
            </h2>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              수학비서는 국내 최초로 <strong>한글(.hwp) 파일</strong>을 제공합니다.<br/>
              이제 원하는 대로 수정하고, 편집하고, 우리 학원 스타일로 바꿀 수 있어요.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-accent-green/10 rounded-xl flex items-center justify-center">
                    <benefit.icon className="w-5 h-5 text-accent-green" />
                  </div>
                  <span className="text-gray-800 font-medium text-lg">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Comparison Mini */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <p className="text-gray-400 text-sm mb-1">기존</p>
                  <p className="font-bold text-gray-600">PDF</p>
                  <X className="w-5 h-5 text-red-400 mx-auto mt-2" />
                </div>
                <div className="bg-primary/5 rounded-xl p-4 border-2 border-primary">
                  <p className="text-primary text-sm mb-1">수학비서</p>
                  <p className="font-bold text-primary">HWP</p>
                  <Check className="w-5 h-5 text-accent-green mx-auto mt-2" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/5 to-accent-green/5 rounded-3xl p-8">
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-primary/20">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div className="w-3 h-3 rounded-full bg-accent-green" />
                    <div className="w-3 h-3 rounded-full bg-accent-yellow" />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-primary">문제지.hwp</span>
                  </div>
                  <span className="text-xs bg-accent-green/10 text-accent-green px-2 py-1 rounded-full font-medium">
                    편집 가능
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  {/* Editable line animation */}
                  <motion.div
                    className="flex items-center gap-3"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-4 h-4 border-2 border-primary rounded" />
                    <div className="h-4 bg-primary/20 rounded flex-1" />
                    <Edit3 className="w-4 h-4 text-primary" />
                  </motion.div>
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-4/5" />
                  <div className="h-4 bg-gray-200 rounded w-3/5" />
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded" />
                    <span className="text-xs text-gray-400">우리 학원 로고</span>
                  </div>
                  <span className="text-xs text-primary font-medium">수학비서</span>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="absolute -top-4 -right-4 bg-accent-yellow text-dark font-bold px-4 py-2 rounded-full text-sm shadow-lg"
            >
              국내 최초!
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// 섹션 3: 남은 문제 + 2차 혁명
const Revolution2Section = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const remainingProblems = [
    { icon: Clock, text: "매번 로고 삽입" },
    { icon: RefreshCw, text: "양식 맞추기 반복" },
    { icon: Palette, text: "디자인 통일 어려움" }
  ]

  const solutions = [
    {
      icon: Upload,
      title: "1회 업로드",
      description: "우리 학원 로고와 양식을 한 번만 등록하세요"
    },
    {
      icon: Wand2,
      title: "자동 적용",
      description: "이후 모든 문서에 자동으로 적용됩니다"
    },
    {
      icon: Sparkles,
      title: "영구 사용",
      description: "한 번 구매하면 평생 사용할 수 있어요"
    }
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Part 1: Remaining Problem */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            그런데...
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-6">
            한글 파일을 받아도 결국...<br/>
            <span className="whitespace-nowrap"><span className="text-orange-500">매번 같은 작업</span>의 반복이었어요</span>
          </h2>

          {/* Remaining Problems */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {remainingProblems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full"
              >
                <problem.icon className="w-4 h-4" />
                <span className="font-medium">{problem.text}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-gray-500 italic max-w-xl mx-auto">
            "학원마다 로고도 다르고, 양식도 다른데... 매번 수정하는 게 너무 번거로워요"
          </p>
        </motion.div>

        {/* Arrow Down */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="flex justify-center mb-16"
        >
          <div className="w-px h-16 bg-gradient-to-b from-orange-300 to-primary" />
        </motion.div>

        {/* Part 2: 2차 혁명 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent-green text-white text-sm font-bold px-5 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            2차 혁명
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-6">
            <span className="gradient-text">나만의 틀</span>로 해결했습니다
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            이제 <strong>한 번만 설정</strong>하면,<br/>
            모든 문서가 <strong>처음부터 우리 학원 스타일</strong>로 완성됩니다.
          </p>
        </motion.div>

        {/* Solution Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 + index * 0.15 }}
              className="bg-white rounded-2xl p-6 shadow-lg border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent-green rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <solution.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark mb-2">{solution.title}</h3>
              <p className="text-gray-600 leading-relaxed">{solution.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-3 text-center">
            <div className="p-3 md:p-4 bg-gray-50 font-bold text-gray-600 text-sm md:text-base">비교</div>
            <div className="p-3 md:p-4 bg-gray-100 font-bold text-gray-600 text-sm md:text-base whitespace-nowrap">다른 문제은행</div>
            <div className="p-3 md:p-4 bg-primary font-bold text-white text-sm md:text-base whitespace-nowrap">수학비서 나만의&nbsp;틀</div>
          </div>
          {[
            { label: "템플릿", before: "고정된 양식", after: "1회 구매 → 영구사용" },
            { label: "파일형식", before: "PDF만", after: "내 양식+한글파일" },
            { label: "커스터마이징", before: "불가능", after: "업로드/수정/요청" }
          ].map((row, index) => (
            <div key={index} className="grid grid-cols-3 text-center border-t border-gray-100">
              <div className="p-3 md:p-4 bg-gray-50 font-medium text-gray-700 text-sm md:text-base whitespace-nowrap">{row.label}</div>
              <div className="p-3 md:p-4 flex items-center justify-center gap-1 md:gap-2 text-gray-500 text-sm md:text-base">
                <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span className="whitespace-nowrap">{row.before}</span>
              </div>
              <div className="p-3 md:p-4 flex items-center justify-center gap-1 md:gap-2 text-primary font-medium bg-primary/5 text-sm md:text-base">
                <Check className="w-4 h-4 text-accent-green flex-shrink-0" />
                <span className="whitespace-nowrap">{row.after}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-12"
        >
          <a
            href="#solution"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent-green text-white font-bold px-8 py-4 rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105"
          >
            나만의 틀 자세히 보기
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// 메인 컴포넌트
const RevolutionStory = () => {
  return (
    <>
      <ProblemSection />
      <Revolution1Section />
      <Revolution2Section />
    </>
  )
}

export default RevolutionStory
