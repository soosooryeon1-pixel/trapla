"use client";
import { useState } from "react";
import { Bookmark, MessageCircle, Share, ChevronDown, X, PlusCircle } from "lucide-react";

const SPOTS = [
  { id:"1", user:"jihye_travels", country:"호주", flag:"🇦🇺", city:"시드니", category:"카페", name:"Single O Roasters", area:"Surry Hills", desc:"시드니 오면 무조건 여기. 드립커피 퀄리티가 넘사벽이고 공간도 너무 힙함. 아보카도 토스트 조합 강추.", price:"$6 AUD", hours:"7am–4pm", tags:["스페셜티커피","힙한공간"], saves:284, comments:[{user:"travel_k",text:"저도 다녀왔는데 진짜 맞아요 ㅠㅠ"}], isAd:false },
  { id:"ad1", user:"café_bora_official", country:"한국", flag:"🇰🇷", city:"서울", category:"카페", name:"카페 보라", area:"익선동", desc:"인스타 감성 보라색 라떼로 유명한 익선동 카페. 현재 여름 시즌 메뉴 출시 중!", price:"₩7,000~", hours:"11am–9pm", tags:["인스타감성","보라라떼"], saves:1200, comments:[], isAd:true, adLabel:"광고" },
  { id:"2", user:"paris_foodie", country:"프랑스", flag:"🇫🇷", city:"파리", category:"레스토랑", name:"Septime", area:"11th arrondissement", desc:"파리 최고의 비스트로 중 하나. 예약 필수지만 그만한 값어치. 코스 요리 퀄리티가 미쉐린급.", price:"€€€", hours:"12pm–10pm", tags:["미쉐린","파인다이닝"], saves:512, comments:[{user:"foodie_seoul",text:"몇 주 전에 예약해야 하나요?"}], isAd:false },
  { id:"ad2", user:"jeju_black_pork", country:"한국", flag:"🇰🇷", city:"제주", category:"레스토랑", name:"제주 흑돼지 본점", area:"제주시 연동", desc:"제주도 여행 필수 코스! 제주 흑돼지 1등 맛집. 예약 없이 방문 가능하고 주차도 넓어요.", price:"₩15,000~", hours:"11am–10pm", tags:["흑돼지","제주맛집"], saves:3200, comments:[], isAd:true, adLabel:"광고" },
  { id:"3", user:"tokyo_explorer", country:"일본", flag:"🇯🇵", city:"도쿄", category:"카페", name:"Fuglen Tokyo", area:"Tomigaya, Shibuya", desc:"노르웨이 감성 카페가 도쿄에. 빈티지 가구랑 스페셜티 커피의 조합. 저녁엔 바로 변신.", price:"¥800~", hours:"8am–10pm", tags:["노르딕감성","스페셜티"], saves:391, comments:[], isAd:false },
  { id:"4", user:"sydney_local", country:"호주", flag:"🇦🇺", city:"시드니", category:"핫플", name:"Bondi to Coogee Walk", area:"Bondi Beach", desc:"시드니 필수 코스. 6km 해안 트레킹인데 중간중간 카페, 수영 스팟 다 있음. 아침 일찍 가야 사람 없음.", price:"무료", hours:"24시간", tags:["뷰맛집","트레킹"], saves:847, comments:[], isAd:false },
  { id:"ad3", user:"busan_gamcheon", country:"한국", flag:"🇰🇷", city:"부산", category:"핫플", name:"감천문화마을 포토스팟", area:"사하구 감천동", desc:"부산 여행 인증샷 성지! 알록달록 계단 마을에서 인생샷 남기세요. 입장료 없이 자유 관람.", price:"무료", hours:"9am–6pm", tags:["인증샷","부산여행"], saves:5600, comments:[], isAd:true, adLabel:"광고" },
];

const CATEGORY_COLOR: Record<string,string> = {
  "카페":"bg-[#EEF2FF] text-[#1B4FD8]",
  "레스토랑":"bg-[#FFF7ED] text-orange-600",
  "핫플":"bg-[#F0FDF4] text-green-600",
  "호텔":"bg-[#FDF4FF] text-purple-600",
};

const COUNTRIES = ["전체","호주","일본","프랑스","한국","미국","영국","태국"];
const CITIES: Record<string,string[]> = {
  "호주":["전체","시드니","멜버른"],
  "일본":["전체","도쿄","오사카","교토"],
  "프랑스":["전체","파리","니스"],
  "한국":["전체","서울","부산","제주","강릉"],
  "미국":["전체","뉴욕","LA"],
  "영국":["전체","런던"],
  "태국":["전체","방콕","치앙마이"],
};

const PLANS = ["시드니 여행 2025", "도쿄 미식 투어", "파리 신혼여행"];

export default function Explore() {
  const [saved, setSaved] = useState<Record<string,boolean>>({});
  const [openComment, setOpenComment] = useState<string|null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string,string>>({});
  const [allComments, setAllComments] = useState<Record<string,{user:string,text:string}[]>>(
    Object.fromEntries(SPOTS.map(s => [s.id, s.comments]))
  );
  const [catTab, setCatTab] = useState("전체");
  const [feedTab, setFeedTab] = useState<"전체"|"일반"|"광고">("전체");
  const [country, setCountry] = useState("전체");
  const [city, setCity] = useState("전체");
  const [showCountry, setShowCountry] = useState(false);
  const [showCity, setShowCity] = useState(false);
  const [addingTo, setAddingTo] = useState<string|null>(null);
  const [addedMap, setAddedMap] = useState<Record<string,string>>({});

  const selectCountry = (c: string) => { setCountry(c); setCity("전체"); setShowCountry(false); };
  const selectCity = (c: string) => { setCity(c); setShowCity(false); };

  const filtered = SPOTS.filter(s => {
    if (catTab !== "전체" && s.category !== catTab) return false;
    if (country !== "전체" && s.country !== country) return false;
    if (city !== "전체" && s.city !== city) return false;
    if (feedTab === "일반" && s.isAd) return false;
    if (feedTab === "광고" && !s.isAd) return false;
    return true;
  });

  const toggleSave = (id: string) => setSaved(prev => ({...prev, [id]: !prev[id]}));
  const submitComment = (id: string) => {
    const text = commentInputs[id]?.trim();
    if (!text) return;
    setAllComments(prev => ({...prev, [id]: [...(prev[id]||[]), {user:"나", text}]}));
    setCommentInputs(prev => ({...prev, [id]: ""}));
  };
  const addToPlan = (spotId: string, plan: string) => {
    setAddedMap(prev => ({...prev, [spotId]: plan}));
    setAddingTo(null);
  };

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f] pb-24">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-xl font-bold tracking-tight text-[#1B4FD8]">Trapla</a>
          <a href="/spot/new" className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">+ 공유하기</a>
        </div>
      </nav>

      <div className="pt-16 max-w-2xl mx-auto">
        {/* 피드 탭 (일반/광고 구분) */}
        <div className="flex px-6 pt-4 gap-2 mb-1">
          {(["전체","일반","광고"] as const).map(t => (
            <button key={t} onClick={() => setFeedTab(t)}
              className={"px-4 py-1.5 rounded-full text-xs font-medium transition-colors " +
                (feedTab===t
                  ? t==="광고" ? "bg-orange-500 text-white" : "bg-[#1B4FD8] text-white"
                  : "bg-black/5 text-black/40 hover:bg-black/8")}>
              {t==="광고" ? "📢 광고" : t==="일반" ? "✍️ 찐후기" : "전체"}
            </button>
          ))}
          {feedTab === "광고" && (
            <a href="/advertise" className="ml-auto text-xs text-orange-500 hover:text-orange-600 self-center transition-colors">
              광고 등록 →
            </a>
          )}
        </div>

        {/* 카테고리 탭 */}
        <div className="flex border-b border-black/5 px-6 sticky top-16 bg-white/90 backdrop-blur-md z-40">
          {["전체","카페","레스토랑","핫플","호텔"].map(t => (
            <button key={t} onClick={() => setCatTab(t)}
              className={"px-4 py-4 text-sm font-medium border-b-2 transition-colors " +
                (catTab===t ? "border-[#1B4FD8] text-[#1B4FD8]" : "border-transparent text-black/30 hover:text-black")}>
              {t}
            </button>
          ))}
        </div>

        {/* 지역 필터 */}
        <div className="flex gap-2 px-6 py-3 sticky top-[113px] bg-white/90 backdrop-blur-md z-30 border-b border-black/5">
          <div className="relative">
            <button onClick={() => { setShowCountry(!showCountry); setShowCity(false); }}
              className={"flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors " +
                (country !== "전체" ? "border-[#1B4FD8] text-[#1B4FD8] bg-[#EEF2FF]" : "border-black/10 text-black/40 hover:border-black/20")}>
              {country === "전체" ? "나라" : country}
              {country !== "전체" ? <X size={10} onClick={e => { e.stopPropagation(); selectCountry("전체"); }}/> : <ChevronDown size={10}/>}
            </button>
            {showCountry && (
              <div className="absolute top-9 left-0 bg-white border border-black/8 rounded-2xl shadow-lg py-2 z-50 min-w-32">
                {COUNTRIES.map(c => (
                  <button key={c} onClick={() => selectCountry(c)}
                    className={"w-full text-left px-4 py-2 text-xs hover:bg-black/3 transition-colors " +
                      (country===c ? "text-[#1B4FD8] font-medium" : "text-black/60")}>{c}</button>
                ))}
              </div>
            )}
          </div>
          {country !== "전체" && (
            <div className="relative">
              <button onClick={() => { setShowCity(!showCity); setShowCountry(false); }}
                className={"flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors " +
                  (city !== "전체" ? "border-[#1B4FD8] text-[#1B4FD8] bg-[#EEF2FF]" : "border-black/10 text-black/40 hover:border-black/20")}>
                {city === "전체" ? "도시" : city}
                {city !== "전체" ? <X size={10} onClick={e => { e.stopPropagation(); selectCity("전체"); }}/> : <ChevronDown size={10}/>}
              </button>
              {showCity && (
                <div className="absolute top-9 left-0 bg-white border border-black/8 rounded-2xl shadow-lg py-2 z-50 min-w-32">
                  {(CITIES[country]||[]).map(c => (
                    <button key={c} onClick={() => selectCity(c)}
                      className={"w-full text-left px-4 py-2 text-xs hover:bg-black/3 transition-colors " +
                        (city===c ? "text-[#1B4FD8] font-medium" : "text-black/60")}>{c}</button>
                  ))}
                </div>
              )}
            </div>
          )}
          {(country !== "전체" || city !== "전체") && (
            <span className="text-xs text-black/30 self-center ml-1">{filtered.length}개</span>
          )}
        </div>

        {/* 피드 */}
        <div className="divide-y divide-black/5">
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center text-black/25 text-sm">해당 조건의 스팟이 없어요</div>
          ) : filtered.map(s => (
            <div key={s.id} className={"px-6 py-5 " + (s.isAd ? "bg-orange-50/30" : "")}>
              {/* 광고 배지 */}
              {s.isAd && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-medium">📢 광고</span>
                  <span className="text-xs text-black/30">소상공인 홍보</span>
                </div>
              )}

              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={"w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold " +
                    (s.isAd ? "bg-orange-100 text-orange-600" : "bg-[#EEF2FF] text-[#1B4FD8]")}>
                    {s.user[0].toUpperCase()}
                  </div>
                  <div>
                    <span className="text-sm font-medium">{s.isAd ? s.user : `@${s.user}`}</span>
                    <span className="text-black/30 text-sm"> · {s.flag} {s.city}</span>
                  </div>
                </div>
                <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + (CATEGORY_COLOR[s.category]||"bg-black/5 text-black/40")}>
                  {s.category}
                </span>
              </div>

              <h2 className="font-semibold text-base mb-0.5">{s.name}</h2>
              <p className="text-xs text-black/30 mb-2">{s.area}</p>
              <p className="text-sm text-black/70 leading-relaxed mb-3">{s.desc}</p>

              <div className="flex gap-2 mb-3">
                <span className="text-xs bg-black/4 rounded-full px-3 py-1 text-black/50">💰 {s.price}</span>
                <span className="text-xs bg-black/4 rounded-full px-3 py-1 text-black/50">⏰ {s.hours}</span>
              </div>

              <div className="flex gap-2 mb-4">
                {s.tags.map(t => (
                  <span key={t} className="text-xs text-[#1B4FD8]/60 hover:text-[#1B4FD8] cursor-pointer">#{t}</span>
                ))}
              </div>

              <div className="flex items-center gap-5">
                {!s.isAd && (
                  <button onClick={() => setOpenComment(openComment===s.id ? null : s.id)}
                    className="flex items-center gap-1.5 text-black/30 hover:text-[#1B4FD8] transition-colors">
                    <MessageCircle size={15}/>
                    <span className="text-xs">{allComments[s.id]?.length||0}</span>
                  </button>
                )}
                <button onClick={() => toggleSave(s.id)}
                  className={"flex items-center gap-1.5 transition-colors " + (saved[s.id] ? "text-[#1B4FD8]" : "text-black/30 hover:text-[#1B4FD8]")}>
                  <Bookmark size={15} fill={saved[s.id] ? "#1B4FD8" : "none"}/>
                  <span className="text-xs">{s.saves + (saved[s.id] ? 1 : 0)}</span>
                </button>
                <button className="flex items-center gap-1.5 text-black/30 hover:text-[#1B4FD8] transition-colors">
                  <Share size={15}/>
                  <span className="text-xs">공유</span>
                </button>

                {/* 내 플랜에 추가 */}
                <div className="relative ml-auto">
                  {addedMap[s.id] ? (
                    <span className="text-xs text-green-500 font-medium">✓ 저장됨</span>
                  ) : (
                    <button onClick={() => setAddingTo(addingTo===s.id ? null : s.id)}
                      className="flex items-center gap-1 text-xs text-[#1B4FD8]/70 hover:text-[#1B4FD8] border border-[#1B4FD8]/20 rounded-full px-3 py-1 transition-colors">
                      <PlusCircle size={11}/> 담기
                    </button>
                  )}
                  {addingTo === s.id && (
                    <div className="absolute bottom-8 right-0 bg-white border border-black/8 rounded-2xl shadow-lg py-2 z-50 min-w-44">
                      <p className="text-xs text-black/30 px-4 py-1.5 border-b border-black/5">어느 플랜에 담을까요?</p>
                      {PLANS.map(plan => (
                        <button key={plan} onClick={() => addToPlan(s.id, plan)}
                          className="w-full text-left px-4 py-2.5 text-xs hover:bg-black/3 transition-colors text-black/70 hover:text-[#1B4FD8]">
                          {plan}
                        </button>
                      ))}
                      <button onClick={() => setAddingTo(null)}
                        className="w-full text-left px-4 py-2 text-xs text-black/20 hover:text-black/40 border-t border-black/5 transition-colors">
                        취소
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* 댓글 (일반 게시물만) */}
              {!s.isAd && openComment === s.id && (
                <div className="mt-4 border-t border-black/5 pt-4">
                  <div className="space-y-3 mb-3">
                    {allComments[s.id]?.length === 0 && (
                      <p className="text-xs text-black/20">아직 댓글이 없어요. 첫 댓글을 남겨보세요!</p>
                    )}
                    {allComments[s.id]?.map((c,i) => (
                      <div key={i} className="flex gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#EEF2FF] flex items-center justify-center text-xs font-semibold text-[#1B4FD8] shrink-0">
                          {c.user[0].toUpperCase()}
                        </div>
                        <div>
                          <span className="text-xs font-medium">@{c.user} </span>
                          <span className="text-xs text-black/60">{c.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input value={commentInputs[s.id]||""} onChange={e => setCommentInputs(prev => ({...prev, [s.id]: e.target.value}))}
                      onKeyDown={e => e.key==="Enter" && submitComment(s.id)}
                      placeholder="댓글 달기..."
                      className="flex-1 border border-black/8 rounded-full px-4 py-2 text-xs placeholder:text-black/20 outline-none focus:border-[#1B4FD8]/30 transition-colors"/>
                    <button onClick={() => submitComment(s.id)}
                      className="text-xs bg-[#1B4FD8] text-white px-4 py-2 rounded-full hover:bg-[#1a45c0] transition-colors">등록</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 하단 탭 */}
      <div className="fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-black/5 z-50">
        <div className="max-w-2xl mx-auto flex">
          {[
            {label:"📍 피드", href:"/explore", active:true},
            {label:"🗓️ 일정", href:"/trips", active:false},
            {label:"✈️ 플랜", href:"/plan/new", active:false},
            {label:"📢 광고", href:"/advertise", active:false},
          ].map(n => (
            <a key={n.label} href={n.href}
              className={"flex-1 py-4 text-xs font-medium text-center transition-colors " +
                (n.active ? "text-[#1B4FD8]" : "text-black/30 hover:text-black")}>
              {n.label}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
