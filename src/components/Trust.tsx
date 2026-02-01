import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Database, FileCheck, Award, Building2, Cpu } from 'lucide-react'

// Custom hook for counting animation
const useCountUp = (end: number, duration: number = 2000, isInView: boolean) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const startValue = 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(startValue + (end - startValue) * easeOutQuart))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [end, duration, isInView])

  return count
}

const Trust = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    {
      icon: Users,
      value: 22000,
      suffix: "+",
      label: "가입자 수",
      description: "전국의 수학 선생님들이 사용 중"
    },
    {
      icon: Database,
      value: 420,
      suffix: "만+",
      label: "문제 DB",
      description: "국내 최대 수학 문제 데이터베이스"
    },
    {
      icon: FileCheck,
      value: 14.4,
      suffix: "만+",
      label: "내신 시험지",
      description: "누적 내신 시험지 보유량"
    }
  ]

  const badges = [
    { icon: Award, name: "벤처기업 인증" },
    { icon: Building2, name: "이노비즈 인증" },
    { icon: Cpu, name: "TIPS R&D 최종 평가 우수" },
    { icon: Award, name: "NVIDIA Inception" },
    { icon: Cpu, name: "Google Cloud AI Startups" }
  ]

  const stat1 = useCountUp(stats[0].value, 2000, isInView)
  const stat2 = useCountUp(stats[1].value, 2000, isInView)
  const stat3 = useCountUp(Math.floor(stats[2].value * 10), 2000, isInView)

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            신뢰할 수 있는 파트너
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            <span className="gradient-text">수학비서</span>가 직접 만들어 드립니다
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            검증된 기술력과 노하우로 선생님의 나만의 틀을 완성해 드립니다.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {/* Stat 1 */}
          <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              {stat1.toLocaleString()}<span className="text-3xl">{stats[0].suffix}</span>
            </div>
            <div className="text-lg font-semibold text-dark mb-1">{stats[0].label}</div>
            <p className="text-gray-500 text-sm">{stats[0].description}</p>
          </div>

          {/* Stat 2 */}
          <div className="text-center p-8 bg-gradient-to-br from-accent-green/5 to-accent-green/10 rounded-3xl">
            <div className="w-16 h-16 bg-accent-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Database className="w-8 h-8 text-accent-green" />
            </div>
            <div className="text-4xl md:text-5xl font-bold text-accent-green mb-2">
              {stat2.toLocaleString()}<span className="text-3xl">{stats[1].suffix}</span>
            </div>
            <div className="text-lg font-semibold text-dark mb-1">{stats[1].label}</div>
            <p className="text-gray-500 text-sm">{stats[1].description}</p>
          </div>

          {/* Stat 3 */}
          <div className="text-center p-8 bg-gradient-to-br from-accent-yellow/5 to-accent-yellow/10 rounded-3xl">
            <div className="w-16 h-16 bg-accent-yellow/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileCheck className="w-8 h-8 text-yellow-600" />
            </div>
            <div className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2">
              {(stat3 / 10).toFixed(1)}<span className="text-3xl">{stats[2].suffix}</span>
            </div>
            <div className="text-lg font-semibold text-dark mb-1">{stats[2].label}</div>
            <p className="text-gray-500 text-sm">{stats[2].description}</p>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-100 rounded-full px-6 py-3"
            >
              <badge.icon className="w-5 h-5 text-gray-500" />
              <span className="text-gray-700 font-medium">{badge.name}</span>
            </div>
          ))}
        </motion.div>

        {/* Trust Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500">
            수학비서 개발팀이 직접 등록해 드립니다. 안심하고 맡겨주세요.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Trust
