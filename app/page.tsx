"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { getOceanProducts } from "@/lib/supabase/products";
import { getCampingGearCatalog, type CampingGearItem } from "@/lib/supabase/gear";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  old: number;
  rating: number;
  reviews: number;
  pos: string;
  tag: string;
};

const products: Product[] = [
  { id: 1, name: "포레스트 차박 쉘터", category: "텐트·타프", price: 289000, old: 329000, rating: 4.9, reviews: 218, pos: "0% 0%", tag: "입문자 1위" },
  { id: 2, name: "리커버리 릴렉스 체어", category: "퍼니처", price: 79000, old: 99000, rating: 4.8, reviews: 164, pos: "100% 0%", tag: "주말 특가" },
  { id: 3, name: "모스 3WAY 랜턴", category: "조명", price: 49000, old: 59000, rating: 4.9, reviews: 302, pos: "0% 100%", tag: "재구매 1위" },
  { id: 4, name: "트렁크핏 우드 박스", category: "수납", price: 69000, old: 89000, rating: 4.7, reviews: 97, pos: "100% 100%", tag: "차박 필수" },
];

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export default function Home() {
  const [catalog, setCatalog] = useState<Product[]>(products);
  const [gearCatalog, setGearCatalog] = useState<CampingGearItem[]>([]);
  const [cart, setCart] = useState<number[]>([]);
  const [liked, setLiked] = useState<number[]>([]);
  const [view, setView] = useState<"home" | "shop" | "catalog" | "compare" | "track" | "admin">("home");
  const [quiz, setQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [toast, setToast] = useState("");
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("추천순");
  const [gearCategory, setGearCategory] = useState("전체");
  const [gearLevel, setGearLevel] = useState("전체");
  const [gearStyle, setGearStyle] = useState("전체");
  const [openSubcategory, setOpenSubcategory] = useState<string | null>(null);

  useEffect(() => {
    getOceanProducts().then((items) => {
      if (items.length) setCatalog(items);
    });
    getCampingGearCatalog().then(setGearCatalog);
  }, []);

  const cartTotal = useMemo(() => cart.reduce((sum, id) => sum + (catalog.find((p) => p.id === id)?.price ?? 0), 0), [cart, catalog]);
  const filtered = catalog
    .filter((p) => p.name.includes(search) || p.category.includes(search))
    .sort((a, b) => sort === "낮은 가격순" ? a.price - b.price : sort === "리뷰순" ? b.reviews - a.reviews : a.id - b.id);
  const gearCategories = useMemo(() => [...new Set(gearCatalog.map((item) => item.major_category))], [gearCatalog]);
  const filteredGear = useMemo(() => gearCatalog.filter((item) => {
    const matchesSearch = !search || [item.item_name_ko, item.major_category, item.subcategory].some((value) => value.includes(search));
    const matchesCategory = gearCategory === "전체" || item.major_category === gearCategory;
    const matchesLevel = gearLevel === "전체" || item.essential_level === gearLevel;
    const matchesStyle = gearStyle === "전체" || item.camping_styles === "전체" || item.camping_styles === gearStyle;
    return matchesSearch && matchesCategory && matchesLevel && matchesStyle;
  }), [gearCatalog, search, gearCategory, gearLevel, gearStyle]);

  const addCart = (id: number) => {
    setCart((v) => [...v, id]);
    setToast("장바구니에 담았습니다");
    window.setTimeout(() => setToast(""), 1600);
  };

  const navigate = (next: typeof view) => {
    setView(next);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main>
      <div className="topbar">첫 구매 무료배송 · 오후 2시 이전 주문 시 오늘 출발</div>
      <header className="header">
        <div className="headerMain">
        <button className="menuBtn" aria-label="메뉴 열기" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        <button className="brand" onClick={() => navigate("home")}><span className="brandMark">O</span><span>OCEAN CAMPING<small>쉼을 준비하는 가장 쉬운 방법</small></span></button>
        <form className="globalSearch" onSubmit={(e)=>{e.preventDefault();navigate("catalog")}}>
          <select aria-label="검색 카테고리"><option>전체</option><option>텐트·타프</option><option>수면</option><option>조명</option><option>수납</option></select>
          <input aria-label="통합 상품 검색" value={search} onChange={e=>setSearch(e.target.value)} placeholder="차박 의자, 2인 침낭처럼 검색해보세요" />
          <button type="submit" aria-label="검색">⌕</button>
        </form>
        <div className="headerActions"><button aria-label="찜 목록">♡<b>{liked.length}</b><span>찜</span></button><button className="cartBtn" onClick={() => document.getElementById("cart")?.scrollIntoView({ behavior: "smooth" })}>장바구니 <b>{cart.length}</b></button></div>
        </div>
        <nav className={menu ? "nav open" : "nav"}>
          <button onClick={() => navigate("shop")}>전체 상품</button>
          <button onClick={() => navigate("catalog")}>장비 종류 <span className="navCount">{gearCatalog.length || 273}</span></button>
          <button onClick={() => setQuiz(true)}>맞춤 추천</button>
          <button onClick={() => navigate("compare")}>상품 비교</button>
          <button onClick={() => navigate("track")}>배송 조회</button>
          <button onClick={() => navigate("admin")}>관리자 데모</button>
        </nav>
      </header>

      {view === "home" && <>
        <section className="quickCategories" aria-label="빠른 카테고리">
          {[["⌂","차박/RV"],["▰","주거/쉘터"],["☾","수면/침구"],["♨","주방/조리"],["▣","수납/정리"],["✦","조명"],["♧","가구"],["☀","날씨/해충/자외선"]].map(([icon,label])=><button key={label} onClick={()=>{setGearCategory(label);navigate("catalog")}}><span>{icon}</span>{label}</button>)}
        </section>
        <section className="hero">
          <Image src="/ocean-hero.png" alt="고요한 숲과 호숫가의 오션캠핑 차박 사이트" fill priority unoptimized sizes="(max-width: 767px) 100vw, 1068px" />
          <div className="heroShade" />
          <div className="heroCopy">
            <span className="eyebrow">CAR CAMPING CURATION</span>
            <h1>이번 주말,<br />무엇을 살지 말고<br /><em>어떻게 쉴지</em> 고르세요.</h1>
            <p>차종·인원·계절만 알려주시면 실패 없는 차박 장비를 3분 안에 맞춰드립니다.</p>
            <div className="heroBtns"><button className="primary" onClick={() => setQuiz(true)}>내 차박 세트 찾기 <span>→</span></button><button className="ghost" onClick={() => navigate("shop")}>베스트 상품 보기</button></div>
            <div className="heroProof"><span>✓ 미사용 제품 30일 반품</span><span>✓ 차종별 호환 안내</span><span>✓ 세트 자유 편집</span></div>
          </div>
          <div className="heroRating"><b>3</b><span>STEP<small>회원가입 없는 맞춤 추천</small></span></div>
        </section>

        <section className="trustStrip">
          <div><b>18가지</b><span>입고 전 검수 항목</span></div><div><b>30일</b><span>미사용 제품 반품</span></div><div><b>1년</b><span>기본 무상 A/S</span></div><div><b>5년</b><span>주요 부품 보유 목표</span></div>
          <p>※ 프로토타입 정책 예시이며 실제 운영 전 약관과 검수 체계 확정이 필요합니다.</p>
        </section>

        <section className="problem">
          <span className="eyebrow green">처음이라 막막하셨죠?</span>
          <h2>차박은 장비가 많아서가 아니라,<br /><em>내 차에 맞아야</em> 편안합니다.</h2>
          <div className="problemGrid">
            <article><span>01</span><b>차에 들어갈까?</b><p>차종별 적재 크기와 설치 호환성을 먼저 확인합니다.</p></article>
            <article><span>02</span><b>뭘 빼먹었지?</b><p>수면·조명·취사·안전까지 전문가 체크리스트로 챙깁니다.</p></article>
            <article><span>03</span><b>괜히 비싸게 사나?</b><p>예산 안에서 꼭 필요한 장비부터 우선순위를 정합니다.</p></article>
          </div>
        </section>

        <section className="curation">
          <div className="curationCopy"><span className="eyebrow">OCEAN FIT™</span><h2>판매보다 먼저,<br />당신의 쉼을 설계합니다.</h2><p>15개 질문이 아니라 딱 3가지만 묻습니다. 차종, 함께 가는 사람, 원하는 캠핑 방식. 오션캠핑의 장비 큐레이터가 1,270개 조합 중 맞는 구성을 찾아드립니다.</p><ul><li><b>차종 호환 확인</b><span>설치·적재 크기를 한 번에</span></li><li><b>필수품 누락 방지</b><span>안전 장비까지 자동 체크</span></li><li><b>세트 자유 편집</b><span>이미 있는 장비는 빼고 구매</span></li></ul><button className="primary light" onClick={() => setQuiz(true)}>3분 맞춤 추천 시작</button></div>
          <div className="fitCard"><div className="fitTop"><span>OCEAN FIT™ REPORT</span><b>민준님의 첫 차박 세트</b><small>SUV · 2인 · 봄/가을</small></div><div className="fitScore"><b>96</b><span>/ 100<small>차량·스타일 적합도</small></span></div><div className="miniProducts">{catalog.slice(0,3).map(p => <div key={p.id}><span className="miniPhoto" style={{backgroundPosition:p.pos}} /><p>{p.name}<b>{won(p.price)}</b></p><i>✓ 호환</i></div>)}</div><div className="fitSaving"><span>개별 구매보다</span><b>54,000원 절약</b></div></div>
        </section>

        <ProductSection products={catalog} liked={liked} setLiked={setLiked} addCart={addCart} onMore={() => navigate("shop")} />

        <section className="authority">
          <div><span className="eyebrow">WHY OCEAN CAMPING</span><h2>좋다는 말 대신,<br />고르는 기준을 공개합니다.</h2><p>모든 제품은 입고 전 18개 항목의 실사용 테스트를 거칩니다. 원단 내수압부터 설치 시간, 차량 적재성, A/S 부품 공급까지 통과한 장비만 소개합니다.</p><button className="textBtn">18가지 검수 기준 보기 →</button></div>
          <div className="testReport"><header><b>PRODUCT TEST REPORT</b><span>OC-LT-0241</span></header><h3>모스 3WAY 랜턴</h3>{["연속 점등 72시간","생활 방수 IPX4","1m 낙하 테스트","배터리 안전 검사"].map((x,i)=><p key={x}><span>0{i+1}</span>{x}<b>PASS</b></p>)}<footer>검수 담당 장비 큐레이터 강현우 · 2026.07</footer></div>
        </section>

        <section className="reviews">
          <span className="eyebrow green">REAL CAMPERS’ STORIES</span><h2>첫 차박의 걱정이<br />다음 주말의 기다림으로.</h2>
          <div className="reviewGrid">
            <article><span>★★★★★</span><blockquote>“소렌토에 맞는지 고민만 일주일 했는데, 추천받은 세트가 트렁크에 정말 딱 들어갔어요.”</blockquote><b>김지현 · 포레스트 스타터 세트 구매</b><small>실구매 인증 · 2주 사용</small></article>
            <article className="featureReview"><div className="reviewPhoto" /><span>★★★★★</span><blockquote>“설치 순서 카드까지 들어 있어서 둘이 20분 만에 끝냈어요. 밤에 누워 있으니 왜 다들 차박하는지 알겠더라고요.”</blockquote><b>이도윤 · SUV 2인 세트 구매</b><small>실구매 인증 · 사진 후기</small></article>
            <article><span>★★★★★</span><blockquote>“불필요한 건 빼도 된다는 점이 좋았습니다. 상담에서 예산을 먼저 지켜주니 믿음이 갔어요.”</blockquote><b>박서연 · 맞춤 구성 구매</b><small>실구매 인증 · 1개월 사용</small></article>
          </div>
          <p className="prototypeNote">※ 후기는 서비스 구조를 보여주기 위한 가상 예시입니다. 실제 운영 시 검증된 구매 후기만 노출합니다.</p>
        </section>

        <section className="guarantee"><span>30</span><div><span className="eyebrow">OCEAN REST GUARANTEE</span><h2>집에서 펼쳐보고 결정하세요.</h2><p>처음이라 선택이 틀릴까 걱정하지 마세요. 미사용 제품은 수령 후 30일 내 무료로 반품할 수 있습니다.</p></div><ul><li>✓ 첫 구매 무료배송</li><li>✓ 1년 무상 A/S</li><li>✓ 부품 5년 보유</li></ul></section>

        <section className="finalCta"><span className="eyebrow">READY TO REST?</span><h2>잘 쉬는 주말은,<br />잘 고른 장비에서 시작됩니다.</h2><p>오늘 내 차에 맞는 첫 차박 세트를 확인해보세요.</p><button className="primary" onClick={() => setQuiz(true)}>내 차박 세트 무료로 찾기 →</button><small>회원가입 없이 추천 결과를 바로 확인할 수 있어요.</small></section>
      </>}

      {view === "shop" && <section className="subpage"><span className="eyebrow green">SHOP</span><h1>차박 장비 전체보기</h1><p>검수 기준을 통과한 장비만 모았습니다.</p><div className="filters"><input aria-label="상품 검색" value={search} onChange={e=>setSearch(e.target.value)} placeholder="텐트, 랜턴, 수납용품 검색" /><select aria-label="상품 정렬" value={sort} onChange={e=>setSort(e.target.value)}><option>추천순</option><option>낮은 가격순</option><option>리뷰순</option></select></div><ProductGrid list={filtered} liked={liked} setLiked={setLiked} addCart={addCart} /></section>}
      {view === "catalog" && <section className="subpage gearPage"><span className="eyebrow green">GEAR DATABASE</span><div className="gearTitle"><div><h1>캠핑 장비 종류</h1><p>먼저 큰 분류를 고르고, 필요한 장비만 차근차근 펼쳐보세요.</p></div><div className="gearSummary"><b>{filteredGear.length}</b><span>장비 종류</span></div></div><div className="gearFilters"><input aria-label="장비 종류 검색" value={search} onChange={e=>setSearch(e.target.value)} placeholder="장비 이름 또는 소분류 검색" /><select aria-label="대분류" value={gearCategory} onChange={e=>{setGearCategory(e.target.value);setOpenSubcategory(null)}}><option>전체</option>{gearCategories.map(category=><option key={category}>{category}</option>)}</select><select aria-label="필수도" value={gearLevel} onChange={e=>setGearLevel(e.target.value)}><option>전체</option><option>필수</option><option>권장</option><option>선택</option></select><select aria-label="캠핑 스타일" value={gearStyle} onChange={e=>setGearStyle(e.target.value)}><option>전체</option><option>차박</option><option>RV</option><option>백패킹</option><option>겨울캠핑</option><option>여름캠핑</option></select><button onClick={()=>{setSearch("");setGearCategory("전체");setGearLevel("전체");setGearStyle("전체");setOpenSubcategory(null)}}>필터 초기화</button></div><GearBrowser items={filteredGear} loading={gearCatalog.length===0} selectedCategory={gearCategory} onSelectCategory={(category)=>{setGearCategory(category);setOpenSubcategory(null);window.scrollTo({top:150,behavior:"smooth"})}} openSubcategory={openSubcategory} onToggleSubcategory={(subcategory)=>setOpenSubcategory(openSubcategory===subcategory?null:subcategory)} /></section>}
      {view === "compare" && <section className="subpage"><span className="eyebrow green">COMPARE</span><h1>나에게 맞는 장비 비교</h1><p>가격만 보지 말고 설치 시간과 차종 적합도까지 비교하세요.</p><div className="compareTable"><div className="compareHead"><b>비교 기준</b>{catalog.slice(0,3).map(p=><b key={p.id}>{p.name}</b>)}</div>{[["가격","289,000원","79,000원","49,000원"],["입문자 적합도","매우 높음","높음","매우 높음"],["설치 난이도","보통 · 15분","쉬움 · 1분","쉬움 · 즉시"],["무게","11.8kg","4.2kg","620g"],["평점","★ 4.9","★ 4.8","★ 4.9"]].map(r=><div key={r[0]}>{r.map((c,i)=><span key={c} className={i===0?"label":""}>{c}</span>)}</div>)}</div></section>}
      {view === "track" && <section className="subpage narrow"><span className="eyebrow green">DELIVERY</span><h1>배송 조회</h1><p>주문번호와 휴대폰 번호로 배송 현황을 확인하세요.</p><div className="formCard"><label>주문번호<input placeholder="예: OC20260725001" /></label><label>휴대폰 번호<input placeholder="010-0000-0000" /></label><button className="primary" onClick={()=>setToast("프로토타입: 배송 준비 중입니다")}>조회하기</button><div className="deliverySteps"><b className="done">주문 완료</b><b className="done">상품 준비</b><b>배송 시작</b><b>배송 완료</b></div></div></section>}
      {view === "admin" && <section className="subpage"><span className="eyebrow green">ADMIN DEMO</span><h1>오늘의 오션캠핑</h1><p>상품·재고·주문·리뷰를 한눈에 관리하는 운영자 화면입니다.</p><div className="stats"><article><span>오늘 주문</span><b>38건</b><small>어제보다 +12%</small></article><article><span>오늘 매출</span><b>₩4.82M</b><small>목표의 84%</small></article><article><span>배송 준비</span><b>17건</b><small>오후 2시 마감</small></article><article><span>재고 주의</span><b>3개</b><small>발주 필요</small></article></div><div className="adminTable"><b>최근 주문</b>{["OC-0725-038 · 김지현 · 포레스트 세트 · 결제완료","OC-0725-037 · 박민준 · 모스 랜턴 외 2건 · 상품준비","OC-0725-036 · 이서윤 · 릴렉스 체어 · 배송중"].map(x=><p key={x}>{x}<button>상세</button></p>)}</div></section>}

      <section id="cart" className={cart.length ? "cartDrawer visible" : "cartDrawer"}><div><b>장바구니 {cart.length}</b><span>{won(cartTotal)}</span><button onClick={()=>setCart([])}>비우기</button><button className="checkout" onClick={()=>setToast("프로토타입: 결제 화면으로 이동합니다")}>주문하기</button></div></section>

      {quiz && <div className="modalBackdrop" onClick={()=>setQuiz(false)}><div className="quizModal" onClick={e=>e.stopPropagation()}><button className="close" aria-label="닫기" onClick={()=>setQuiz(false)}>×</button>{quizStep < 3 ? <><span className="eyebrow green">OCEAN FIT™ · {quizStep+1}/3</span><h2>{["어떤 차와 함께 떠나시나요?","누구와 함께 쉬고 싶나요?","가장 원하는 캠핑은 무엇인가요?"][quizStep]}</h2><div className="quizOptions">{[["SUV","승용차","경차·소형 SUV"],["혼자","둘이","아이와 가족"],["숙면과 휴식","요리와 대화","가볍고 빠르게"]][quizStep].map(x=><button key={x} onClick={()=>setQuizStep(quizStep+1)}>{x}<span>→</span></button>)}</div><div className="progress"><i style={{width:`${(quizStep+1)*33}%`}} /></div></> : <><span className="eyebrow green">YOUR OCEAN FIT</span><h2>편안한 2인 차박 세트를 찾았어요.</h2><div className="resultScore"><b>96</b><span>점 적합</span></div><p>SUV 적재 크기와 휴식 중심 스타일에 맞춰 설치가 간단하고 수면 공간이 넓은 구성입니다.</p><button className="primary" onClick={()=>{setCart([1,3,4]);setQuiz(false);setQuizStep(0)}}>추천 세트 담기 · 407,000원</button><button className="textBtn" onClick={()=>setQuizStep(0)}>다시 진단하기</button></>}</div></div>}
      {toast && <div className="toast">✓ {toast}</div>}

      <footer><div className="footerBrand"><b>OCEAN CAMPING</b><p>지친 일상에서 한 걸음 멀어져<br />자연 속의 깊은 쉼을 준비합니다.</p></div><div><b>쇼핑</b><a>전체 상품</a><a>맞춤 추천</a><a>세트 상품</a><a>베스트</a></div><div><b>고객 지원</b><a>배송 조회</a><a>교환·반품</a><a>제품 A/S</a><a>카카오 상담</a></div><div><b>고객센터</b><strong>1660-0507</strong><span>평일 10:00–17:00</span><span>점심 12:30–13:30</span></div><small>© 2026 OCEAN CAMPING. Prototype concept. 사업자·통신판매업 정보는 실제 운영 전 등록이 필요합니다.</small></footer>
    </main>
  );
}

function GearBrowser({items,loading,selectedCategory,onSelectCategory,openSubcategory,onToggleSubcategory}:{items:CampingGearItem[];loading:boolean;selectedCategory:string;onSelectCategory:(category:string)=>void;openSubcategory:string|null;onToggleSubcategory:(subcategory:string)=>void}) {
  if (loading) return <div className="gearEmpty"><b>장비 데이터를 불러오는 중입니다.</b><span>잠시 후 자동으로 목록이 표시됩니다.</span></div>;
  if (!items.length) return <div className="gearEmpty"><b>조건에 맞는 장비가 없습니다.</b><span>검색어나 필터를 변경해보세요.</span></div>;

  const groupBy = (key:"major_category"|"subcategory") => items.reduce<Record<string,CampingGearItem[]>>((groups,item)=>{(groups[item[key]]??=[]).push(item);return groups},{});
  const categoryGroups = Object.entries(groupBy("major_category"));
  if (selectedCategory === "전체") return <div className="gearCategoryGrid">{categoryGroups.map(([category,group])=>{
    const categoryItems=group ?? [];
    const cover=categoryItems.find((item)=>item.image_url)?.image_url;
    return <button className="gearCategoryCard" key={category} onClick={()=>onSelectCategory(category)}>{cover&&<span className="gearCategoryImage"><Image src={cover} alt="" fill unoptimized sizes="(max-width: 767px) 50vw, 25vw" /></span>}<span className="gearCategoryShade" /><span className="gearCategoryCopy"><small>{new Set(categoryItems.map((item)=>item.subcategory)).size}개 소분류</small><b>{category}</b><em>{categoryItems.length}가지 장비 <i>→</i></em></span></button>;
  })}</div>;

  const subcategories = Object.entries(groupBy("subcategory"));
  return <div className="gearDrilldown"><button className="gearBack" onClick={()=>onSelectCategory("전체")}>← 전체 장비 분류</button><div className="gearBreadcrumb"><span>전체</span><i>/</i><b>{selectedCategory}</b><em>{items.length}가지</em></div><div className="gearSubcategories">{subcategories.map(([subcategory,group])=>{
    const subItems=group ?? [];
    const isOpen=openSubcategory===subcategory;
    return <section className={isOpen?"gearSubcategory open":"gearSubcategory"} key={subcategory}><button className="gearSubcategoryHead" aria-expanded={isOpen} onClick={()=>onToggleSubcategory(subcategory)}><span className="gearSubPreview">{subItems.slice(0,3).map((item)=>item.image_url&&<Image key={item.gear_id} src={item.image_url} alt="" width={56} height={56} unoptimized />)}</span><span><small>{selectedCategory}</small><b>{subcategory}</b></span><em>{subItems.length}가지</em><i>{isOpen?"−":"+"}</i></button>{isOpen&&<div className="gearGrid">{subItems.map((item)=><GearCard key={item.gear_id} item={item} />)}</div>}</section>;
  })}</div></div>;
}

function GearCard({item}:{item:CampingGearItem}) {
  return <article className="gearCard">{item.image_url&&<div className="gearPhoto"><Image src={item.image_url} alt={`${item.item_name_ko} 참고 이미지`} fill unoptimized sizes="(max-width: 767px) 50vw, 260px" /></div>}<div className="gearCardBody"><div className="gearMeta"><span className={`level level-${item.essential_level}`}>{item.essential_level}</span>{item.is_consumable&&<span className="consumable">소모품</span>}</div><small>{item.major_category} · {item.subcategory}</small><h2>{item.item_name_ko}</h2><div className="gearStyle">{item.camping_styles === "전체" ? "모든 캠핑 스타일" : `${item.camping_styles} 추천`}</div>{item.notes&&<p>{item.notes}</p>}{item.image_source_url&&<a className="gearCredit" href={item.image_source_url} target="_blank" rel="noreferrer" title={item.image_attribution ?? undefined}>사진: {item.image_license || "원본 보기"} ↗</a>}</div></article>;
}

function ProductSection({products, liked, setLiked, addCart, onMore}:{products:Product[];liked:number[];setLiked:(v:number[])=>void;addCart:(id:number)=>void;onMore:()=>void}) {
  return <section className="products"><div className="sectionHead"><div><span className="eyebrow green">MOST LOVED</span><h2>처음 시작하는 분들이<br />가장 많이 고른 장비</h2></div><button className="textBtn" onClick={onMore}>전체 상품 보기 →</button></div><ProductGrid list={products} liked={liked} setLiked={setLiked} addCart={addCart} /></section>
}

function ProductGrid({list, liked, setLiked, addCart}:{list:Product[];liked:number[];setLiked:(v:number[])=>void;addCart:(id:number)=>void}) {
  return <div className="productGrid">{list.map(p=>{const discount=Math.round((1-p.price/p.old)*100);return <article className="productCard" key={p.id}><div className="productPhoto" style={{backgroundPosition:p.pos}}><span>{p.tag}</span><button aria-label={`${p.name} 찜하기`} aria-pressed={liked.includes(p.id)} onClick={()=>setLiked(liked.includes(p.id)?liked.filter(x=>x!==p.id):[...liked,p.id])}>{liked.includes(p.id)?"♥":"♡"}</button></div><div className="productInfo"><small>{p.category}</small><h3>{p.name}</h3><div className="price"><strong>{discount}%</strong><b>{won(p.price)}</b><del>{won(p.old)}</del></div><div className="delivery">빠른출발 · 내일 도착 예정</div><div className="stars">★ {p.rating} <span>({p.reviews})</span></div><button className="addBtn" onClick={()=>addCart(p.id)}>장바구니 담기</button></div></article>})}</div>
}
