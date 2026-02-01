import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const faqs = [
    {
      question: "나만의 틀은 어떤 서비스인가요?",
      answer: "나만의 틀은 선생님이 원하는 디자인으로 PPT, 분석지, 문제지를 수학비서에서 바로 생성할 수 있게 해주는 서비스입니다. 한 번 등록해두면 클릭 한 번으로 우리 학원만의 포맷으로 자료를 만들 수 있습니다."
    },
    {
      question: "등록 후 수정이 가능한가요?",
      answer: "등록 완료 후에는 기본적인 수정은 가능하지만, 대폭적인 디자인 변경은 추가 비용이 발생할 수 있습니다. '디자인 맡기기' 옵션을 선택하시면 등록 전까지 무한 수정이 가능합니다."
    },
    {
      question: "어떤 디자인 파일 형식을 보내야 하나요?",
      answer: "AI, PSD, PDF 등 편집 가능한 파일이면 됩니다. 파일이 없으시다면 '디자인 맡기기' 옵션을 선택하시면 저희 디자인팀에서 직접 제작해 드립니다."
    },
    {
      question: "작업 기간은 얼마나 걸리나요?",
      answer: "'템플릿 수정'과 '나만의 틀 등록'은 2-3일 내 완료됩니다. '디자인 맡기기'는 디자인 협의 및 수정 과정이 포함되어 약 1-2주 정도 소요될 수 있습니다."
    },
    {
      question: "사전신청비 5만원은 어떻게 되나요?",
      answer: "사전신청비 5만원은 오픈 후 실제 결제 시 전액 환불됩니다. 단, 사전신청 후 취소 시에는 취소 방지 정책에 따라 3만원만 환불됩니다."
    },
    {
      question: "포인트로도 결제할 수 있나요?",
      answer: "네, 수학비서 포인트로 결제 가능합니다. 15만/30만/70만 포인트로 각 옵션을 이용하실 수 있습니다."
    },
    {
      question: "템플릿 수정의 단점은 무엇인가요?",
      answer: "템플릿 수정은 수학비서에서 제공하는 기본 템플릿을 바탕으로 로고와 색상만 변경하는 방식입니다. 따라서 다른 학원에서도 비슷한 디자인의 자료가 나올 수 있습니다. 차별화된 디자인을 원하시면 '디자인 맡기기'를 추천드립니다."
    }
  ]

  return (
    <section ref={ref} id="faq" className="section-padding bg-light">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            자주 묻는 질문
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark mb-4">
            궁금한 점이 있으신가요?
          </h2>
          <p className="text-gray-600 text-lg">
            나만의 틀 서비스에 대해 자주 묻는 질문들을 모았습니다.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 glow-blue"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-primary/5 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    openIndex === index ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    <MessageCircleQuestion className="w-5 h-5" />
                  </div>
                  <span className={`font-semibold transition-colors ${
                    openIndex === index ? 'text-primary' : 'text-dark'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className={`w-5 h-5 transition-colors ${
                    openIndex === index ? 'text-primary' : 'text-gray-400'
                  }`} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pl-20">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">
            더 궁금한 점이 있으신가요?
          </p>
          <a
            href="mailto:contact@postmath.co.kr"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            contact@postmath.co.kr로 문의하기
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
