"use client";
import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { Plus, ArrowLeft, GripVertical, X } from "lucide-react";

interface TrainCar {
  id: string;
  category: string;
  name: string;
  memo: string;
  duration: number; // 1~6 (시간)
  startTime: string;
}

const CATEGORIES = ["호텔", "식당", "카페", "핫플", "이동", "기타"];
const CAT_EMOJI: Record<string, string> = {
  "호텔":"🏨", "식당":"🍽️", "카페":"☕", "핫플":"📍", "이동":"🚗", "기타":"✨"
};
const CAT_GRADIENT: Record<string, string> = {
  "호텔":"from-purple-300 to-purple-200",
  "식당":"from-orange-300 to-orange-200",
  "카페":"from-blue-300 to-blue-200",
  "핫플":"from-green-300 to-green-200",
  "이동":"from-gray-300 to-gray-200",
  "기타":"from-pink-300 to-pink-200",
};
const CAT_BG: Record<string, string> = {
  "호텔":"bg-purple-50", "식당":"bg-orange-50", "카페":"bg-blue-50",
  "핫플":"bg-green-50", "이동":"bg-gray-50", "기타":"bg-pink-50",
};
const CAT_TEXT: Record<string, string> = {
  "호텔":"text-purple-600", "식당":"text-orange-600", "카페":"text-blue-600",
  "핫플":"text-green-600", "이동":"text-gray-500", "기타":"text-pink-600",
};
const CAT_MAP: Record<string, string> = { "hotel":"호텔", "restaurant":"식당", "cafe":"카페" };
const BASE_W = 120; // px per hour

export default function DayDetail() {
  const { id } = useParams();
  const [dayTitle, setDayTitle] = useState(`Day ${id}`);
  const [cars, setCars] = useState<TrainCar[]>([]);
  const [selected, setSelected] = useState<string|null>(null);
  const [resizing, setResizing] = useState<{id:string, startX:number, startDur:number}|null>(null);
  const [draggingIdx, setDraggingIdx] = useState<number|null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number|null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("tripnote_day");
      if (raw) {
        const day = JSON.parse(raw);
        setDayTitle(day.title || `Day ${id}`);
        if (day.items?.length > 0) {
          const times = ["09:00","11:00","13:00","15:00","17:00","19:00","08:00","10:00"];
          setCars(day.items.map((item: any, idx: number) => ({
            id: crypto.randomUUID(),
            category: CAT_MAP[item.cat] || "기타",
            name: item.name || "",
            memo: "",
            duration: item.cat === "hotel" ? 3 : 2,
            startTime: times[idx % times.length],
          })));
        }
      }
    } catch(e) {}
  }, [id]);

  const addCar = () => setCars(prev => [...prev, {
    id: crypto.randomUUID(), category:"기타", name:"", memo:"", duration:2, startTime:"09:00"
  }]);

  const updateCar = (id: string, key: keyof TrainCar, value: any) =>
    setCars(prev => prev.map(c => c.id===id ? {...c, [key]:value} : c));

  const removeCar = (id: string) => {
    setCars(prev => prev.filter(c => c.id!==id));
    setSelected(null);
  };

  // 리사이즈
  const onResizeStart = (e: React.MouseEvent, id: string, dur: number) => {
    e.preventDefault();
    e.stopPropagation();
    setResizing({id, startX:e.clientX, startDur:dur});
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (resizing) {
      const dx = e.clientX - resizing.startX;
      const delta = Math.round(dx / BASE_W);
      const newDur = Math.max(1, Math.min(8, resizing.startDur + delta));
      setCars(prev => prev.map(c => c.id===resizing.id ? {...c, duration:newDur} : c));
    }
  };

  const onMouseUp = () => setResizing(null);

  // 드래그 순서 변경
  const onDragStart = (idx: number) => setDraggingIdx(idx);
  const onDragOver = (idx: number) => setDragOverIdx(idx);
  const onDrop = () => {
    if (draggingIdx===null || dragOverIdx===null || draggingIdx===dragOverIdx) {
      setDraggingIdx(null); setDragOverIdx(null); return;
    }
    const newCars = [...cars];
    const [moved] = newCars.splice(draggingIdx, 1);
    newCars.splice(dragOverIdx, 0, moved);
    setCars(newCars);
    setDraggingIdx(null); setDragOverIdx(null);
  };

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#0f0f0f]"
      onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-full px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => window.history.back()} className="text-black/40 hover:text-black transition-colors">
              <ArrowLeft size={18}/>
            </button>
            <input value={dayTitle} onChange={e => setDayTitle(e.target.value)}
              className="text-base font-semibold bg-transparent outline-none"/>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={addCar}
              className="flex items-center gap-1.5 text-sm text-[#1B4FD8] border border-[#1B4FD8]/20 px-3 py-1.5 rounded-full hover:bg-[#EEF2FF] transition-colors">
              <Plus size={13}/> 칸 추가
            </button>
            <button className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">저장</button>
          </div>
        </div>
      </nav>

      <div className="pt-20 pb-32 px-6">
        {cars.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3">
            <p className="text-4xl">🚂</p>
            <p className="text-black/30 text-sm">칸 추가 버튼으로 일정을 만들어보세요</p>
            <button onClick={addCar} className="flex items-center gap-2 border border-black/8 rounded-full px-4 py-2 text-sm text-black/40 hover:text-[#1B4FD8] hover:border-[#1B4FD8]/30 transition-colors">
              <Plus size={13}/> 첫 번째 칸 추가
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {/* 기차 레일 */}
            <div className="flex items-center gap-0 overflow-x-auto pb-4"
              style={{minHeight:"200px"}}>

              {/* 기관차 */}
              <div className="shrink-0 flex flex-col items-center justify-center w-16 h-32 mr-2">
                <div className="text-4xl">🚂</div>
                <p className="text-xs text-black/30 mt-1 whitespace-nowrap">{dayTitle}</p>
              </div>

              {/* 연결 */}
              <div className="shrink-0 flex items-center">
                <div className="w-4 h-2 bg-black/15 rounded-sm"/>
              </div>

              {/* 칸들 */}
              {cars.map((car, idx) => {
                const w = car.duration * BASE_W;
                const isSelected = selected === car.id;
                const isDragging = draggingIdx === idx;
                const isDragOver = dragOverIdx === idx;

                return (
                  <div key={car.id} className="flex items-center shrink-0">
                    {/* 칸 */}
                    <div
                      draggable
                      onDragStart={() => onDragStart(idx)}
                      onDragOver={e => { e.preventDefault(); onDragOver(idx); }}
                      onDrop={onDrop}
                      onClick={() => setSelected(isSelected ? null : car.id)}
                      style={{
                        width: `${w}px`,
                        opacity: isDragging ? 0.5 : 1,
                        outline: isDragOver ? "2px dashed #1B4FD8" : "none",
                      }}
                      className={"relative h-40 rounded-2xl cursor-pointer select-none transition-all duration-150 " +
                        (isSelected ? "ring-2 ring-[#1B4FD8] shadow-xl scale-105 " : "shadow-md hover:shadow-lg hover:scale-102 ") +
                        CAT_BG[car.category]}>

                      {/* 상단 그라데이션 바 */}
                      <div className={"h-2 rounded-t-2xl bg-gradient-to-r " + CAT_GRADIENT[car.category]}/>

                      <div className="p-3 h-full flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-1">
                            <span className="text-2xl">{CAT_EMOJI[car.category]}</span>
                            {isSelected && (
                              <button onClick={e => { e.stopPropagation(); removeCar(car.id); }}
                                className="text-black/30 hover:text-black/60 transition-colors">
                                <X size={13}/>
                              </button>
                            )}
                          </div>

                          {isSelected ? (
                            <input value={car.name}
                              onChange={e => updateCar(car.id,"name",e.target.value)}
                              onClick={e => e.stopPropagation()}
                              placeholder="장소명"
                              className={"w-full text-sm font-semibold bg-transparent outline-none placeholder:opacity-30 " + CAT_TEXT[car.category]}
                              autoFocus/>
                          ) : (
                            <p className={"text-sm font-semibold truncate " + CAT_TEXT[car.category]}>
                              {car.name || "장소명 입력"}
                            </p>
                          )}

                          {isSelected ? (
                            <input value={car.startTime}
                              onChange={e => updateCar(car.id,"startTime",e.target.value)}
                              onClick={e => e.stopPropagation()}
                              placeholder="09:00"
                              className="text-xs text-black/40 bg-transparent outline-none w-16 mt-0.5"/>
                          ) : (
                            <p className="text-xs text-black/40 mt-0.5">{car.startTime} · {car.duration}시간</p>
                          )}
                        </div>

                        {/* 카테고리 선택 (선택시) */}
                        {isSelected && (
                          <div className="flex gap-1 flex-wrap mt-1" onClick={e => e.stopPropagation()}>
                            {CATEGORIES.map(c => (
                              <button key={c} onClick={() => updateCar(car.id,"category",c)}
                                className={"text-xs px-1.5 py-0.5 rounded-full transition-colors " +
                                  (car.category===c ? "bg-black/15 font-medium" : "bg-black/5 opacity-50 hover:opacity-100")}>
                                {CAT_EMOJI[c]}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* 드래그 핸들 */}
                        <div className="flex items-center justify-center opacity-20">
                          <GripVertical size={12}/>
                        </div>
                      </div>

                      {/* 리사이즈 핸들 (오른쪽) */}
                      <div
                        style={{position:"absolute", right:0, top:0, bottom:0, width:"16px", cursor:"ew-resize", zIndex:10}}
                        onMouseDown={e => onResizeStart(e, car.id, car.duration)}
                        onClick={e => e.stopPropagation()}
                        className="flex items-center justify-center opacity-0 hover:opacity-60 transition-opacity rounded-r-2xl hover:bg-black/10">
                        <div className="w-0.5 h-8 rounded-full bg-black/40"/>
                      </div>

                      {/* 바퀴 */}
                      <div className="absolute -bottom-2 left-4 right-4 flex justify-between">
                        <div className="w-4 h-4 rounded-full bg-black/20 border-2 border-white"/>
                        <div className="w-4 h-4 rounded-full bg-black/20 border-2 border-white"/>
                      </div>
                    </div>

                    {/* 연결 고리 */}
                    {idx < cars.length - 1 && (
                      <div className="shrink-0 flex items-center mx-0.5">
                        <div className="w-4 h-2 bg-black/15 rounded-sm"/>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* 마지막 추가 버튼 칸 */}
              <div className="flex items-center shrink-0 ml-2">
                <div className="w-4 h-2 bg-black/10 rounded-sm mr-0.5"/>
                <button onClick={addCar}
                  className="w-24 h-40 rounded-2xl border-2 border-dashed border-black/10 flex flex-col items-center justify-center gap-2 text-black/20 hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8] transition-colors">
                  <Plus size={20}/>
                  <span className="text-xs">칸 추가</span>
                </button>
              </div>
            </div>

            {/* 레일 */}
            <div className="flex items-center gap-1 overflow-x-hidden">
              <div className="h-1.5 w-full bg-black/8 rounded-full"/>
            </div>

            {/* 선택된 칸 메모 */}
            {selected && (
              <div className="mt-4 border border-black/6 rounded-2xl p-4 bg-white">
                <p className="text-xs text-black/30 mb-2">📝 메모</p>
                <textarea
                  value={cars.find(c=>c.id===selected)?.memo||""}
                  onChange={e => updateCar(selected,"memo",e.target.value)}
                  placeholder="예약 정보, 주소, 준비물 등 메모하세요..."
                  rows={3}
                  className="w-full text-sm bg-transparent outline-none placeholder:text-black/15 resize-none"/>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
