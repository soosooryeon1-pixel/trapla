"use client";
import { useState } from "react";
import ChatBot from "@/components/ChatBot";
import { Bookmark, MessageCircle, Share, ChevronDown, X, Calendar, MapPin, ArrowUpRight } from "lucide-react";

const TRIPS = [
  {
    id:"1", user:"jihye_travels", flag:"🇦🇺", city:"시드니", country:"호주",
    title:"시드니 4박 5일 완벽 일정", desc:"오페라하우스부터 본다이비치까지. 카페 투어 포함 알차게 짠 일정이에요.",
    duration:"4박 5일", budget:"₩1,200,000", tags:["카페투어","뷰맛집","혼여"],
    saves:412, comments:[{user:"travel_k",text:"숙소는 어디 머무셨어요?"},{user:"ssun_j",text:"일정 따라가도 될까요 ㅠㅠ"}],
    relatedSpots:[{name:"Single O Roasters", spotId:"1"},{name:"Bondi to Coogee Walk", spotId:"4"},{name:"Park Hyatt Sydney", spotId:"5"}],
    days:[
      { day:1, title:"도착 & 더 록스 탐방", spots:[
        {time:"15:00", type:"호텔", name:"Park Hyatt Sydney", desc:"체크인. 오페라하우스 뷰 바로 보임"},
        {time:"18:00", type:"핫플", name:"The Rocks 마켓", desc:"주말 마켓. 길거리 음식 추천"},
        {time:"20:00", type:"레스토랑", name:"Quay Restaurant", desc:"하버뷰 파인다이닝. 예약 필수"},
      ]},
      { day:2, title:"카페 투어 & 서리힐스", spots:[
        {time:"08:00", type:"카페", name:"Single O Roasters", desc:"시드니 최고 스페셜티 커피"},
        {time:"10:00", type:"핫플", name:"Surry Hills 거리", desc:"빈티지샵, 편집샵 구경"},
        {time:"13:00", type:"레스토랑", name:"Billy Kwong", desc:"모던 차이니즈. 런치 추천"},
        {time:"16:00", type:"카페", name:"Artificer Coffee", desc:"바리스타 챔피언십 우승 카페"},
        {time:"19:00", type:"레스토랑", name:"Chin Chin Sydney", desc:"모던 아시안 퓨전. 웨이팅 있음"},
      ]},
      { day:3, title:"본다이비치 & 해안 트레킹", spots:[
        {time:"07:00", type:"핫플", name:"Bondi to Coogee Walk", desc:"6km 해안 트레킹. 일찍 출발 필수"},
        {time:"11:00", type:"카페", name:"Bondi Hardware", desc:"본다이 힙한 카페. 브런치"},
        {time:"14:00", type:"핫플", name:"Bondi Beach", desc:"수영 & 선베딩"},
        {time:"18:00", type:"레스토랑", name:"Icebergs Dining Room", desc:"본다이 절벽 위 레스토랑. 뷰 압도적"},
      ]},
      { day:4, title:"달링하버 & 쇼핑", spots:[
        {time:"10:00", type:"핫플", name:"달링하버", desc:"항구 주변 산책. 수족관 근처"},
        {time:"12:00", type:"레스토랑", name:"The Grounds of Alexandria", desc:"정원 카페 겸 레스토랑. 인생샷 스팟"},
        {time:"15:00", type:"핫플", name:"QVB 쇼핑센터", desc:"빅토리아 시대 건물. 쇼핑 & 구경"},
        {time:"19:00", type:"레스토랑", name:"Tetsuya's", desc:"시드니 최고 오마카세 중 하나"},
      ]},
      { day:5, title:"출발 전 마지막 카페", spots:[
        {time:"08:00", type:"카페", name:"Paramount Coffee Project", desc:"마지막 시드니 커피. 아보카도 토스트"},
        {time:"11:00", type:"핫플", name:"시드니 공항 출발", desc:"체크아웃 후 공항 이동"},
      ]},
    ]
  },
  {
    id:"2", user:"tokyo_explorer", flag:"🇯🇵", city:"도쿄", country:"일본",
    title:"도쿄 미식 3박 4일", desc:"미슐랭부터 골목 라멘까지. 먹으러만 간 도쿄 여행 일정.",
    duration:"3박 4일", budget:"₩900,000", tags:["미식","라멘","스시"],
    saves:837, comments:[{user:"foodie_kr",text:"예산이 너무 적은 거 아닌가요 ㅋㅋ"}],
    relatedSpots:[{name:"Fuglen Tokyo", spotId:"3"},{name:"Ichiran Ramen", spotId:"6"}],
    days:[
      { day:1, title:"신주쿠 & 시부야", spots:[
        {time:"12:00", type:"레스토랑", name:"Ichiran Ramen 신주쿠", desc:"1인 칸막이 라멘. 혼밥 성지"},
        {time:"15:00", type:"카페", name:"Fuglen Tokyo", desc:"노르딕 감성 스페셜티 카페"},
        {time:"19:00", type:"레스토랑", name:"Sushi Saito", desc:"예약 6개월 전 필수. 오마카세"},
      ]},
      { day:2, title:"아사쿠사 & 우에노", spots:[
        {time:"09:00", type:"핫플", name:"센소지 절", desc:"도쿄 가장 오래된 절. 아침 일찍 가야 한산"},
        {time:"11:00", type:"카페", name:"Koffee Mameya", desc:"오모테산도 스페셜티 커피 성지"},
        {time:"13:00", type:"레스토랑", name:"Narisawa", desc:"미슐랭 2스타. 네이처 가스트로노미"},
        {time:"17:00", type:"핫플", name:"아키하바라", desc:"전자상가 & 서브컬처 탐방"},
        {time:"20:00", type:"레스토랑", name:"Yakitori Alley 유락초", desc:"야키토리 골목. 직장인 성지"},
      ]},
      { day:3, title:"오모테산도 & 시모키타자와", spots:[
        {time:"10:00", type:"핫플", name:"오모테산도힐즈", desc:"안도 타다오 설계. 럭셔리 쇼핑"},
        {time:"12:00", type:"카페", name:"Blue Bottle Coffee 아오야마", desc:"블루보틀 일본 1호점"},
        {time:"15:00", type:"핫플", name:"시모키타자와", desc:"빈티지샵, 라이브 클럽 가득한 동네"},
        {time:"19:00", type:"레스토랑", name:"Den", desc:"미슐랭 2스타. 일본 현대 요리"},
      ]},
      { day:4, title:"츠키지 & 출발", spots:[
        {time:"07:00", type:"레스토랑", name:"츠키지 시장", desc:"아침 스시. 새벽에 가야 줄 없음"},
        {time:"10:00", type:"카페", name:"Turret Coffee", desc:"츠키지 근처 소형 로스터리 카페"},
        {time:"13:00", type:"핫플", name:"하네다 공항 출발", desc:"긴자 경유 후 공항 이동"},
      ]},
    ]
  },
  {
    id:"3", user:"paris_foodie", flag:"🇫🇷", city:"파리", country:"프랑스",
    title:"파리 신혼여행 5박 6일", desc:"럭셔리 호텔, 미쉐린 레스토랑, 루브르까지. 허니문 완벽 플래닝.",
    duration:"5박 6일", budget:"₩4,500,000", tags:["허니문","럭셔리","미쉐린"],
    saves:1204, comments:[],
    relatedSpots:[{name:"Septime", spotId:"2"}],
    days:[
      { day:1, title:"도착 & 샹젤리제", spots:[
        {time:"14:00", type:"호텔", name:"Le Bristol Paris", desc:"파리 최고급 팰리스 호텔. 체크인"},
        {time:"17:00", type:"핫플", name:"샹젤리제 거리", desc:"에펠탑 방향으로 산책"},
        {time:"20:00", type:"레스토랑", name:"Épicure", desc:"미쉐린 3스타. 허니문 디너"},
      ]},
      { day:2, title:"루브르 & 마레지구", spots:[
        {time:"09:00", type:"카페", name:"Café de Flore", desc:"파리 가장 유명한 카페. 크루아상 필수"},
        {time:"11:00", type:"핫플", name:"루브르 박물관", desc:"모나리자는 오전에. 오후엔 너무 붐빔"},
        {time:"15:00", type:"핫플", name:"마레지구", desc:"갤러리, 편집샵, 유대인 베이커리"},
        {time:"19:00", type:"레스토랑", name:"Septime", desc:"파리 최고 비스트로. 예약 필수"},
      ]},
      { day:3, title:"몽마르트르 & 에펠탑", spots:[
        {time:"09:00", type:"핫플", name:"몽마르트르 언덕", desc:"사크레쾨르 성당. 아침 뷰가 최고"},
        {time:"12:00", type:"레스토랑", name:"Le Relais de la Butte", desc:"몽마르트르 언덕 위 프렌치 레스토랑"},
        {time:"16:00", type:"핫플", name:"에펠탑", desc:"해질 무렵 방문 추천. 야경은 덤"},
        {time:"20:00", type:"레스토랑", name:"Jules Verne", desc:"에펠탑 2층 레스토랑. 미쉐린 1스타"},
      ]},
      { day:4, title:"베르사유 궁전 당일치기", spots:[
        {time:"09:00", type:"핫플", name:"베르사유 궁전", desc:"RER C 타고 1시간. 오전 일찍 필수"},
        {time:"14:00", type:"레스토랑", name:"La Flottille", desc:"베르사유 정원 내 레스토랑"},
        {time:"18:00", type:"카페", name:"Ladurée 샹젤리제", desc:"본점 마카롱. 선물용으로도 굿"},
        {time:"20:00", type:"레스토랑", name:"Le Cinq", desc:"미쉐린 3스타. 마지막 럭셔리 디너"},
      ]},
      { day:5, title:"생제르맹 & 쇼핑", spots:[
        {time:"10:00", type:"카페", name:"Café de Flore", desc:"마지막 파리 아침. 에그 베네딕트"},
        {time:"12:00", type:"핫플", name:"봉마르쉐 백화점", desc:"파리 최고급 백화점. 쇼핑"},
        {time:"15:00", type:"핫플", name:"생제르맹 거리", desc:"갤러리 & 부티크 마지막 산책"},
        {time:"20:00", type:"레스토랑", name:"Brasserie Lipp", desc:"1880년 오픈 클래식 브라세리"},
      ]},
      { day:6, title:"출발", spots:[
        {time:"08:00", type:"카페", name:"Du Pain et des Idées", desc:"파리 최고 베이커리. 공항 가기 전"},
        {time:"11:00", type:"핫플", name:"샤를드골 공항 출발", desc:"3시간 전 도착 권장"},
      ]},
    ]
  },
];

const TYPE_COLOR: Record<string,string> = {
  "카페":"bg-[#EEF2FF] text-[#1B4FD8]",
  "레스토랑":"bg-[#FFF7ED] text-orange-600",
  "핫플":"bg-[#F0FDF4] text-green-600",
  "호텔":"bg-[#FDF4FF] text-purple-600",
};

const COUNTRIES = ["전체","호주","일본","프랑스","미국","영국","이탈리아","태국"];
const CITIES: Record<string,string[]> = {
  "호주":["전체","시드니","멜버른"],
  "일본":["전체","도쿄","오사카","교토"],
  "프랑스":["전체","파리","니스"],
  "미국":["전체","뉴욕","LA"],
  "영국":["전체","런던"],
  "이탈리아":["전체","로마","밀라노"],
  "태국":["전체","방콕","치앙마이"],
};

export default function Trips() {
  const [expanded, setExpanded] = useState<string|null>(null);
  const [saved, setSaved] = useState<Record<string,boolean>>({});
  const [openComment, setOpenComment] = useState<string|null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string,string>>({});
  const [allComments, setAllComments] = useState<Record<string,{user:string,text:string}[]>>(
    Object.fromEntries(TRIPS.map(t => [t.id, t.comments]))
  );
  const [country, setCountry] = useState("전체");
  const [city, setCity] = useState("전체");
  const [showCountry, setShowCountry] = useState(false);
  const [showCity, setShowCity] = useState(false);

  const selectCountry = (c: string) => { setCountry(c); setCity("전체"); setShowCountry(false); };
  const selectCity = (c: string) => { setCity(c); setShowCity(false); };
  const filtered = TRIPS.filter(t => {
    if (country !== "전체" && t.country !== country) return false;
    if (city !== "전체" && t.city !== city) return false;
    return true;
  });
  const submitComment = (id: string) => {
    const text = commentInputs[id]?.trim();
    if (!text) return;
    setAllComments(prev => ({...prev, [id]: [...(prev[id]||[]), {user:"나", text}]}));
    setCommentInputs(prev => ({...prev, [id]: ""}));
  };

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f] pb-24">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-[#1B4FD8]">tripnote</a>
          <a href="/plan/new" className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">+ 일정 공유</a>
        </div>
      </nav>

      <div className="pt-16 max-w-2xl mx-auto">
        <div className="px-6 pt-6 pb-3">
          <h1 className="text-xl font-semibold mb-1">여행 일정</h1>
          <p className="text-xs text-black/30">다른 사람들의 여행 일정을 참고해보세요</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 px-6 py-3 sticky top-16 bg-white/90 backdrop-blur-md z-40 border-b border-black/5">
          <div className="relative">
            <button onClick={() => { setShowCountry(!showCountry); setShowCity(false); }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors ${country !== "전체" ? "border-[#1B4FD8] text-[#1B4FD8] bg-[#EEF2FF]" : "border-black/10 text-black/40 hover:border-black/20"}`}>
              {country === "전체" ? "나라" : country}
              {country !== "전체" ? <X size={10} onClick={e => { e.stopPropagation(); selectCountry("전체"); }} /> : <ChevronDown size={10} />}
            </button>
            {showCountry && (
              <div className="absolute top-9 left-0 bg-white border border-black/8 rounded-2xl shadow-lg py-2 z-50 min-w-32">
                {COUNTRIES.map(c => (
                  <button key={c} onClick={() => selectCountry(c)}
                    className={`w-full text-left px-4 py-2 text-xs hover:bg-black/3 transition-colors ${country===c ? "text-[#1B4FD8] font-medium" : "text-black/60"}`}>{c}</button>
                ))}
              </div>
            )}
          </div>
          {country !== "전체" && (
            <div className="relative">
              <button onClick={() => { setShowCity(!showCity); setShowCountry(false); }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors ${city !== "전체" ? "border-[#1B4FD8] text-[#1B4FD8] bg-[#EEF2FF]" : "border-black/10 text-black/40 hover:border-black/20"}`}>
                {city === "전체" ? "도시" : city}
                {city !== "전체" ? <X size={10} onClick={e => { e.stopPropagation(); selectCity("전체"); }} /> : <ChevronDown size={10} />}
              </button>
              {showCity && (
                <div className="absolute top-9 left-0 bg-white border border-black/8 rounded-2xl shadow-lg py-2 z-50 min-w-32">
                  {(CITIES[country]||[]).map(c => (
                    <button key={c} onClick={() => selectCity(c)}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-black/3 transition-colors ${city===c ? "text-[#1B4FD8] font-medium" : "text-black/60"}`}>{c}</button>
                  ))}
                </div>
              )}
            </div>
          )}
          {(country !== "전체" || city !== "전체") && (
            <span className="text-xs text-black/30 self-center ml-1">{filtered.length}개</span>
          )}
        </div>

        {/* Trip cards */}
        <div className="divide-y divide-black/5">
          {filtered.length === 0 ? (
            <div className="px-6 py-16 text-center text-black/25 text-sm">해당 조건의 일정이 없어요</div>
          ) : filtered.map(t => (
            <div key={t.id} className="px-6 py-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#EEF2FF] flex items-center justify-center text-xs font-semibold text-[#1B4FD8]">
                  {t.user[0].toUpperCase()}
                </div>
                <div>
                  <span className="text-sm font-medium">@{t.user}</span>
                  <span className="text-black/30 text-sm"> · {t.flag} {t.city}</span>
                </div>
              </div>

              <h2 className="font-semibold text-base mb-1">{t.title}</h2>
              <p className="text-sm text-black/60 leading-relaxed mb-3">{t.desc}</p>

              <div className="flex gap-2 mb-3">
                <span className="text-xs bg-black/4 rounded-full px-3 py-1 text-black/50 flex items-center gap-1"><Calendar size={10}/>{t.duration}</span>
                <span className="text-xs bg-black/4 rounded-full px-3 py-1 text-black/50">💰 {t.budget}</span>
              </div>

              <div className="flex gap-2 mb-4">
                {t.tags.map(tag => (
                  <span key={tag} className="text-xs text-[#1B4FD8]/60 hover:text-[#1B4FD8] cursor-pointer">#{tag}</span>
                ))}
              </div>

              {/* Related spots */}
              {t.relatedSpots.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs text-black/30 mb-2">관련 스팟</p>
                  <div className="flex flex-wrap gap-2">
                    {t.relatedSpots.map(sp => (
                      <a key={sp.spotId} href={`/spot/${sp.spotId}`}
                        className="flex items-center gap-1 text-xs border border-[#1B4FD8]/15 text-[#1B4FD8]/70 hover:text-[#1B4FD8] hover:border-[#1B4FD8]/30 rounded-full px-3 py-1 transition-colors">
                        {sp.name} <ArrowUpRight size={9}/>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Day toggle */}
              <button onClick={() => setExpanded(expanded===t.id ? null : t.id)}
                className="w-full flex items-center justify-between text-xs text-black/40 hover:text-[#1B4FD8] transition-colors mb-3 border border-black/6 rounded-xl px-4 py-2.5 hover:border-[#1B4FD8]/20">
                <span className="flex items-center gap-1.5"><MapPin size={11}/> 일정 {t.days.length}일 보기</span>
                <ChevronDown size={12} className={`transition-transform ${expanded===t.id ? "rotate-180" : ""}`} />
              </button>

              {expanded === t.id && (
                <div className="mb-4 space-y-5">
                  {t.days.map(d => (
                    <div key={d.day}>
                      <p className="text-xs font-semibold text-[#1B4FD8] mb-2">Day {d.day} · {d.title}</p>
                      <div className="space-y-2 pl-3 border-l-2 border-[#EEF2FF]">
                        {d.spots.map((sp, i) => (
                          <div key={i} className="flex gap-3">
                            <span className="text-xs text-black/30 w-12 shrink-0 pt-0.5">{sp.time}</span>
                            <div>
                              <div className="flex items-center gap-1.5 mb-0.5">
                                <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${TYPE_COLOR[sp.type]||"bg-black/5 text-black/40"}`}>{sp.type}</span>
                                <span className="text-sm font-medium">{sp.name}</span>
                              </div>
                              <p className="text-xs text-black/40">{sp.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-5">
                <button onClick={() => setOpenComment(openComment===t.id ? null : t.id)}
                  className="flex items-center gap-1.5 text-black/30 hover:text-[#1B4FD8] transition-colors">
                  <MessageCircle size={15}/>
                  <span className="text-xs">{allComments[t.id]?.length||0}</span>
                </button>
                <button onClick={() => setSaved(prev => ({...prev, [t.id]: !prev[t.id]}))}
                  className={`flex items-center gap-1.5 transition-colors ${saved[t.id] ? "text-[#1B4FD8]" : "text-black/30 hover:text-[#1B4FD8]"}`}>
                  <Bookmark size={15} fill={saved[t.id] ? "#1B4FD8" : "none"}/>
                  <span className="text-xs">{t.saves + (saved[t.id] ? 1 : 0)}</span>
                </button>
                <button className="flex items-center gap-1.5 text-black/30 hover:text-[#1B4FD8] transition-colors">
                  <Share size={15}/>
                  <span className="text-xs">공유</span>
                </button>
              </div>

              {openComment === t.id && (
                <div className="mt-4 border-t border-black/5 pt-4">
                  <div className="space-y-3 mb-3">
                    {allComments[t.id]?.length === 0 && (
                      <p className="text-xs text-black/20">아직 댓글이 없어요. 첫 댓글을 남겨보세요!</p>
                    )}
                    {allComments[t.id]?.map((c,i) => (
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
                    <input value={commentInputs[t.id]||""} onChange={e => setCommentInputs(prev => ({...prev, [t.id]: e.target.value}))}
                      onKeyDown={e => e.key==="Enter" && submitComment(t.id)}
                      placeholder="댓글 달기..."
                      className="flex-1 border border-black/8 rounded-full px-4 py-2 text-xs placeholder:text-black/20 outline-none focus:border-[#1B4FD8]/30 transition-colors"/>
                    <button onClick={() => submitComment(t.id)}
                      className="text-xs bg-[#1B4FD8] text-white px-4 py-2 rounded-full hover:bg-[#1a45c0] transition-colors">등록</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 w-full bg-white/90 backdrop-blur-md border-t border-black/5 z-50">
        <div className="max-w-2xl mx-auto flex">
          {[{label:"피드",href:"/explore",active:false},{label:"일정",href:"/trips",active:true},{label:"플랜",href:"/plan/new",active:false}].map(n => (
            <a key={n.label} href={n.href}
              className={`flex-1 py-4 text-xs font-medium text-center transition-colors ${n.active ? "text-[#1B4FD8]" : "text-black/30 hover:text-black"}`}>
              {n.label}
            </a>
          ))}
        </div>
      </div>
      <ChatBot />
</main>
  );
}
