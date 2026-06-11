"use client";
import { useState } from "react";
import { ArrowLeft, Bookmark, MessageCircle, Share } from "lucide-react";
import { useParams } from "next/navigation";

const SPOTS: Record<string, any> = {
  "1": { id:"1", user:"jihye_travels", flag:"🇦🇺", city:"시드니", category:"카페", name:"Single O Roasters", area:"Surry Hills", desc:"시드니 오면 무조건 여기. 드립커피 퀄리티가 넘사벽이고 공간도 너무 힙함. 아보카도 토스트 조합 강추.", price:"$6 AUD", hours:"7am–4pm", tags:["스페셜티커피","힙한공간"], saves:284, comments:[{user:"travel_k",text:"저도 다녀왔는데 진짜 맞아요 ㅠㅠ"},{user:"minjung_j",text:"예약 필요한가요?"}] },
  "2": { id:"2", user:"paris_foodie", flag:"🇫🇷", city:"파리", category:"레스토랑", name:"Septime", area:"11th arrondissement", desc:"파리 최고의 비스트로 중 하나. 예약 필수지만 그만한 값어치. 코스 요리 퀄리티가 미쉐린급.", price:"€€€", hours:"12pm–2pm, 7pm–10pm", tags:["미쉐린","파인다이닝"], saves:512, comments:[{user:"foodie_seoul",text:"몇 주 전에 예약해야 하나요?"}] },
  "3": { id:"3", user:"tokyo_explorer", flag:"🇯🇵", city:"도쿄", category:"카페", name:"Fuglen Tokyo", area:"Tomigaya, Shibuya", desc:"노르웨이 감성 카페가 도쿄에. 빈티지 가구랑 스페셜티 커피의 조합. 저녁엔 바로 변신.", price:"¥800~", hours:"8am–10pm", tags:["노르딕감성","스페셜티"], saves:391, comments:[] },
  "4": { id:"4", user:"sydney_local", flag:"🇦🇺", city:"시드니", category:"핫플", name:"Bondi to Coogee Walk", area:"Bondi Beach", desc:"시드니 필수 코스. 6km 해안 트레킹인데 중간중간 카페, 수영 스팟 다 있음. 아침 일찍 가야 사람 없음.", price:"무료", hours:"24시간", tags:["뷰맛집","트레킹"], saves:847, comments:[] },
  "5": { id:"5", user:"jihye_travels", flag:"🇦🇺", city:"시드니", category:"호텔", name:"Park Hyatt Sydney", area:"The Rocks", desc:"오페라하우스 뷰가 진짜임. 사진으로 봤던 그 뷰가 방에서 그대로 보임. 조식 뷔페도 강추.", price:"$750 AUD~/박", hours:"체크인 3pm", tags:["오페라하우스뷰","럭셔리"], saves:623, comments:[] },
  "6": { id:"6", user:"tokyo_explorer", flag:"🇯🇵", city:"오사카", category:"레스토랑", name:"Ichiran Ramen", area:"Dotonbori", desc:"1인 칸막이 라멘집. 혼자 여행자한테 최고. 커스텀 옵션도 많고 진짜 맛있음.", price:"¥1,200~", hours:"24시간", tags:["혼밥","라멘"], saves:1203, comments:[{user:"ramen_lover",text:"도쿄점이랑 어디가 더 맛있어요?"}] },
};

const CATEGORY_COLOR: Record<string,string> = {
  "카페":"bg-[#EEF2FF] text-[#1B4FD8]",
  "레스토랑":"bg-[#FFF7ED] text-orange-600",
  "핫플":"bg-[#F0FDF4] text-green-600",
  "호텔":"bg-[#FDF4FF] text-purple-600",
};

export default function SpotDetail() {
  const { id } = useParams();
  const s = SPOTS[id as string];
  const [saved, setSaved] = useState(false);
  const [comments, setComments] = useState(s?.comments || []);
  const [input, setInput] = useState("");

  if (!s) return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <p className="text-black/30 text-sm">스팟을 찾을 수 없어요</p>
    </main>
  );

  const submit = () => {
    if (!input.trim()) return;
    setComments((prev: any[]) => [...prev, {user:"나", text:input.trim()}]);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f]">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center gap-3">
          <button onClick={() => window.history.back()} className="text-black/40 hover:text-black transition-colors">
            <ArrowLeft size={18}/>
          </button>
          <span className="text-sm font-medium">스팟</span>
        </div>
      </nav>
      <div className="pt-20 pb-32 max-w-2xl mx-auto px-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-9 h-9 rounded-full bg-[#EEF2FF] flex items-center justify-center text-sm font-semibold text-[#1B4FD8]">
            {s.user[0].toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium">@{s.user}</p>
            <p className="text-xs text-black/30">{s.flag} {s.city}</p>
          </div>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${CATEGORY_COLOR[s.category]||"bg-black/5 text-black/40"}`}>{s.category}</span>
        <h1 className="text-2xl font-semibold mt-3 mb-1">{s.name}</h1>
        <p className="text-sm text-black/30 mb-4">{s.area}</p>
        <p className="text-sm text-black/70 leading-relaxed mb-5">{s.desc}</p>
        <div className="flex gap-2 mb-4">
          <span className="text-xs bg-black/4 rounded-full px-3 py-1.5 text-black/50">💰 {s.price}</span>
          <span className="text-xs bg-black/4 rounded-full px-3 py-1.5 text-black/50">⏰ {s.hours}</span>
        </div>
        <div className="flex gap-2 mb-6">
          {s.tags.map((t: string) => (
            <span key={t} className="text-xs text-[#1B4FD8]/60">#{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-5 pb-6 border-b border-black/5">
          <button onClick={() => setSaved(!saved)}
            className={`flex items-center gap-1.5 transition-colors ${saved ? "text-[#1B4FD8]" : "text-black/30 hover:text-[#1B4FD8]"}`}>
            <Bookmark size={16} fill={saved ? "#1B4FD8" : "none"}/>
            <span className="text-xs">{s.saves + (saved ? 1 : 0)}</span>
          </button>
          <button className="flex items-center gap-1.5 text-black/30 hover:text-[#1B4FD8] transition-colors">
            <Share size={16}/>
            <span className="text-xs">공유</span>
          </button>
        </div>
        <div className="pt-6">
          <p className="text-sm font-medium mb-4 flex items-center gap-1.5">
            <MessageCircle size={14}/> 댓글 {comments.length}
          </p>
          <div className="space-y-4 mb-6">
            {comments.length === 0 && (
              <p className="text-xs text-black/20">아직 댓글이 없어요. 첫 댓글을 남겨보세요!</p>
            )}
            {comments.map((c: any, i: number) => (
              <div key={i} className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#EEF2FF] flex items-center justify-center text-xs font-semibold text-[#1B4FD8] shrink-0">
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
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key==="Enter" && submit()}
              placeholder="댓글 달기..."
              className="flex-1 border border-black/8 rounded-full px-4 py-2.5 text-xs placeholder:text-black/20 outline-none focus:border-[#1B4FD8]/30 transition-colors"/>
            <button onClick={submit}
              className="text-xs bg-[#1B4FD8] text-white px-4 py-2.5 rounded-full hover:bg-[#1a45c0] transition-colors">등록</button>
          </div>
        </div>
      </div>
    </main>
  );
}
