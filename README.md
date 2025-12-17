# 카메라샵 - 디지털 카메라 및 액세서리 쇼핑몰

Next.js, TypeScript, Tailwind CSS를 사용하여 구축한 현대적인 이커머스 웹사이트입니다.

## 주요 기능

- 🛍️ 제품 목록 및 상세 페이지
- 🛒 장바구니 기능 (로컬 스토리지 저장)
- 📱 반응형 디자인
- 🎨 현대적이고 아름다운 UI/UX
- 🔍 카테고리별 제품 필터링
- ⭐ 제품 평점 및 리뷰 표시
- 🧩 백엔드 API (Next.js Route Handlers)
  - `GET /api/products` (category 쿼리로 필터 가능)
  - `GET /api/products/[id]`

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **React Icons** - 아이콘

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
├── app/
│   ├── cart/          # 장바구니 페이지
│   ├── products/      # 제품 목록 및 상세 페이지
│   ├── api/           # 백엔드 API (Route Handlers)
│   ├── layout.tsx     # 루트 레이아웃
│   ├── page.tsx       # 홈 페이지
│   └── globals.css    # 전역 스타일
├── components/         # 재사용 가능한 컴포넌트
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ProductCard.tsx
├── context/           # React Context
│   └── CartContext.tsx
├── data/              # 제품 데이터
│   └── products.ts
└── types/             # TypeScript 타입 정의
    └── product.ts
```

## 기능 설명

### 제품 카테고리
- 카메라
- 렌즈
- 액세서리

### 장바구니
- 제품 추가/제거
- 수량 조절
- 로컬 스토리지에 자동 저장
- 총 금액 계산

## 라이선스

MIT

