export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#0f0f0f]">
      {/* 네비 */}
      <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-[#1B4FD8]">Trapla</span>
            <span className="text-xs bg-[#EEF2FF] text-[#1B4FD8] px-2 py-0.5 rounded-full font-medium">beta</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="/explore" className="text-sm text-black/40 hover:text-black transition-colors">핫플 둘러보기</a>
            <a href="/trips" className="text-sm text-black/40 hover:text-black transition-colors">여행 일정</a>
            <a href="/advertise" className="text-sm text-black/40 hover:text-black transition-colors">광고 등록</a>
            <a href="/explore" className="text-sm bg-[#1B4FD8] text-white px-4 py-2 rounded-full font-medium hover:bg-[#1a45c0] transition-colors">시작하기</a>
          </div>
        </div>
      </nav>

      {/* 히어로 */}
      <section className="pt-40 pb-24 px-6 max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl">📍</span>
            <span className="text-sm text-[#1B4FD8] font-medium">여행 핫플 주워담기</span>
          </div>
          <h1 className="text-6xl font-bold leading-tight tracking-tight mb-6">
            가고 싶은 곳을<br />
            <span className="text-[#1B4FD8]">주워담고,</span><br />
            <span className="text-black/25">여행을 완성하세요</span>
          </h1>
          <p className="text-black/50 text-xl leading-relaxed mb-10">
            다른 여행자의 찐 후기를 발견하고,<br />
            버킷리스트에 담아 나만의 여행 플랜으로 완성하세요.
          </p>
          <div className="flex items-center gap-4">
            <a href="/explore" className="bg-[#1B4FD8] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[#1a45c0] transition-colors">
              핫플 둘러보기 →
            </a>
            <a href="/spot/new" className="border border-black/10 text-black/60 px-8 py-4 rounded-full text-base font-medium hover:border-black/20 hover:text-black transition-colors">
              내 핫플 공유하기
            </a>
          </div>
        </div>
      </section>

      {/* 통계 */}
      <section className="px-6 max-w-6xl mx-auto pb-24">
        <div className="grid grid-cols-3 gap-4">
          {[
            { num:"2,400+", label:"공유된 핫플" },
            { num:"890+", label:"여행 일정" },
            { num:"12,000+", label:"버킷리스트 저장" },
          ].map(s => (
            <div key={s.label} className="border border-black/6 rounded-2xl p-6 text-center">
              <p className="text-3xl font-bold text-[#1B4FD8] mb-1">{s.num}</p>
              <p className="text-sm text-black/40">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 기능 소개 */}
      <section className="px-6 max-w-6xl mx-auto pb-24">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-px flex-1 bg-black/5"/>
          <span className="text-xs text-black/30 uppercase tracking-widest">핵심 기능</span>
          <div className="h-px flex-1 bg-black/5"/>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              emoji:"📍",
              title:"핫플 주워담기",
              desc:"피드에서 발견한 맛집, 카페, 핫플을 버킷리스트에 저장하세요. 나중에 여행 갈 때 꺼내 쓰면 됩니다.",
              tag:"무료",
              tagColor:"bg-green-50 text-green-600",
              href:"/explore",
            },
            {
              emoji:"🗓️",
              title:"레고처럼 일정 조립",
              desc:"버킷리스트에서 골라서 날짜별로 조립하세요. 호텔, 식당, 카페를 한눈에 비교하고 최종 선택.",
              tag:"무료",
              tagColor:"bg-green-50 text-green-600",
              href:"/plan/new",
            },
            {
              emoji:"✍️",
              title:"찐 후기 공유",
              desc:"광고 없는 찐 후기 피드. 일반 사용자 후기와 광고를 명확히 구분해 신뢰할 수 있는 정보만.",
              tag:"커뮤니티",
              tagColor:"bg-blue-50 text-[#1B4FD8]",
              href:"/explore",
            },
            {
              emoji:"📢",
              title:"소상공인 광고",
              desc:"내 가게를 여행자들에게 직접 홍보하세요. 광고임을 명확히 표시해 신뢰도 높은 노출.",
              tag:"유료",
              tagColor:"bg-orange-50 text-orange-600",
              href:"/advertise",
            },
          ].map(f => (
            <a key={f.title} href={f.href}
              className="border border-black/6 rounded-2xl p-6 hover:border-[#1B4FD8]/20 transition-colors group block">
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{f.emoji}</span>
                <span className={"text-xs px-2 py-0.5 rounded-full font-medium " + f.tagColor}>{f.tag}</span>
              </div>
              <h3 className="text-base font-semibold mb-2 group-hover:text-[#1B4FD8] transition-colors">{f.title}</h3>
              <p className="text-sm text-black/40 leading-relaxed">{f.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* 소상공인 배너 */}
      <section className="px-6 max-w-6xl mx-auto pb-24">
        <div className="bg-[#EEF2FF] rounded-3xl p-10 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#1B4FD8] font-medium uppercase tracking-widest mb-3">소상공인 광고</p>
            <h2 className="text-3xl font-bold mb-3">내 가게를 여행자에게<br/>직접 알리세요</h2>
            <p className="text-black/50 text-sm leading-relaxed mb-6">
              Trapla 사용자는 여행을 계획 중인 잠재 고객이에요.<br/>
              광고임을 명확히 표시해 신뢰도 높은 노출을 제공합니다.
            </p>
            <a href="/advertise" className="inline-block bg-[#1B4FD8] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1a45c0] transition-colors">
              광고 등록하기 →
            </a>
          </div>
          <div className="text-8xl hidden md:block">🏪</div>
        </div>
      </section>

      {/* 차별점 */}
      <section className="px-6 max-w-6xl mx-auto pb-24">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-px flex-1 bg-black/5"/>
          <span className="text-xs text-black/30 uppercase tracking-widest">왜 Trapla인가요?</span>
          <div className="h-px flex-1 bg-black/5"/>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              emoji:"🚫",
              title:"광고 구분 명확",
              desc:"인스타그램처럼 광고인지 후기인지 헷갈리지 않아요. 찐 후기와 광고를 완전히 분리합니다.",
            },
            {
              emoji:"📌",
              title:"여행 특화 정보",
              desc:"단순 사진 공유가 아닌 가격, 영업시간, 예약 여부까지 여행에 필요한 정보를 체계적으로.",
            },
            {
              emoji:"🧩",
              title:"발견 → 저장 → 조립",
              desc:"핫플 발견부터 버킷리스트 저장, 일정 조립까지 하나의 앱에서 완결됩니다.",
            },
          ].map(f => (
            <div key={f.title} className="border border-black/6 rounded-2xl p-6">
              <span className="text-2xl mb-4 block">{f.emoji}</span>
              <h3 className="text-sm font-semibold mb-2">{f.title}</h3>
              <p className="text-xs text-black/40 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 max-w-6xl mx-auto pb-32">
        <div className="border border-black/6 rounded-3xl p-12 text-center">
          <p className="text-4xl mb-4">✈️</p>
          <h2 className="text-3xl font-bold mb-3">지금 바로 시작하세요</h2>
          <p className="text-black/40 text-sm mb-8">가고 싶은 곳을 주워담고, 여행을 완성하세요</p>
          <a href="/explore" className="inline-block bg-[#1B4FD8] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[#1a45c0] transition-colors">
            핫플 둘러보기 →
          </a>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="border-t border-black/5 px-6 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-[#1B4FD8]">Trapla</span>
            <p className="text-xs text-black/20 mt-1">여행 핫플 주워담기</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="/advertise" className="text-xs text-black/30 hover:text-black transition-colors">소상공인 광고</a>
            <a href="/explore" className="text-xs text-black/30 hover:text-black transition-colors">핫플 둘러보기</a>
            <p className="text-xs text-black/20">© 2025 Trapla</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
