import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Database, FileCheck, Award, Building2, Cpu, TrendingUp, CheckCircle } from 'lucide-react'

const AboutMathsecr = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { icon: Users, value: "22,000+", label: "선생님 가입자 수", color: "text-primary" },
    { icon: Database, value: "420만+", label: "문제 DB", color: "text-accent-green" },
    { icon: FileCheck, value: "14.4만+", label: "내신 시험지", color: "text-yellow-500" },
    { icon: TrendingUp, value: "55억+", label: "2025 매출", color: "text-purple-500" }
  ]

  const achievements = [
    { icon: Award, text: "벤처기업 인증 (2021, 2024)" },
    { icon: Building2, text: "이노비즈 인증 (2025)" },
    { icon: Cpu, text: "TIPS R&D 최종 평가 우수" },
    { icon: Award, text: "중소벤처기업부 장관상" },
    { icon: Cpu, text: "NVIDIA Inception 승인" },
    { icon: Award, text: "Google Cloud AI Startups 선정" }
  ]

  const features = [
    "문제 검색 및 편집",
    "유사 문제 추천",
    "PPT 자동 생성",
    "한글 파일 제공",
    "적중률 분석",
    "출처별 문항 검색"
  ]

  return (
    <section ref={ref} className="section-padding bg-gradient-to-b from-dark to-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-white/10 text-white/90 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            수학비서 소개
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-accent-yellow">22,000명</span>의 선생님이
            <br />선택한 <span className="gradient-text">수학 콘텐츠 플랫폼</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            2022년 출시 이후, 전국의 수학 선생님들이 수학비서와 함께하고 있습니다.
            <br />이제 <strong className="text-white">나만의 틀</strong>로 학원 브랜딩까지 완성하세요.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 card-interactive glow-gradient cursor-default"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
              <div className={`text-3xl md:text-4xl font-bold mb-1 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-6">
              실사용 중심의 <span className="text-accent-yellow">문제은행</span>
            </h3>
            <p className="text-white/70 mb-8">
              유사문제, 인덱스 기반 추세 문제, 출처 정리부터 직접 편집 가능한 한글파일과
              발표용 PPT까지 제공하는 원스톱 문제은행입니다.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 p-2 rounded-lg transition-all duration-300 hover:bg-white/10 hover:scale-105 cursor-default group">
                  <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0 transition-all duration-300 group-hover:text-accent-yellow group-hover:drop-shadow-[0_0_8px_rgba(0,208,132,0.8)]" />
                  <span className="text-white/80 group-hover:text-white">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://www.mathsecr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-yellow font-semibold hover:underline"
            >
              수학비서 자세히 알아보기
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>

          {/* Right - Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-accent-yellow" />
                인증 및 수상
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3 transition-all duration-300 hover:bg-white/15 hover:scale-105 cursor-default hover:shadow-[0_0_20px_rgba(255,215,0,0.2)]"
                  >
                    <item.icon className="w-5 h-5 text-white/40" />
                    <span className="text-white/80 text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Company Info */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-xl px-3 py-2">
                    <img
                      src="/logo.png"
                      alt="수학비서"
                      className="h-8 w-auto"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-white">주식회사 포스트매스</p>
                    <p className="text-white/50 text-sm">POSTMATH Co., Ltd. | 임직원 107명</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 bg-primary/20 rounded-full px-6 py-3">
            <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
            <span className="text-white/80">
              이런 <strong className="text-white">수학비서</strong>에서 새롭게 제공하는 서비스가 바로
              <strong className="text-accent-yellow ml-1">나만의 틀</strong>입니다
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutMathsecr
