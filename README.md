# 🏥 PTSD 심리치료 지원 앱

외상 후 스트레스 장애(PTSD)로 인해 일상에 어려움을 겪는 사람들을 위한 **통합 치료 지원 플랫폼**입니다.

## 🎯 프로젝트 목표

기존의 정신건강 앱들은 대부분 조언이나 알림만 제공하는 것과 달리, 이 앱은:
- ✅ **구체적인 행동 방안** 제시
- ✅ **단계별 노출 치료** (계층적 미션 시스템)
- ✅ **난이도 기반 진행** 시스템
- ✅ **긍정적 피드백** 및 보상
- ✅ **즉시 안정화 기법** (SOS 그라운딩)

더 직접적이고 능동적인 치료 활동을 유도합니다.

---

## 📱 주요 기능

### 1️⃣ **자가 진단 (체크인)**
PTSD 상황을 스스로 진단하고 기록합니다:
- 🔴 **트리거 식별**: 시각, 청각, 장소, 상황 등 증상 유발 요소 선택
- 🟡 **회피 행동 기록**: "사람이 많은 곳을 피한다" 등 구체적 행동 서술
- 🔵 **반응 연결**: 신체 반응(심박수 증가, 공포) 함께 기록하여 객관적 인지 유도

### 2️⃣ **목표 설정 & SUDS 추적**
- 🎯 **위계 기반 목표**: 최종 목표 → 세부 하위 목표로 단계적 분해
  - 예: 대중교통 이용 → 정류장에 5분 서있기 → 버스 한 정거장 타기 → 목적지 도착
- 📊 **SUDS 척도**: 0~100점의 주관적 불안도 기록으로 진행도 측정

### 3️⃣ **일일 미션 (단계별 노출 치료)**
- ⚔️ **퀘스트 형식**: 하위 목표를 일일 미션으로 제공
- 🏆 **보상 시스템**: 완료 시 배지, 포인트, 긍정적 피드백 제공
- 🎲 **난이도 조절**: 쉬움 → 중간 → 어려움으로 점진적 난이도 증가
- 💬 **넛지 알림**: "날씨가 좋네요. 버스정류장까지 3분만 걸어볼까요?"
  - 미션을 명령이 아닌 부드러운 권유로 표현

### 4️⃣ **캘린더 & 기록**
- 📅 **월간 진행도**: 완료 여부를 캘린더로 시각화
- 📈 **통계 대시보드**: 완료율, 평균 SUDS, 연속 달성일, 뱃지 현황
- 💾 **데이터 내보내기**: 치료사와 공유 가능

### 5️⃣ **SOS 그라운딩 기법** (항상 접근 가능)
긴급 상황에서 즉시 안정화:
- 💨 **호흡 운동**: 4-7-8 호흡, 상자 호흡법
- 👁️ **감각 기법**: 5-4-3-2-1 감각 활성화
- 📞 **긴급 연락처**: 1393, 1577-0199 (한국 정신건강 위기상담)
- 🛡️ **안전 계획**: 개인 맞춤 안전 계획 수립

---

## 🚀 시작하기

### 설치

```bash
# 프로젝트 디렉토리로 이동
cd ptsd-therapy-app

# 의존성 설치
npm install

# 개발 서버 시작
npm run dev
```

브라우저에서 `http://localhost:5174`로 접속하면 됩니다.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 미리보기
npm run preview
```

---

## 📁 프로젝트 구조

```
src/
├── components/
│   ├── GroundingButton.tsx      # SOS 그라운딩 모달
│   └── GroundingButton.css
├── pages/
│   ├── Dashboard.tsx             # 홈 대시보드
│   ├── CheckIn.tsx               # 자가 진단 체크인
│   ├── Missions.tsx              # 일일 미션
│   ├── Calendar.tsx              # 기록 & 통계
│   └── *.css                     # 각 페이지 스타일
├── types/
│   └── index.ts                  # TypeScript 타입 정의
├── styles/
│   └── global.css                # 글로벌 스타일 & CSS 변수
├── hooks/                        # (향후 추가)
├── App.tsx                       # 메인 앱 컴포넌트 (페이지 라우팅)
└── main.tsx                      # 엔트리 포인트
```

---

## 🎨 UI/UX 특징

### 색상 체계
- **보라색 (#5b21b6)**: PTSD 치유와 희망
- **파란색 (#0ea5e9)**: 신뢰와 안정감
- **초록색 (#10b981)**: 성공과 달성감
- **주황색 (#f59e0b)**: 주의 및 아젠다
- **빨강 (#ef4444)**: 긴급 상황 (SOS)

### 반응성 디자인
- 📱 모바일 중심 UI (480px 기준)
- 🖥️ 데스크톱 호환성
- ♿ 접근성 고려 (충분한 터치 영역, 명확한 대비)

### 사용자 경험
- ✨ 부드러운 애니메이션과 전환
- 🎯 명확한 시각 계층구조
- 💬 따뜻하고 격려적인 톤
- 🏆 동기 부여를 위한 시각적 피드백

---

## 📊 핵심 컴포넌트

### 홈 대시보드 (Dashboard)
현재 상태를 한눈에 파악:
- 현재 SUDS 점수 (불안도)
- 오늘의 미션 상태
- 주간 진행도 바
- 보상 포인트 및 연속 달성일

### 자가 진단 (CheckIn)
4단계 시스템으로 자신의 상태 기록:
1. 트리거 식별
2. 회피 행동 선택
3. 신체 반응 기록
4. 요약 및 메모

### 미션 (Missions)
계층적 노출 치료:
- 상태별 필터링 (완료/진행중/대기)
- 난이도별 필터링
- 넛지 문구로 부드러운 권유
- 인라인 완료/포기 기능

### 캘린더 (Calendar)
진행도 시각화:
- 월간 캘린더 뷰
- 완료/부분완료 표시
- 통계 카드 (완료율, 연속일, SUDS)
- 월간 기록 다운로드

### SOS 그라운딩
긴급상황 대응:
- 고정된 빨간 버튼 (항상 접근 가능)
- 호흡 운동, 감각 기법, 긴급 연락처 탭
- 모달 형식으로 전체 화면 차단

---

## 🛠 기술 스택

- **React 19**: UI 프레임워크
- **TypeScript**: 타입 안정성
- **Vite**: 고속 빌드 도구
- **CSS3**: 반응형 디자인 & 애니메이션
- **Lucide React**: 아이콘 라이브러리
- **date-fns**: 날짜 처리

---

## 📋 향후 추가 기능

- [ ] 데이터 베이스 연동 (Firebase/Supabase)
- [ ] 사용자 인증 시스템
- [ ] 클라우드 동기화
- [ ] 치료사 대시보드 (환자 모니터링)
- [ ] 생활 습관 추적 (수면, 운동 등)
- [ ] AI 기반 피드백
- [ ] 음성/영상 명상 가이드
- [ ] 커뮤니티 기능

---

## 💡 설계 철학

### 1. 비침습성 (Non-invasive)
"치료"가 아닌 "조력"으로 표현하고, 강요하기보다 권유합니다.

### 2. 점진성 (Gradualness)
작은 성공부터 시작해서 자신감을 키워갑니다.

### 3. 투명성 (Transparency)
자신의 진행도를 명확히 볼 수 있게 합니다.

### 4. 안전성 (Safety)
언제든 도움을 받을 수 있는 SOS 버튼을 우선시합니다.

---

## 📞 문의 및 피드백

이 프로젝트는 PTSD 환자들을 위한 치료 지원 도구입니다. 
정신건강 전문가의 개입이 필요한 경우 아래 연락처를 사용하세요:

- 🆘 **정신건강 위기상담**: 1393, 1577-0199 (한국)
- 🏥 **자살 예방 전화**: 1393

---

## 📄 라이선스

MIT License

---

**버전**: 0.1.0 (프로토타입)  
**마지막 업데이트**: 2026년 4월 13일

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
