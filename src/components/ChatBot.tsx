"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Message = { role: "user" | "assistant"; text: string };

const QUICK = ["도쿄 카페 추천해줘", "파리 3박 4일 짜줘", "혼자 여행하기 좋은 나라", "예산 100만원 동남아"];

const DUMMY_REPLIES: Record<string, string> = {
  "도쿄 카페 추천해줘": "도쿄 카페 추천이요! ☕\n\n• Fuglen Tokyo — 노르딕 감성, 토미가야\n• Koffee Mameya — 오모테산도 스페셜티 성지\n• Blue Bottle 아오야마 — 일본 1호점\n\n어느 동네 위주로 보실 건가요?",
  "파리 3박 4일 짜줘": "파리 3박 4일 추천 일정이에요! 🗼\n\nDay 1 — 마레지구 + Septime 디너\nDay 2 — 루브르 + 생제르맹 카페 투어\nDay 3 — 몽마르트르 + 에펠탑 야경\nDay 4 — 베르사유 당일치기\n\n예산이나 스타일 알려주시면 더 맞춤으로 짜드릴게요!",
  "혼자 여행하기 좋은 나라": "혼자 여행 강추 나라들이에요! 🌏\n\n• 일본 — 안전하고 혼밥 문화 최고\n• 대만 — 가깝고 저렴하고 친절함\n• 포르투갈 — 유럽 중 가성비 최강\n• 태국 — 동남아 입문으로 딱\n\n여행 스타일이 어떤 편이에요?",
  "예산 100만원 동남아": "100만원으로 동남아 충분해요! 🌴\n\n추천: 베트남 다낭 4박 5일\n• 항공 30~40만원\n• 숙소 (리조트급) 20~25만원\n• 식비+관광 20만원\n\n다낭은 바다, 음식, 카페 다 되는 조합이라 가성비 최고예요 ✈️",
};

function getReply(text: string): string {
  for (const key of Object.keys(DUMMY_REPLIES)) {
    if (text.includes(key) || key.includes(text)) return DUMMY_REPLIES[key];
  }
  return "좋은 질문이에요! ✈️ 어떤 여행을 꿈꾸고 계세요? 나라, 기간, 스타일을 알려주시면 맞춤 추천해드릴게요 😊";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "안녕하세요! 여행 AI예요 ✈️\n스팟 추천, 일정 짜기, 뭐든 물어보세요!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim() || loading) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", text: getReply(text) }]);
      setLoading(false);
    }, 800);
  };

  return (
    <>
      {/* 플로팅 버튼 */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-5 z-50 w-12 h-12 bg-[#1B4FD8] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#1a45c0] transition-all hover:scale-105 active:scale-95">
          <MessageCircle size={20} />
        </button>
      )}

      {/* 챗 패널 */}
      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[320px] h-[460px] bg-white rounded-2xl shadow-2xl border border-black/8 flex flex-col overflow-hidden">
          {/* 헤더 */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-black/5 bg-white">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#EEF2FF] flex items-center justify-center">
                <Bot size={14} className="text-[#1B4FD8]" />
              </div>
              <div>
                <p className="text-xs font-semibold">여행 AI</p>
                <p className="text-[10px] text-green-500">online</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-black/30 hover:text-black transition-colors">
              <X size={16} />
            </button>
          </div>

          {/* 메시지 영역 */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[78%] px-3 py-2 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                  m.role === "user"
                    ? "bg-[#1B4FD8] text-white rounded-br-sm"
                    : "bg-black/4 text-[#0f0f0f] rounded-bl-sm"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-black/4 rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-black/20 animate-bounce" style={{animationDelay:"0ms"}}/>
                    <span className="w-1.5 h-1.5 rounded-full bg-black/20 animate-bounce" style={{animationDelay:"150ms"}}/>
                    <span className="w-1.5 h-1.5 rounded-full bg-black/20 animate-bounce" style={{animationDelay:"300ms"}}/>
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* 빠른 질문 */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK.map(q => (
                <button key={q} onClick={() => send(q)}
                  className="shrink-0 text-[10px] border border-[#1B4FD8]/20 text-[#1B4FD8]/70 hover:border-[#1B4FD8]/50 hover:text-[#1B4FD8] rounded-full px-3 py-1.5 transition-colors whitespace-nowrap">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* 입력창 */}
          <div className="px-3 pb-3 pt-1 border-t border-black/5 flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send(input)}
              placeholder="여행 질문을 입력하세요..."
              className="flex-1 border border-black/8 rounded-full px-3 py-2 text-xs placeholder:text-black/20 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="w-8 h-8 bg-[#1B4FD8] text-white rounded-full flex items-center justify-center hover:bg-[#1a45c0] transition-colors disabled:opacity-30">
              <Send size={13} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
