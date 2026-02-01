# 수학비서 랜딩페이지 에셋 분석

> **분석 대상**: https://www.mathsecr.com/landing/
> **분석 일자**: 2025-01-21
> **참고**: 해당 사이트는 JavaScript SPA로 구현되어 있어 동적 로딩됩니다.

---

## 1. 색상 팔레트

### 주요 색상
| 색상 | HEX 코드 | 용도 |
|------|----------|------|
| Primary Blue | `#2D34FF` | 메인 강조색, 버튼, 링크 |
| Dark Navy | `#05043D` | 다크 배경 섹션 |
| Near Black | `#19191C` | 진한 텍스트 |
| Yellow | `#FFF570` | 강조 배경, 하이라이트 |
| Light Gray | `#F5F5F7` | 섹션 배경 |
| White | `#FFFFFF` | 기본 배경, 텍스트 |

### 현재 프로젝트 매핑
```javascript
// tailwind.config.js 색상 매핑
primary: '#0052FF'      // 수학비서: #2D34FF (약간 다름)
accent-yellow: '#FFD700' // 수학비서: #FFF570 (약간 다름)
dark: '#1A1A1A'         // 수학비서: #19191C (거의 동일)
```

---

## 2. 폰트

### 사용 폰트 목록
| 폰트명 | 스타일 | 용도 |
|--------|--------|------|
| **Pretendard** | Regular, Medium, SemiBold, Bold, Black | 본문, UI 텍스트 |
| **Poppins** | Medium, SemiBold, Bold | 영문 숫자, 강조 |
| **Noto Sans KR** | Medium, Bold, Black | 한글 대체 |
| **Gothic A1** | ExtraBold | 특별 강조 |
| **Gmarket Sans TTF** | Bold | 특수 헤드라인 |

### 폰트 파일 경로 (수학비서 서버)
```
/landing/_woff/v2/GothicA1-ExtraBold_1/
/landing/_woff/v2/Pretendard-*/
/landing/_woff/v2/Poppins-*/
/landing/_woff/v2/NotoSansKR-*/
/landing/_user_fonts/v1/
```

### 현재 프로젝트 설정
```javascript
// tailwind.config.js
fontFamily: {
  sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif']
}
```

---

## 3. 레이아웃 구조

### 반응형 브레이크포인트
| 브레이크포인트 | 용도 |
|---------------|------|
| 320px | 최소 모바일 |
| 600px | 모바일 → 태블릿 |
| 800px | 태블릿 전환점 |
| 1280px | 데스크톱 |
| 1680px | 대형 화면 |

### 섹션 구조
```
┌─────────────────────────────────────┐
│ Header (고정, 40-48px 높이)           │
├─────────────────────────────────────┤
│ Hero Section (648px 높이)            │
│ - 메인 헤드라인                       │
│ - 서브 텍스트                        │
│ - CTA 버튼                          │
├─────────────────────────────────────┤
│ Feature Grid Section                │
│ - 2-6열 그리드                       │
│ - 아이콘 + 텍스트 카드                │
├─────────────────────────────────────┤
│ Dark Section (#05043D 배경)          │
│ - 통계/성과                          │
├─────────────────────────────────────┤
│ Yellow Section (#FFF570 배경)        │
│ - 강조 콘텐츠                        │
├─────────────────────────────────────┤
│ Gallery Section (496-624px)         │
│ - 스크린샷/이미지 그리드              │
├─────────────────────────────────────┤
│ CTA Section                         │
│ - 최종 행동 유도                     │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

---

## 4. UI 컴포넌트 스타일

### 버튼
```css
/* Primary Button */
background: #2D34FF;
color: white;
border-radius: 둥근 모서리;
padding: 적당한 여백;

/* 호버 효과 */
transition: all 0.3s ease;
```

### 카드
```css
border-radius: 7px ~ 124px (다양);
box-shadow: 적용;
background: white 또는 그라데이션;
```

### 아이콘
- 크기: 32×32px ~ 136×136px
- 스타일: 플랫 디자인, 단색 또는 그라데이션

---

## 5. 애니메이션 & 효과

### 적용된 효과
- 회전 기하학 도형 (CSS transform matrix)
- 마퀀 슬라이드 애니메이션
- 스크롤 기반 등장 애니메이션
- 호버 인터랙션 (scale, shadow)
- Viewport 기반 동적 스케일링

### CSS 변수
```css
--viewport-width-scaled: 동적 계산;
```

---

## 6. 예상 이미지 에셋 목록

> **참고**: 실제 URL은 브라우저 개발자 도구 > 네트워크 탭에서 확인 필요

### 예상 에셋 유형
| 유형 | 예상 형식 | 용도 |
|------|----------|------|
| 로고 | PNG/SVG | 헤더, 푸터 |
| 히어로 일러스트 | PNG/SVG | 메인 비주얼 |
| 기능 아이콘 | SVG | 기능 소개 섹션 |
| 스크린샷 | PNG/WebP | 제품 갤러리 |
| 배경 패턴 | SVG/PNG | 장식 요소 |
| 사용자 아바타 | PNG | 후기 섹션 |

---

## 7. 브라우저에서 에셋 추출 방법

### 방법 1: 개발자 도구 사용
1. 브라우저에서 https://www.mathsecr.com/landing/ 접속
2. `F12` 또는 `Cmd+Option+I`로 개발자 도구 열기
3. **Network** 탭 선택
4. 페이지 새로고침 (`Cmd+R`)
5. **Img** 필터 클릭하여 이미지만 표시
6. 각 이미지 우클릭 → "Open in new tab" → 저장

### 방법 2: Elements 탭에서 추출
1. 개발자 도구 → **Elements** 탭
2. 원하는 이미지 요소 선택
3. `src` 또는 `background-image` URL 복사
4. 새 탭에서 열어 저장

### 방법 3: 소스 확인
1. 개발자 도구 → **Sources** 탭
2. 도메인 폴더 확장
3. 이미지 폴더 탐색

---

## 8. 추출 후 정리 구조 제안

```
assets/
├── images/
│   ├── logo/
│   │   ├── mathsecr-logo.png
│   │   └── mathsecr-logo-white.png
│   ├── hero/
│   │   └── hero-illustration.png
│   ├── features/
│   │   ├── feature-search.svg
│   │   ├── feature-edit.svg
│   │   └── ...
│   ├── screenshots/
│   │   ├── screenshot-1.png
│   │   └── ...
│   └── backgrounds/
│       └── pattern.svg
├── icons/
│   └── (lucide-react 사용 중)
└── fonts/
    └── (CDN 사용 - Pretendard)
```

---

## 9. 현재 프로젝트와 수학비서 랜딩 비교

| 항목 | 현재 프로젝트 | 수학비서 랜딩 |
|------|--------------|---------------|
| Primary Color | #0052FF | #2D34FF |
| Accent Color | #FFD700 | #FFF570 |
| Dark Color | #1A1A1A | #19191C, #05043D |
| Font | Pretendard (CDN) | Pretendard + Poppins + 기타 |
| Animation | Framer Motion | CSS 기반 |
| Icon | Lucide React | 커스텀 SVG |
| Build Tool | Vite | 알 수 없음 |

---

## 10. 권장 작업

### 색상 통일
```javascript
// tailwind.config.js 업데이트 고려
colors: {
  primary: {
    DEFAULT: '#2D34FF',  // 수학비서 색상으로 변경
    dark: '#1A1FCC',
    light: '#5A5FFF',
  },
  accent: {
    yellow: '#FFF570',   // 수학비서 색상으로 변경
    green: '#00D084',
  },
  dark: '#19191C',
}
```

### 폰트 추가
```html
<!-- index.html에 Poppins 추가 -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">
```

---

*이 문서는 웹 분석을 기반으로 작성되었습니다. 정확한 에셋은 브라우저 개발자 도구를 통해 직접 확인해주세요.*
