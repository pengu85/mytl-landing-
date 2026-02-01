import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, FileText, FileX, Check, X, Sparkles, ChevronDown, ImageIcon } from 'lucide-react'

const Hero = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const steps = [
    {
      id: 0,
      badge: "기존 문제은행",
      title: "PDF만 제공",
      subtitle: "편집이 안 돼요",
      description: "대부분의 문제은행은 PDF로만 제공합니다.\n수정하려면 처음부터 다시 만들어야 해요.",
      color: "from-gray-600 to-gray-800",
      accentColor: "bg-gray-500",
      textColor: "text-gray-400",
      problems: ["수정 불가", "재편집 필요", "시간 낭비"],
      icon: FileX
    },
    {
      id: 1,
      badge: "수학비서의 차별점",
      title: "한글문서 제공",
      subtitle: "편집이 가능해요!",
      description: "수학비서는 한글(.hwp) 파일로 제공합니다.\n직접 수정하고 편집할 수 있어요.",
      color: "from-primary to-blue-600",
      accentColor: "bg-primary",
      textColor: "text-primary",
      benefits: ["편집 가능", "자유로운 수정", "시간 절약"],
      icon: FileText
    },
    {
      id: 2,
      badge: "그런데...",
      title: "매번 수정해야 했죠",
      subtitle: "학원마다 양식이 다르니까",
      description: "한글 파일을 받아도 결국 우리 학원 로고 넣고,\n양식 맞추고... 매번 같은 작업의 반복이었어요.",
      color: "from-orange-500 to-red-500",
      accentColor: "bg-orange-500",
      textColor: "text-orange-500",
      problems: ["로고 삽입", "양식 수정", "반복 작업"],
      icon: FileText
    },
    {
      id: 3,
      badge: "이제는 다릅니다",
      title: "나만의 틀",
      subtitle: "한 번 등록하면, 영원히 내 학원 스타일",
      description: "이제 클릭 한 번이면 처음부터\n내 학원 디자인으로 완성됩니다.",
      color: "from-primary via-accent-green to-primary",
      accentColor: "bg-accent-yellow",
      textColor: "text-accent-yellow",
      benefits: ["자동 적용", "일관된 브랜딩", "시간 절약"],
      icon: Sparkles,
      isFinal: true
    }
  ]

  // Auto-play animation
  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [isAutoPlaying, steps.length])

  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId)
    setIsAutoPlaying(false)
    // Resume auto-play after 10 seconds of inactivity
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const currentStepData = steps[currentStep]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${currentStepData.color} transition-all duration-1000`}
        initial={false}
        animate={{ opacity: 1 }}
      />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-yellow/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32">
        {/* Step Indicator */}
        <motion.div
          className="flex justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => handleStepClick(index)}
              className={`relative group transition-all duration-300 ${
                currentStep === index ? 'scale-110' : 'hover:scale-105'
              }`}
            >
              <div className={`w-3 h-3 rounded-full transition-all duration-500 ${
                currentStep === index
                  ? `${currentStepData.accentColor} shadow-lg shadow-white/30`
                  : currentStep > index
                    ? 'bg-white/60'
                    : 'bg-white/30'
              }`} />
              {currentStep === index && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-white/30"
                  initial={{ scale: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
              {/* Tooltip */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                <span className="text-xs text-white font-medium bg-black/60 px-2 py-1 rounded shadow-lg">
                  {step.badge}
                </span>
              </div>
            </button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5 }}
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className={`inline-flex items-center gap-2 ${currentStepData.accentColor} backdrop-blur-sm rounded-full px-4 py-2 mb-6`}
                >
                  <currentStepData.icon className={`w-4 h-4 ${currentStepData.isFinal ? 'text-dark' : 'text-white'}`} />
                  <span className={`text-sm font-bold ${currentStepData.isFinal ? 'text-dark' : 'text-white'}`}>
                    {currentStepData.badge}
                  </span>
                </motion.div>

                {/* Headline */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                  <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className={currentStepData.isFinal ? 'text-accent-yellow drop-shadow-[0_2px_8px_rgba(255,215,0,0.5)]' : ''}
                  >
                    {currentStepData.title}
                  </motion.span>
                </h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-white font-semibold mb-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                >
                  {currentStepData.subtitle}
                </motion.p>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-white/95 mb-8 whitespace-pre-line max-w-lg mx-auto lg:mx-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)] leading-relaxed"
                >
                  {currentStepData.description}
                </motion.p>

                {/* Problems or Benefits Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
                >
                  {currentStepData.problems?.map((problem, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="inline-flex items-center gap-2 bg-red-500/30 text-white px-4 py-2 rounded-full text-sm font-semibold border border-red-400/50 shadow-lg"
                    >
                      <X className="w-4 h-4 text-red-300" />
                      {problem}
                    </motion.span>
                  ))}
                  {currentStepData.benefits?.map((benefit, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
                        currentStepData.isFinal
                          ? 'bg-accent-yellow/30 text-white border border-accent-yellow/50'
                          : 'bg-accent-green/30 text-white border border-accent-green/50'
                      }`}
                    >
                      <Check className={`w-4 h-4 ${currentStepData.isFinal ? 'text-accent-yellow' : 'text-accent-green'}`} />
                      {benefit}
                    </motion.span>
                  ))}
                </motion.div>

                {/* CTA Buttons - Only show on final step */}
                {currentStepData.isFinal && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  >
                    <motion.a
                      href="#cta"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-accent inline-flex items-center justify-center gap-2 text-base glow-yellow"
                    >
                      지금 사전신청하기
                      <ArrowRight className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      href="#solution"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 text-white font-semibold py-3 px-8 rounded-full border-2 border-white/30 hover:bg-white/10 transition-all hover:border-white"
                    >
                      자세히 알아보기
                    </motion.a>
                  </motion.div>
                )}

                {/* Navigation Hint - Show when not on final step */}
                {!currentStepData.isFinal && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => handleStepClick(currentStep + 1)}
                    className="inline-flex items-center gap-2 text-white hover:text-accent-yellow transition-colors group font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                  >
                    <span className="text-sm">다음 단계 보기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Visual/Mockup Area */}
          <div className="relative hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Document Mockup */}
                <div className={`relative mx-auto w-80 transition-all duration-500 ${
                  currentStepData.isFinal ? 'transform hover:scale-105' : ''
                }`}>
                  {/* Main Document */}
                  <motion.div
                    className={`bg-white rounded-2xl shadow-2xl p-6 ${
                      currentStepData.isFinal ? 'ring-4 ring-accent-yellow/50' : ''
                    }`}
                    animate={currentStepData.isFinal ? {
                      boxShadow: [
                        '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        '0 25px 50px -12px rgba(255, 215, 0, 0.3)',
                        '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                      ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {/* Document Header */}
                    <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
                      <div className="flex gap-1.5">
                        <div className={`w-3 h-3 rounded-full ${
                          currentStep === 0 ? 'bg-gray-400' :
                          currentStep === 2 ? 'bg-orange-400' :
                          currentStep === 3 ? 'bg-accent-green' : 'bg-primary'
                        }`} />
                        <div className="w-3 h-3 rounded-full bg-gray-300" />
                        <div className="w-3 h-3 rounded-full bg-gray-300" />
                      </div>
                      <div className="flex-1 text-center">
                        <span className={`text-xs font-medium ${
                          currentStep === 0 ? 'text-gray-500' :
                          currentStep === 2 ? 'text-orange-500' :
                          currentStep === 3 ? 'text-primary' : 'text-primary'
                        }`}>
                          {currentStep === 0 ? '문제지.pdf' :
                           currentStep === 1 ? '문제지.hwp' :
                           currentStep === 2 ? '문제지_수정중.hwp' :
                           '우리학원_문제지.hwp'}
                        </span>
                      </div>
                    </div>

                    {/* Document Content Area */}
                    <div className="aspect-[3/4] border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-6 relative overflow-hidden">
                      {currentStepData.isFinal ? (
                        // 나만의 틀 - Placeholder for custom image
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-accent-green/5 rounded-lg">
                          {/* Placeholder Icon */}
                          <motion.div
                            animate={{
                              scale: [1, 1.05, 1],
                              rotate: [0, 2, -2, 0]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="w-20 h-20 bg-gradient-to-br from-primary to-accent-green rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                          >
                            <ImageIcon className="w-10 h-10 text-white" />
                          </motion.div>

                          <p className="text-primary font-bold text-lg mb-1">나만의 틀</p>
                          <p className="text-gray-500 text-sm text-center mb-4">
                            우리 학원 로고 & 디자인
                          </p>

                          {/* Placeholder Badge */}
                          <div className="absolute top-3 right-3 bg-accent-yellow text-dark text-xs font-bold px-2 py-1 rounded-full">
                            PREVIEW
                          </div>

                          {/* Sample lines */}
                          <div className="w-full space-y-2 mt-4">
                            <div className="h-2 bg-gray-200 rounded w-full" />
                            <div className="h-2 bg-gray-200 rounded w-4/5" />
                            <div className="h-2 bg-gray-200 rounded w-3/5" />
                          </div>

                          {/* Footer placeholder */}
                          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                            <div className="w-16 h-4 bg-gray-200 rounded" />
                            <div className="w-12 h-4 bg-primary/20 rounded" />
                          </div>
                        </div>
                      ) : currentStep === 0 ? (
                        // PDF - 편집 불가
                        <div className="text-center">
                          <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <FileX className="w-8 h-8 text-gray-400" />
                          </div>
                          <p className="text-gray-500 font-medium mb-2">PDF 문서</p>
                          <div className="flex items-center justify-center gap-1 text-red-500 text-sm">
                            <X className="w-4 h-4" />
                            <span>편집 불가</span>
                          </div>
                          {/* Locked overlay effect */}
                          <div className="absolute inset-0 bg-gray-100/50 flex items-center justify-center">
                            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                              <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      ) : currentStep === 1 ? (
                        // 한글 문서 - 편집 가능
                        <div className="text-center w-full">
                          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-primary" />
                          </div>
                          <p className="text-primary font-medium mb-2">한글 문서</p>
                          <div className="flex items-center justify-center gap-1 text-accent-green text-sm mb-4">
                            <Check className="w-4 h-4" />
                            <span>편집 가능!</span>
                          </div>
                          {/* Editable content lines */}
                          <div className="space-y-2">
                            <motion.div
                              className="h-3 bg-primary/20 rounded"
                              animate={{ width: ['60%', '80%', '60%'] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                            <div className="h-3 bg-gray-200 rounded w-full" />
                            <div className="h-3 bg-gray-200 rounded w-4/5" />
                          </div>
                        </div>
                      ) : (
                        // 수정 중 - 반복 작업
                        <div className="text-center w-full">
                          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-orange-500" />
                          </div>
                          <p className="text-orange-600 font-medium mb-2">수정 중...</p>

                          {/* Repetitive task visualization */}
                          <div className="space-y-3 text-left">
                            <motion.div
                              className="flex items-center gap-2"
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <div className="w-4 h-4 border-2 border-orange-400 rounded" />
                              <span className="text-xs text-gray-600">로고 삽입하기</span>
                            </motion.div>
                            <motion.div
                              className="flex items-center gap-2"
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                            >
                              <div className="w-4 h-4 border-2 border-orange-400 rounded" />
                              <span className="text-xs text-gray-600">양식 맞추기</span>
                            </motion.div>
                            <motion.div
                              className="flex items-center gap-2"
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                            >
                              <div className="w-4 h-4 border-2 border-orange-400 rounded" />
                              <span className="text-xs text-gray-600">폰트 변경하기</span>
                            </motion.div>
                          </div>

                          {/* Frustration indicator */}
                          <motion.p
                            className="text-orange-500 text-sm mt-4 font-medium"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            매번 같은 작업...
                          </motion.p>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Floating elements for final step */}
                  {currentStepData.isFinal && (
                    <>
                      <motion.div
                        initial={{ opacity: 0, x: 50, y: -50 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="absolute -top-4 -right-4 bg-accent-yellow text-dark font-bold px-4 py-2 rounded-full text-sm shadow-lg"
                      >
                        클릭 한 번!
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -50, y: 50 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="absolute -bottom-4 -left-4 bg-accent-green text-white font-bold px-4 py-2 rounded-full text-sm shadow-lg"
                      >
                        평생 사용
                      </motion.div>
                    </>
                  )}
                </div>

                {/* Step comparison arrow */}
                {currentStep < 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -right-8 top-1/2 -translate-y-1/2"
                  >
                    <button
                      onClick={() => handleStepClick(currentStep + 1)}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all group"
                    >
                      <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Trust Indicators - Only show on final step */}
        <AnimatePresence>
          {currentStepData.isFinal && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.7 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-8 text-white text-sm font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>22,000+ 가입자</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>420만+ 문제 DB</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>3월 오픈 예정</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
          <span className="text-xs font-medium">스크롤하여 더 알아보기</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
