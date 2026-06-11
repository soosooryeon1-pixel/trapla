"use client";
import { useState, useRef } from "react";
import { Plus, X, Check, Image, GripVertical } from "lucide-react";
import { useRouter } from "next/navigation";

type Category = "hotel" | "restaurant" | "cafe";
interface Card { id: string; name: string; fields: Record<string, string>; photos: string[]; }
interface DayItem { id: string; cardId: string; cat: Category; name: string; }
interface Day { id: string; title: string; items: DayItem[]; }

const FIELDS = {
  hotel: [
    { key:"price", label:"💰 가격" },
    { key:"room", label:"🛏️ 방 종류" },
    { key:"breakfast", label:"🍳 조식" },
    { key:"checkin", label:"⏰ 체크인/아웃" },
    { key:"cancel", label:"🔄 취소 정책" },
    { key:"rating", label:"⭐ 성급" },
    { key:"feature", label:"🛎️ 특징" },
  ],
  restaurant: [
    { key:"price", label:"💰 가격대" },
    { key:"signature", label:"🌟 시그니처" },
    { key:"cuisine", label:"🍴 요리 종류" },
    { key:"hours", label:"⏰ 영업시간" },
    { key:"reservation", label:"📅 예약" },
    { key:"feature", label:"🛎️ 특징" },
  ],
  cafe: [
    { key:"coffee_price", label:"☕ 커피 가격" },
    { key:"signature", label:"🌟 시그니처" },
    { key:"non_coffee", label:"🧃 논커피" },
    { key:"food", label:"🥐 푸드" },
    { key:"hours", label:"⏰ 영업시간" },
    { key:"feature", label:"🛎️ 특징" },
  ],
};

const LABELS: Record<Category, string> = { hotel:"호텔", restaurant:"식당", cafe:"카페" };
const CAT_COLOR: Record<Category, string> = { hotel:"text-purple-500", restaurant:"text-orange-500", cafe:"text-[#1B4FD8]" };
const CAT_BG: Record<Category, string> = { hotel:"bg-purple-50 text-purple-500", restaurant:"bg-orange-50 text-orange-500", cafe:"bg-blue-50 text-[#1B4FD8]" };
const CAT_BORDER: Record<Category, string> = { hotel:"border-purple-200", restaurant:"border-orange-200", cafe:"border-blue-200" };

export default function NewPlan() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [activeTab, setActiveTab] = useState<Category>("hotel");
  const [cards, setCards] = useState<Record<Category, Card[]>>({ hotel:[], restaurant:[], cafe:[] });
  const [winners, setWinners] = useState<Record<Category, string[]>>({ hotel:[], restaurant:[], cafe:[] });
  const [activeRows, setActiveRows] = useState<Record<Category, string[]>>({
    hotel: ["price", "cancel"],
    restaurant: ["price", "hours"],
    cafe: ["coffee_price", "hours"],
  });
  const [days, setDays] = useState<Day[]>([{ id:"1", title:"Day 1", items:[] }]);
  const [dragging, setDragging] = useState<{cardId:string, cat:Category, name:string}|null>(null);
  const fileRefs = useRef<Record<string, HTMLInputElement|null>>({});

  const addCard = (cat: Category) => setCards(prev => ({ ...prev, [cat]: [...prev[cat], { id:crypto.randomUUID(), name:"", fields:{}, photos:[] }] }));
  const updateName = (cat: Category, id: string, v: string) => setCards(prev => ({ ...prev, [cat]: prev[cat].map(c => c.id===id ? {...c, name:v} : c) }));
  const updateField = (cat: Category, id: string, key: string, v: string) => setCards(prev => ({ ...prev, [cat]: prev[cat].map(c => c.id===id ? {...c, fields:{...c.fields,[key]:v}} : c) }));
  const removeCard = (cat: Category, id: string) => {
    setCards(prev => ({ ...prev, [cat]: prev[cat].filter(c => c.id!==id) }));
    setWinners(prev => ({ ...prev, [cat]: prev[cat].filter(w => w!==id) }));
  };
  const toggleRow = (cat: Category, key: string) => setActiveRows(prev => ({ ...prev, [cat]: prev[cat].includes(key) ? prev[cat].filter(k=>k!==key) : [...prev[cat], key] }));
  const toggleWinner = (cat: Category, id: string) => setWinners(prev => ({ ...prev, [cat]: prev[cat].includes(id) ? prev[cat].filter(w=>w!==id) : [...prev[cat], id] }));

  const handlePhoto = (cat: Category, id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files||[]);
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = ev => setCards(prev => ({ ...prev, [cat]: prev[cat].map(c => c.id===id && c.photos.length<4 ? {...c, photos:[...c.photos, ev.target?.result as string]} : c) }));
      reader.readAsDataURL(f);
    });
  };
  const removePhoto = (cat: Category, id: string, idx: number) => setCards(prev => ({ ...prev, [cat]: prev[cat].map(c => c.id===id ? {...c, photos:c.photos.filter((_,i)=>i!==idx)} : c) }));

  const addDay = () => {
    const newId = String(days.length + 1);
    setDays(prev => [...prev, { id:newId, title:`Day ${newId}`, items:[] }]);
  };
  const removeDay = (id: string) => setDays(prev => prev.filter(d => d.id!==id));
  const updateDayTitle = (id: string, t: string) => setDays(prev => prev.map(d => d.id===id ? {...d, title:t} : d));
  const dropToDay = (dayId: string) => {
    if (!dragging) return;
    setDays(prev => prev.map(d => d.id===dayId ? { ...d, items:[...d.items, { id:crypto.randomUUID(), cardId:dragging.cardId, cat:dragging.cat, name:dragging.name }] } : d));
    setDragging(null);
  };
  const removeItemFromDay = (dayId: string, itemId: string) => setDays(prev => prev.map(d => d.id===dayId ? {...d, items:d.items.filter(i=>i.id!==itemId)} : d));

  const openDay = (day: Day) => {
    localStorage.setItem("tripnote_day", JSON.stringify(day));
    router.push(`/plan/day/${day.id}`);
  };

  const allWinners = (["hotel","restaurant","cafe"] as Category[]).flatMap(cat =>
    winners[cat].map(id => {
      const card = cards[cat].find(c => c.id===id);
      return card ? { cardId:id, cat, name:card.name } : null;
    }).filter(Boolean) as {cardId:string, cat:Category, name:string}[]
  );

  const renderTable = (cat: Category) => {
    const catCards = cards[cat];
    const activeFields = FIELDS[cat].filter(f => activeRows[cat].includes(f.key));

    if (catCards.length === 0) return (
      <div className="flex flex-col items-center py-12 gap-3">
        <p className="text-black/20 text-sm">아직 추가된 {LABELS[cat]}이 없어요</p>
        <button onClick={() => addCard(cat)} className="flex items-center gap-2 border border-black/8 rounded-full px-4 py-2 text-sm text-black/40 hover:text-[#1B4FD8] hover:border-[#1B4FD8]/30 transition-colors">
          <Plus size={13}/> {LABELS[cat]} 추가
        </button>
      </div>
    );

    return (
      <div>
        <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-black/5">
          <span className="text-xs text-black/30 self-center mr-1">보기 항목:</span>
          {FIELDS[cat].map(f => (
            <button key={f.key} onClick={() => toggleRow(cat, f.key)}
              className={"text-xs px-3 py-1.5 rounded-full border transition-colors " + (activeRows[cat].includes(f.key) ? "bg-[#1B4FD8] text-white border-[#1B4FD8]" : "border-black/10 text-black/40 hover:border-[#1B4FD8]/30")}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table style={{minWidth:`${catCards.length*220+140}px`}} className="w-full">
            <thead>
              <tr className="border-b border-black/5">
                <td className="w-36 py-3 pr-4 text-xs text-black/30 shrink-0">항목</td>
                {catCards.map(card => (
                  <th key={card.id} style={{minWidth:"200px",width:"200px"}} className="py-3 px-4 text-left align-top">
                    <div className="flex items-center gap-1.5">
                      <input value={card.name} onChange={e => updateName(cat, card.id, e.target.value)}
                        placeholder={LABELS[cat]+"명"}
                        className="text-sm font-semibold bg-transparent outline-none placeholder:text-black/15 w-full"/>
                      <button onClick={() => toggleWinner(cat, card.id)}
                        className={"w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors " + (winners[cat].includes(card.id) ? "bg-green-500 border-green-500 text-white" : "border-black/15 text-black/20 hover:border-green-400")}>
                        <Check size={10}/>
                      </button>
                      <button onClick={() => removeCard(cat, card.id)} className="text-black/15 hover:text-black/40 transition-colors shrink-0"><X size={13}/></button>
                    </div>
                    {winners[cat].includes(card.id) && <p className="text-xs text-green-500 mt-0.5 font-medium">✓ 최종 선택</p>}
                  </th>
                ))}
                <th className="py-3 px-4 align-top">
                  <button onClick={() => addCard(cat)} className="text-black/20 hover:text-[#1B4FD8] transition-colors"><Plus size={16}/></button>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black/4">
                <td className="py-3 pr-4 text-xs text-black/40 font-medium">📷 사진</td>
                {catCards.map(card => (
                  <td key={card.id} className={"py-3 px-4 " + (winners[cat].includes(card.id) ? "bg-green-50" : "")}>
                    <div className="flex gap-1.5 flex-wrap">
                      {card.photos.map((p,i) => (
                        <div key={i} className="relative w-14 h-14 rounded-lg overflow-hidden border border-black/8">
                          <img src={p} alt="" className="w-full h-full object-cover"/>
                          <button onClick={() => removePhoto(cat, card.id, i)} className="absolute top-0.5 right-0.5 bg-black/50 rounded-full p-0.5 text-white"><X size={8}/></button>
                        </div>
                      ))}
                      {card.photos.length < 4 && (
                        <button onClick={() => fileRefs.current[card.id]?.click()}
                          className="w-14 h-14 rounded-lg border border-dashed border-black/15 flex items-center justify-center text-black/20 hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8] transition-colors">
                          <Image size={14}/>
                        </button>
                      )}
                    </div>
                    <input ref={el => { fileRefs.current[card.id] = el; }} type="file" accept="image/*" multiple className="hidden" onChange={e => handlePhoto(cat, card.id, e)}/>
                  </td>
                ))}
                <td/>
              </tr>
              {activeFields.map((f, fi) => (
                <tr key={f.key} className={"border-b border-black/4 " + (fi%2===0 ? "bg-black/1" : "")}>
                  <td className="py-3 pr-4 text-xs text-black/40 font-medium whitespace-nowrap">{f.label}</td>
                  {catCards.map(card => (
                    <td key={card.id} className={"py-3 px-4 " + (winners[cat].includes(card.id) ? "bg-green-50" : "")}>
                      <input value={card.fields[f.key]||""} onChange={e => updateField(cat, card.id, f.key, e.target.value)}
                        placeholder="입력" className="w-full text-sm bg-transparent outline-none placeholder:text-black/10"/>
                    </td>
                  ))}
                  <td/>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f]">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-[#1B4FD8]">tripnote</a>
          <button className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">저장하기</button>
        </div>
      </nav>

      <div className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
        <div className="mb-10">
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="여행 제목을 입력하세요"
            className="w-full bg-transparent text-4xl font-semibold placeholder:text-black/12 outline-none mb-3"/>
          <input value={destination} onChange={e => setDestination(e.target.value)} placeholder="목적지 — 예: 시드니, 호주 · 2025년 3월"
            className="w-full bg-transparent text-black/35 placeholder:text-black/15 outline-none text-sm"/>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-black/5"/>
          <span className="text-xs text-black/30 uppercase tracking-widest">비교</span>
          <div className="h-px flex-1 bg-black/5"/>
        </div>

        <div className="flex border-b border-black/5 mb-6">
          {(["hotel","restaurant","cafe"] as Category[]).map(cat => (
            <button key={cat} onClick={() => setActiveTab(cat)}
              className={"px-5 py-3 text-sm font-medium border-b-2 transition-colors " + (activeTab===cat ? "border-[#1B4FD8] " + CAT_COLOR[cat] : "border-transparent text-black/30 hover:text-black")}>
              {LABELS[cat]}
              {cards[cat].length > 0 && (
                <span className={"ml-1.5 text-xs px-1.5 py-0.5 rounded-full " + CAT_BG[cat]}>
                  {cards[cat].length}{winners[cat].length > 0 ? ` (${winners[cat].length}✓)` : ""}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="border border-black/6 rounded-2xl p-6 mb-4">
          {renderTable(activeTab)}
        </div>

        <div className="flex items-center gap-3 mt-14 mb-6">
          <div className="h-px flex-1 bg-black/5"/>
          <span className="text-xs text-black/30 uppercase tracking-widest">일정 조립</span>
          <div className="h-px flex-1 bg-black/5"/>
        </div>

        {allWinners.length > 0 ? (
          <div className="mb-6">
            <p className="text-xs text-black/30 mb-3">최종 선택된 항목을 Day 칸에 끌어다 놓으세요</p>
            <div className="flex flex-wrap gap-2">
              {allWinners.map(w => (
                <div key={w.cardId} draggable
                  onDragStart={() => setDragging(w)}
                  onDragEnd={() => setDragging(null)}
                  className={"flex items-center gap-2 border rounded-full px-3 py-1.5 text-xs cursor-grab active:cursor-grabbing transition-colors select-none " + CAT_BORDER[w.cat]}>
                  <GripVertical size={10} className="text-black/20"/>
                  <span className={"font-medium " + CAT_COLOR[w.cat]}>{LABELS[w.cat]}</span>
                  <span>{w.name || "이름 없음"}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-black/20 mb-6">비교 섹션에서 ✓ 버튼으로 최종 선택하면 여기에 나타나요</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {days.map(day => (
            <div key={day.id}
              onDragOver={e => e.preventDefault()}
              onDrop={() => dropToDay(day.id)}
              className={"border rounded-2xl p-4 min-h-40 transition-colors " + (dragging ? "border-[#1B4FD8]/30 bg-blue-50/30" : "border-black/6 hover:border-black/10")}>
              <div className="flex items-center justify-between mb-3">
                <input value={day.title} onChange={e => updateDayTitle(day.id, e.target.value)}
                  className="text-sm font-semibold bg-transparent outline-none w-full"
                  onClick={e => e.stopPropagation()}/>
                {days.length > 1 && (
                  <button onClick={e => { e.stopPropagation(); removeDay(day.id); }} className="text-black/15 hover:text-black/40 transition-colors shrink-0"><X size={13}/></button>
                )}
              </div>
              <div className="space-y-1.5 mb-3">
                {day.items.length === 0 && (
                  <p className="text-xs text-black/15 text-center py-2">여기에 드래그</p>
                )}
                {day.items.map(item => (
                  <div key={item.id} className={"flex items-center justify-between rounded-xl px-3 py-2 " + CAT_BG[item.cat].split(" ")[0]}>
                    <div className="flex items-center gap-2">
                      <span className={"text-xs font-medium " + CAT_COLOR[item.cat]}>{LABELS[item.cat]}</span>
                      <span className="text-xs text-black/60">{item.name}</span>
                    </div>
                    <button onClick={() => removeItemFromDay(day.id, item.id)} className="text-black/20 hover:text-black/50 transition-colors"><X size={11}/></button>
                  </div>
                ))}
              </div>
              {/* 시간대별 일정 버튼 */}
              <button onClick={() => openDay(day)}
                className="w-full text-xs text-[#1B4FD8]/50 hover:text-[#1B4FD8] border border-dashed border-[#1B4FD8]/15 hover:border-[#1B4FD8]/30 rounded-xl py-2 transition-colors mt-1">
                🕐 시간대별 일정 짜기 →
              </button>
            </div>
          ))}

          <button onClick={addDay}
            className="border border-dashed border-black/10 rounded-2xl p-4 min-h-40 flex flex-col items-center justify-center gap-2 text-black/20 hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8] transition-colors">
            <Plus size={18}/>
            <span className="text-xs">Day 추가</span>
          </button>
        </div>
      </div>
    </main>
  );
}
