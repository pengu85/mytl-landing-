import { Mail, Phone, Globe, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white rounded-xl px-4 py-2">
                <img
                  src="/logo.png"
                  alt="수학비서"
                  className="h-8 w-auto"
                />
              </div>
            </div>
            <p className="text-white/60 mb-6 max-w-md">
              선생님의 문제를 해결하는 것이 교육의 문제를 해결하는 것입니다.
              AI 기반 수학 교육 콘텐츠 플랫폼, 수학비서입니다.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.49.5.09.682-.218.682-.485 0-.236-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .269.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">바로가기</h4>
            <ul className="space-y-3">
              <li>
                <a href="#solution" className="text-white/60 hover:text-white transition-colors">서비스 소개</a>
              </li>
              <li>
                <a href="#pricing" className="text-white/60 hover:text-white transition-colors">가격 안내</a>
              </li>
              <li>
                <a href="#earlybird" className="text-white/60 hover:text-white transition-colors">사전신청 혜택</a>
              </li>
              <li>
                <a href="#faq" className="text-white/60 hover:text-white transition-colors">자주 묻는 질문</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">연락처</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://www.mathsecr.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Globe className="w-4 h-4" />
                  www.mathsecr.com
                </a>
              </li>
              <li>
                <a href="mailto:contact@postmath.co.kr" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  contact@postmath.co.kr
                </a>
              </li>
              <li>
                <a href="tel:02-6326-5535" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  02-6326-5535
                </a>
              </li>
              <li>
                <span className="flex items-start gap-3 text-white/60">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  서울특별시 구로구 디지털로 272<br />
                  한신아이티타워 1001~1002호
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            &copy; 2024 주식회사 포스트매스 Postmath Co., Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
