"use client";
import { useState, useRef } from "react";
import { X, Plus, MapPin, Clock, DollarSign, Image } from "lucide-react";

const CATEGORIES = ["카페", "레스토랑", "핫플", "호텔", "바/펍", "쇼핑"];

export default function NewSpot() {
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [hours, setHours] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags(prev => [...prev, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(f => {
      const reader = new FileReader();
      reader.onload = ev => setPhotos(prev => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(f);
    });
  };

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f]">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-[#1B4FD8]">tripnote</a>
          <button className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">공유하기</button>
        </div>
      </nav>

      <div className="pt-28 pb-32 px-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold mb-8">스팟 공유하기</h1>

        {/* Category */}
        <div className="mb-6">
          <label className="block text-xs text-black/30 uppercase tracking-widest mb-3">카테고리</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${category === c ? "bg-[#1B4FD8] text-white border-[#1B4FD8]" : "border-black/10 text-black/40 hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8]"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Photos */}
        <div className="mb-6">
          <label className="block text-xs text-black/30 uppercase tracking-widest mb-3">사진 (장소/음식만)</label>
          <div className="flex gap-3 flex-wrap">
            {photos.map((p, i) => (
              <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-black/8">
                <img src={p} alt="" className="w-full h-full object-cover" />
                <button onClick={() => setPhotos(prev => prev.filter((_, j) => j !== i))}
                  className="absolute top-1 right-1 bg-black/50 rounded-full p-0.5 text-white hover:bg-black/70 transition-colors">
                  <X size={10} />
                </button>
              </div>
            ))}
            {photos.length < 5 && (
              <button onClick={() => fileRef.current?.click()}
                className="w-24 h-24 rounded-xl border border-dashed border-black/15 flex flex-col items-center justify-center gap-1 text-black/25 hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8] transition-colors">
                <Image size={18} />
                <span className="text-xs">추가</span>
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhoto} />
          <p className="text-xs text-black/20 mt-2">얼굴/몸 사진은 업로드할 수 없어요 · 최대 5장</p>
        </div>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-xs text-black/30 uppercase tracking-widest mb-2">장소명</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Single O Roasters"
            className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
        </div>

        {/* Location */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-xs text-black/30 uppercase tracking-widest mb-2"><MapPin size={10} className="inline mr-1" />지역</label>
            <input value={area} onChange={e => setArea(e.target.value)} placeholder="Surry Hills"
              className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
          </div>
          <div>
            <label className="block text-xs text-black/30 uppercase tracking-widest mb-2">도시</label>
            <input value={city} onChange={e => setCity(e.target.value)} placeholder="시드니, 호주 🇦🇺"
              className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
          </div>
        </div>

        {/* Desc */}
        <div className="mb-4">
          <label className="block text-xs text-black/30 uppercase tracking-widest mb-2">한줄 추천</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="여기 진짜 강추하는 이유를 솔직하게 써주세요..."
            rows={3}
            className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors resize-none" />
        </div>

        {/* Price & Hours */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-xs text-black/30 uppercase tracking-widest mb-2"><DollarSign size={10} className="inline mr-1" />가격</label>
            <input value={price} onChange={e => setPrice(e.target.value)} placeholder="$6 AUD"
              className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
          </div>
          <div>
            <label className="block text-xs text-black/30 uppercase tracking-widest mb-2"><Clock size={10} className="inline mr-1" />영업시간</label>
            <input value={hours} onChange={e => setHours(e.target.value)} placeholder="7am – 4pm"
              className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
          </div>
        </div>

        {/* Tags */}
        <div className="mb-8">
          <label className="block text-xs text-black/30 uppercase tracking-widest mb-2">태그</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map(t => (
              <span key={t} className="flex items-center gap-1 text-xs bg-[#EEF2FF] text-[#1B4FD8] px-3 py-1 rounded-full">
                #{t}
                <button onClick={() => setTags(prev => prev.filter(x => x !== t))}><X size={10} /></button>
              </span>
            ))}
          </div>
          <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag}
            placeholder="태그 입력 후 엔터 (예: 스페셜티커피)"
            className="w-full border border-black/8 rounded-xl px-4 py-3 text-sm placeholder:text-black/15 outline-none focus:border-[#1B4FD8]/30 transition-colors" />
        </div>
      </div>
    </main>
  );
}
