"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { MapPin, Calendar, Bookmark } from "lucide-react";

const USERS: Record<string, any> = {
  "jihye_travels": {
    name: "지혜", username: "jihye_travels", bio: "☕ 카페 덕후 | 🇦🇺 시드니 거주 | 스페셜티 커피 & 뷰맛집 전문",
    location: "시드니, 호주", followers: 1240, following: 382,
    spots: [
      { id:"1", type:"카페", name:"Single O Roasters", city:"시드니", saves:284 },
      { id:"5", type:"호텔", name:"Park Hyatt Sydney", city:"시드니", saves:623 },
    ],
    trips: [
      { id:"1", title:"시드니 4박 5일 완벽 일정", duration:"4박 5일", saves:412 },
    ]
  },
  "tokyo_explorer": {
    name: "도쿄탐험가", username: "tokyo_explorer", bio: "🍜 미식 여행자 | 일본 전문 | 라멘 & 스시 마니아",
    location: "도쿄, 일본", followers: 3821, following: 210,
    spots: [
      { id:"3", type:"카페", name:"Fuglen Tokyo", city:"도쿄", saves:391 },
      { id:"6", type:"레스토랑", name:"Ichiran Ramen", city:"오사카", saves:1203 },
    ],
    trips: [
      { id:"2", title:"도쿄 미식 3박 4일", duration:"3박 4일", saves:837 },
    ]
  },
};

const TYPE_COLOR: Record<string,string> = {
  "카페":"bg-[#EEF2FF] text-[#1B4FD8]",
  "레스토랑":"bg-[#FFF7ED] text-orange-600",
  "핫플":"bg-[#F0FDF4] text-green-600",
  "호텔":"bg-[#FDF4FF] text-purple-600",
};

export default function Profile() {
  const { id } = useParams();
  const user = USERS[id as string];
  const [tab, setTab] = useState<"spots"|"trips">("spots");
  const [following, setFollowing] = useState(false);

  if (!user) return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <p className="text-black/30 text-sm">유저를 찾을 수 없어요</p>
    </main>
  );

  return (
    <main className="min-h-screen bg-white text-[#0f0f0f]">
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-[#1B4FD8]">tripnote</a>
        </div>
      </nav>

      <div className="pt-20 max-w-2xl mx-auto px-6">
        {/* 프로필 헤더 */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-16 h-16 rounded-full bg-[#EEF2FF] flex items-center justify-center text-2xl font-semibold text-[#1B4FD8]">
              {user.name[0]}
            </div>
            <button onClick={() => setFollowing(!following)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${following ? "border border-black/10 text-black/50 hover:border-black/20" : "bg-[#1B4FD8] text-white hover:bg-[#1a45c0]"}`}>
              {following ? "팔로잉" : "팔로우"}
            </button>
          </div>

          <h1 className="text-lg font-semibold mb-0.5">{user.name}</h1>
          <p className="text-sm text-black/40 mb-2">@{user.username}</p>
          <p className="text-sm text-black/70 leading-relaxed mb-3">{user.bio}</p>

          <div className="flex items-center gap-1 text-xs text-black/30 mb-4">
            <MapPin size={11}/> {user.location}
          </div>

          <div className="flex gap-5">
            <div className="text-center">
              <p className="text-sm font-semibold">{user.spots.length + user.trips.length}</p>
              <p className="text-xs text-black/30">게시물</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold">{user.followers.toLocaleString()}</p>
              <p className="text-xs text-black/30">팔로워</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold">{user.following.toLocaleString()}</p>
              <p className="text-xs text-black/30">팔로잉</p>
            </div>
          </div>
        </div>

        {/* 탭 */}
        <div className="flex border-b border-black/5 mb-4">
          <button onClick={() => setTab("spots")}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${tab==="spots" ? "border-[#1B4FD8] text-[#1B4FD8]" : "border-transparent text-black/30"}`}>
            <MapPin size={13}/> 스팟 {user.spots.length}
          </button>
          <button onClick={() => setTab("trips")}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-1.5 ${tab==="trips" ? "border-[#1B4FD8] text-[#1B4FD8]" : "border-transparent text-black/30"}`}>
            <Calendar size={13}/> 일정 {user.trips.length}
          </button>
        </div>

        {/* 스팟 목록 */}
        {tab === "spots" && (
          <div className="space-y-3 pb-12">
            {user.spots.map((s: any) => (
              <a key={s.id} href={`/spot/${s.id}`}
                className="flex items-center justify-between border border-black/6 rounded-2xl px-4 py-3.5 hover:border-[#1B4FD8]/20 transition-colors group">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLOR[s.type]||"bg-black/5 text-black/40"}`}>{s.type}</span>
                    <span className="text-xs text-black/30">{s.city}</span>
                  </div>
                  <p className="text-sm font-medium group-hover:text-[#1B4FD8] transition-colors">{s.name}</p>
                </div>
                <div className="flex items-center gap-1 text-black/20 text-xs">
                  <Bookmark size={11}/> {s.saves}
                </div>
              </a>
            ))}
          </div>
        )}

        {/* 일정 목록 */}
        {tab === "trips" && (
          <div className="space-y-3 pb-12">
            {user.trips.map((t: any) => (
              <a key={t.id} href={`/trips`}
                className="flex items-center justify-between border border-black/6 rounded-2xl px-4 py-3.5 hover:border-[#1B4FD8]/20 transition-colors group">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs bg-black/4 rounded-full px-2 py-0.5 text-black/40 flex items-center gap-1">
                      <Calendar size={9}/> {t.duration}
                    </span>
                  </div>
                  <p className="text-sm font-medium group-hover:text-[#1B4FD8] transition-colors">{t.title}</p>
                </div>
                <div className="flex items-center gap-1 text-black/20 text-xs">
                  <Bookmark size={11}/> {t.saves}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
