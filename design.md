---
name: Ocean Camping Commerce
description: 쿠팡의 빠른 탐색과 구매 전환 구조를 오션캠핑의 자연스럽고 따뜻한 브랜드 감성으로 재해석한 모바일 우선 커머스 디자인 시스템
sourceReference:
  name: Coupang
  url: https://www.coupang.com/
  observedAt: 2026-08-21
  usage: 구조와 상호작용 원칙만 참고하며 로고, 이미지, 문구 및 고유 브랜드 자산은 복제하지 않는다.
colors:
  brand:
    primary: "#245C3A"
    primaryHover: "#1C492E"
    primarySoft: "#E8F2EB"
    secondary: "#B06F3C"
    accent: "#E8A23A"
  commerce:
    price: "#C92A18"
    delivery: "#1677C8"
    success: "#2F7D4A"
    warning: "#C97916"
  neutral:
    ink: "#212B36"
    strong: "#333333"
    body: "#555555"
    muted: "#767676"
    subtle: "#888888"
    border: "#D9DEE3"
    divider: "#ECEFF1"
    surface: "#FFFFFF"
    canvas: "#F7F8F6"
  state:
    focus: "#1677C8"
    disabledBg: "#ECEFF1"
    disabledText: "#9AA3AA"
typography:
  fontFamily:
    sans: '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", Arial, sans-serif'
  display:
    fontSize: 32px
    lineHeight: 42px
    fontWeight: 700
  heading1:
    fontSize: 28px
    lineHeight: 38px
    fontWeight: 700
  heading2:
    fontSize: 24px
    lineHeight: 33px
    fontWeight: 700
  heading3:
    fontSize: 20px
    lineHeight: 30px
    fontWeight: 600
  bodyLarge:
    fontSize: 16px
    lineHeight: 24px
    fontWeight: 400
  body:
    fontSize: 14px
    lineHeight: 21px
    fontWeight: 400
  label:
    fontSize: 12px
    lineHeight: 18px
    fontWeight: 500
  caption:
    fontSize: 11px
    lineHeight: 16px
    fontWeight: 400
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
rounded:
  none: 0px
  xs: 3px
  sm: 6px
  md: 10px
  lg: 16px
  pill: 999px
  circle: 50%
shadows:
  header: "0 1px 0 rgba(33, 43, 54, 0.10)"
  card: "0 2px 10px rgba(33, 43, 54, 0.08)"
  floating: "0 8px 24px rgba(33, 43, 54, 0.16)"
breakpoints:
  mobile: 0px
  tablet: 768px
  desktop: 1024px
  wide: 1280px
layout:
  contentMaxWidth: 1068px
  desktopGutter: 24px
  mobileGutter: 16px
  sectionGapMobile: 32px
  sectionGapDesktop: 48px
  productGridGapMobile: 12px
  productGridGapDesktop: 16px
  tapTargetMin: 44px
motion:
  feedback: 120ms
  content: 220ms
  easing: "cubic-bezier(0.2, 0, 0, 1)"
zIndex:
  base: 0
  stickyHeader: 100
  floatingCart: 200
  dropdown: 300
  modal: 500
components:
  searchField:
    heightMobile: 44px
    heightDesktop: 46px
    borderWidth: 2px
    borderColor: "{colors.brand.primary}"
    rounded: "{rounded.sm}"
  primaryButton:
    minHeight: 48px
    backgroundColor: "{colors.brand.primary}"
    textColor: "{colors.neutral.surface}"
    rounded: "{rounded.sm}"
  productCard:
    imageRatio: "1 / 1"
    backgroundColor: "{colors.neutral.surface}"
    rounded: "{rounded.md}"
  badge:
    minHeight: 20px
    rounded: "{rounded.xs}"
---

# Ocean Camping Commerce Design System

## Overview

이 문서는 코딩 에이전트와 디자이너가 오션캠핑 쇼핑몰을 일관되게 구현하기 위한 단일 디자인 기준이다. 참고 사이트인 쿠팡에서 확인한 핵심은 화려한 장식이 아니라 검색 중심의 헤더, 반복 가능한 상품 모듈, 배송·가격 정보의 강한 위계, 촘촘한 탐색 진입점이다. 오션캠핑은 이 전환 구조를 유지하되 초록 숲, 따뜻한 목재, 휴식의 정서를 더한다.

디자인의 목표는 “차박 초보가 무엇을 사야 하는지 빠르게 이해하고 안심해서 구매하는 것”이다. 사용자는 첫 화면에서 검색, 차박 유형 선택, 추천 세트, 배송 약속, 실제 후기와 운영 주체를 바로 확인할 수 있어야 한다. 모든 정보는 구매 결정을 돕는 순서로 배치하며, 감성 이미지는 정보를 가리거나 읽는 속도를 늦추지 않는다.

구현 시 쿠팡의 로고, 다색 워드마크, 로켓 명칭, 상품 이미지, 광고 소재, 문구 또는 픽셀 단위 레이아웃을 복제하지 않는다. 참고하는 것은 커머스 정보 설계와 행동 우선순위뿐이다.

## Colors

| 역할 | 토큰 | 값 | 사용 |
|---|---|---:|---|
| 핵심 브랜드 | `{colors.brand.primary}` | `#245C3A` | 로고 텍스트, 핵심 CTA, 검색 테두리, 선택 상태 |
| 브랜드 호버 | `{colors.brand.primaryHover}` | `#1C492E` | 버튼 hover/pressed |
| 옅은 브랜드 면 | `{colors.brand.primarySoft}` | `#E8F2EB` | 추천 배지, 안내 패널, 선택 카드 |
| 따뜻한 보조색 | `{colors.brand.secondary}` | `#B06F3C` | 우드 감성, 에디토리얼 포인트 |
| 프로모션 포인트 | `{colors.brand.accent}` | `#E8A23A` | 한정 혜택과 주의가 필요한 강조 |
| 판매가 | `{colors.commerce.price}` | `#C92A18` | 할인율과 핵심 판매가에만 제한 사용 |
| 배송 정보 | `{colors.commerce.delivery}` | `#1677C8` | 빠른 배송, 도착 예정 정보 |
| 기본 텍스트 | `{colors.neutral.ink}` | `#212B36` | 제목과 중요한 본문 |
| 보조 텍스트 | `{colors.neutral.body}` | `#555555` | 설명과 상품 부가정보 |
| 캔버스 | `{colors.neutral.canvas}` | `#F7F8F6` | 페이지 배경 |
| 카드 | `{colors.neutral.surface}` | `#FFFFFF` | 상품 카드와 입력 면 |

한 화면에서 강한 색은 브랜드 초록, 가격 빨강, 배송 파랑의 세 계열만 사용한다. 빨강은 가격·할인 외의 장식에 사용하지 않는다. 초록색 배경 위 텍스트는 흰색, 옅은 초록 배경 위 텍스트는 `{colors.brand.primaryHover}`를 사용한다. 본문과 배경은 WCAG AA 대비를 만족해야 한다.

## Typography

기본 서체는 Pretendard이며 설치되지 않은 환경에서는 Apple SD Gothic Neo와 Noto Sans KR로 폴백한다. 쿠팡에서 관찰된 11·12·14·16·20·24px의 실용적인 크기 계층을 기반으로 한다. 영문 장식체나 세리프체를 섞지 않는다.

| 용도 | 크기/행간 | 굵기 | 규칙 |
|---|---:|---:|---|
| 캠페인 헤드라인 | 32/42px | 700 | 데스크톱 히어로에서만 사용 |
| 페이지 제목 | 28/38px | 700 | 페이지당 하나 |
| 섹션 제목 | 24/33px | 700 | 추천 영역과 핵심 콘텐츠 제목 |
| 카드 그룹 제목 | 20/30px | 600 | 서브섹션 제목 |
| 본문 Large | 16/24px | 400 | 핵심 설명, 모바일 상품명 |
| 기본 본문 | 14/21px | 400 | 검색 입력, 상품 정보, 버튼 |
| 라벨 | 12/18px | 500 | 배송, 배지, 메타정보 |
| 캡션 | 11/16px | 400 | 법적 정보와 아주 짧은 보조정보만 |

상품명은 모바일 2줄, 데스크톱 2줄까지만 노출한다. 가격은 숫자와 통화 단위를 한 덩어리로 읽히게 하고 판매가는 20~24px/700, 원가는 12~14px/400 취소선으로 표현한다. 긴 문장을 굵게 처리하지 말고 핵심 명사나 수치만 강조한다.

## Layout

레이아웃은 4px 기준 그리드를 사용한다. 모바일을 기본으로 만들고 768px 이상에서 태블릿, 1024px 이상에서 데스크톱 구조로 전환한다. 데스크톱 본문 최대 폭은 1068px이며 중앙 정렬한다. 쿠팡의 PC 홈에서 관찰된 약 1068px 중심 콘텐츠 폭과 검색 우선 헤더를 참고한 값이다.

### 페이지 골격

1. 유틸리티 바: 데스크톱에서만 판매자·고객센터·로그인 링크를 작게 제공한다.
2. 메인 헤더: 로고, 통합 검색, 계정, 장바구니 순서다. 검색이 가장 넓은 영역을 차지한다.
3. 빠른 탐색: 차박 입문, 수면, 취사, 수납, 조명, 계절용품 등 5~8개 대표 진입점을 둔다.
4. 히어로: 하나의 주제와 하나의 핵심 CTA만 둔다.
5. 추천/베스트 모듈: 반복 가능한 상품 그리드를 사용한다.
6. 신뢰 영역: 실제 구매 후기, 검수 기준, 배송·교환 약속, 사업자 정보를 분리한다.
7. 푸터: 고객지원, 정책, 사업자 정보를 읽을 수 있는 크기로 제공한다.

모바일 좌우 여백은 16px, 데스크톱은 24px이다. 섹션 사이는 모바일 32px, 데스크톱 48px을 기본으로 한다. 상품 그리드는 모바일 2열, 태블릿 3열, 데스크톱 4~5열이며 상품 수와 정보 밀도에 따라 결정한다. 가로 스크롤 카루셀은 빠른 탐색이나 보조 추천에만 쓰고 핵심 상품 목록에는 사용하지 않는다.

모바일 헤더는 로고/계정/장바구니 행과 전체 너비 검색 행의 2단 구조다. 쿠팡 PC 페이지가 작은 뷰포트에서 일부 콘텐츠를 가로로 유지하는 동작은 따라 하지 않는다. 모든 주요 콘텐츠는 320px에서도 수평 스크롤 없이 보여야 한다.

## Elevation & Depth

평면적인 커머스 UI를 기본으로 하고 깊이는 행동 우선순위를 설명할 때만 사용한다.

| 레벨 | 토큰 | 사용 |
|---|---|---|
| 0 | 없음 | 기본 섹션, 상품 이미지 |
| 1 | `{shadows.header}` | 고정 헤더의 경계 |
| 2 | `{shadows.card}` | hover 가능한 카드, 후기 카드 |
| 3 | `{shadows.floating}` | 드롭다운, 하단 구매 바, 모달 |

상품 카드는 기본 상태에서 그림자 대신 배경과 1px 구분선을 우선한다. hover 시에만 Level 2를 적용하고 `translateY(-2px)` 이상 움직이지 않는다. 고정 헤더는 `{zIndex.stickyHeader}`, 플로팅 장바구니는 `{zIndex.floatingCart}`, 드롭다운은 `{zIndex.dropdown}`, 모달은 `{zIndex.modal}`을 사용한다.

## Shapes

쿠팡에서 관찰되는 직선적이고 0~3px에 가까운 형태는 빠르고 실용적인 인상을 준다. 오션캠핑에서는 이를 조금 부드럽게 조정하되 과도한 둥근 카드 UI는 피한다.

| 반경 | 토큰 | 사용 |
|---|---|---|
| 0px | `{rounded.none}` | 구분선, 표, 전체 폭 배너 |
| 3px | `{rounded.xs}` | 가격·배송 배지 |
| 6px | `{rounded.sm}` | 검색창, 버튼, 수량 입력 |
| 10px | `{rounded.md}` | 상품 카드, 안내 카드 |
| 16px | `{rounded.lg}` | 에디토리얼 이미지와 추천 세트 |
| 999px | `{rounded.pill}` | 필터 칩, 짧은 상태 태그 |
| 50% | `{rounded.circle}` | 아바타와 원형 아이콘 버튼 |

하나의 컴포넌트 내부에서 두 종류 이상의 반경을 섞지 않는다. 상품 사진 모서리는 카드 외곽과 동일하거나 2px 작게 한다.

## Components

### Header and search

검색은 사이트의 일차 행동이다. 모바일 44px, 데스크톱 46px 높이와 2px 브랜드 초록 테두리를 사용한다. placeholder는 “차박 의자, 2인 침낭처럼 검색해보세요”처럼 검색 방법을 알려준다. 검색 버튼은 텍스트 또는 명확한 돋보기 아이콘으로 표현하고 접근 가능한 이름을 제공한다. 데스크톱 헤더는 스크롤 시 검색 행만 sticky 처리한다.

### Quick-category navigation

아이콘 40~48px, 라벨 12~14px로 구성한다. 한 항목의 터치 영역은 최소 64×64px이며 대표 항목 5개를 첫 행에 보여준다. 모든 아이콘은 동일한 선 굵기와 시각적 크기를 사용한다. 장식용 사진을 아이콘처럼 섞지 않는다.

### Product card

상품 카드의 정보 순서는 다음으로 고정한다.

1. 1:1 상품 이미지와 찜 버튼
2. 추천 근거 또는 한정 배지
3. 브랜드/상품명
4. 할인율, 판매가, 단위
5. 배송 방식과 도착 예정일
6. 별점, 실제 리뷰 수
7. 필요한 경우 재고 또는 옵션 안내

카드 전체를 하나의 링크로 만들되 찜 버튼은 독립된 버튼으로 제공한다. 이미지에는 제품 중심의 대체 텍스트를 쓴다. 할인율은 `{colors.commerce.price}`, 배송 약속은 `{colors.commerce.delivery}`를 사용한다. 실제 근거가 없는 “베스트”, 판매량, 별점, 후기 숫자는 표시하지 않는다.

### Recommendation set card

차박 초보 문제를 해결하는 오션캠핑 고유 컴포넌트다. “필수 5종”, 예상 설치 시간, 탑승 인원, 계절, 차량 크기를 먼저 보여주고 구성품을 펼쳐볼 수 있게 한다. 개별 구매 합계와 세트 가격을 함께 제공하며 사용자가 불필요한 구성품을 제외할 수 있어야 한다.

### Buttons

Primary는 장바구니 담기와 구매하기 같은 핵심 행동에만 사용한다. Secondary는 흰 배경, 1px `{colors.brand.primary}` 테두리다. Tertiary는 텍스트 링크다. 모든 버튼의 최소 높이는 44px, 구매 버튼은 48px 이상이다. hover, focus-visible, pressed, disabled 상태를 모두 구현한다.

### Trust modules

사회적 입증은 검증 가능한 정보만 사용한다. 실제 구매 후기에는 구매 인증 표시와 작성일을 제공한다. 권위 정보에는 선정 기준, 검수 담당 주체, 사업자 정보 또는 외부 인증의 출처를 연결한다. 배송·교환·환불 약속은 아이콘과 한 문장으로 요약하고 상세 정책 링크를 붙인다.

### Filters and sorting

모바일 필터는 바텀시트, 데스크톱은 좌측 또는 상단 패널로 제공한다. 선택된 필터는 pill 칩으로 요약하고 한 번에 초기화할 수 있어야 한다. 정렬 기본값은 “추천순”이며 추천 기준을 짧게 설명한다.

### Responsive component inventory

| 컴포넌트 | 모바일 | 데스크톱 |
|---|---|---|
| 헤더 | 2단, 검색 전체 폭 | 1단 중심, 검색 최대 폭 |
| 빠른 카테고리 | 5열 또는 가로 스크롤 | 8~10열 |
| 상품 그리드 | 2열 | 4~5열 |
| 필터 | 바텀시트 | 사이드/상단 패널 |
| 상품 상세 구매 CTA | 하단 고정 | 우측 구매 패널 |
| 최근 본 상품 | 별도 패널/시트 | 우측 플로팅 레일 선택 가능 |

## Do's and Don'ts

### Do

- 사용자가 첫 화면에서 검색, 대표 카테고리, 추천 세트, 배송 약속을 찾게 한다.
- 상품명보다 가격, 배송, 추천 이유의 시각적 위계를 명확히 한다.
- 하나의 섹션에 하나의 목적과 하나의 기본 CTA를 둔다.
- 44px 이상의 터치 영역과 명확한 `focus-visible` 상태를 제공한다.
- 모바일 320~430px에서 먼저 검증하고 데스크톱으로 확장한다.
- 감성 사진은 실제 상품과 사용 장면을 정확히 보여줄 때 사용한다.
- 로딩, 빈 결과, 오류, 품절, 옵션 미선택 상태를 디자인한다.
- 모션은 `{motion.feedback}` 또는 `{motion.content}` 안에서 끝내고 `prefers-reduced-motion`을 존중한다.

### Don't

- 쿠팡의 로고, 로켓 명칭, 고유 색 조합, 광고 배너 또는 문구를 복제하지 않는다.
- 화면 전체를 초록색으로 채우거나 모든 텍스트를 브랜드색으로 만들지 않는다.
- 상품 카드마다 서로 다른 배지 색, 반경, 그림자를 사용하지 않는다.
- 검증되지 않은 리뷰, 판매량, 전문가 추천 또는 할인 마감 시간을 만들지 않는다.
- 검색보다 큰 장식용 히어로가 모바일 첫 화면을 독점하게 하지 않는다.
- 데스크톱 고정 폭을 모바일에서 잘라 보여주거나 수평 스크롤에 의존하지 않는다.
- 작은 회색 글씨로 핵심 배송·환불 정보를 숨기지 않는다.
- 자동 재생 영상, 무한 배너 애니메이션, 300ms가 넘는 장식 전환을 사용하지 않는다.

### Implementation acceptance criteria

- 모든 색, 간격, 반경, 그림자는 이 문서의 토큰을 통해 사용한다.
- 핵심 텍스트와 컨트롤은 WCAG 2.2 AA 대비와 키보드 접근성을 충족한다.
- 320px, 390px, 768px, 1024px, 1280px에서 레이아웃을 확인한다.
- 상품 카드의 정보 순서가 모든 목록에서 동일하다.
- Primary CTA는 한 화면에 하나의 명확한 최우선 행동만 가진다.
- 가짜 사회적 입증과 허위 긴급성 패턴이 없어야 한다.
- 실제 구현물이 이 문서와 충돌하면 임의로 예외를 만들지 말고 이 문서를 먼저 갱신한다.

## Analysis Notes

2026-08-21 기준 쿠팡 공개 홈 화면을 데스크톱과 390px 뷰포트에서 관찰했다. 데스크톱에서는 약 1068px 중심 콘텐츠, 큰 통합 검색, 11~16px 중심의 촘촘한 보조 UI, 24px 섹션 제목, 직선적인 0~3px 반경, 가격 빨강과 배송·기능 색의 제한적 사용이 확인됐다. 모바일 폭에서는 헤더 요소가 축소되고 빠른 메뉴가 조밀하게 유지되지만 일부 영역이 데스크톱 구조를 강하게 보존했다. 본 시스템은 검색·구매 우선순위는 차용하되 모바일 수평 넘침은 개선 대상으로 규정한다.

이 분석은 공개 화면의 관찰 결과이며 쿠팡 내부 디자인 토큰이나 공식 디자인 시스템을 주장하지 않는다. 캠페인과 개인화에 따라 배너, 상품, 일부 색상과 모듈은 달라질 수 있다.
