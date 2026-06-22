"use client";

import { useMemo, useState } from "react";
import {
  Home,
  Camera,
  PlayCircle,
  Star,
  ShoppingCart,
  LayoutGrid, 
  Search,
  Heart,
  MessageCircle,
  ShoppingBag,
  Plus,
  Trophy,
  X,
  Check,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "home", icon: Home },
  { id: "post", icon: Camera },
  { id: "reels", icon: PlayCircle },
  { id: "favorites", icon: Star },
  { id: "cart", icon: ShoppingCart, badge: 2 },
  { id: "menu", icon: LayoutGrid },
];

const STORIES = [
  { id: 1, name: "You", thumb: "https://picsum.photos/seed/outfit-rack1/200/220", avatar: "/b06934370616d1730c2283974523a7a2.jpg", isAdd: true },
  { id: 2, name: "Sara", thumb: "/f96d5bf0794ee0c9b9d9332d541dd66a.jpg", avatar: "/b06934370616d1730c2283974523a7a2.jpg" },
  { id: 3, name: "Lina", thumb: "/f96d5bf0794ee0c9b9d9332d541dd66a.jpg", avatar: "/b06934370616d1730c2283974523a7a2.jpg" },
  { id: 4, name: "Maya", thumb: "/267793c0c9cdd098ac28479be5339993.jpg", avatar: "/b06934370616d1730c2283974523a7a2.jpg" },
  { id: 5, name: "Noor", thumb: "/f96d5bf0794ee0c9b9d9332d541dd66a.jpg", avatar: "/b06934370616d1730c2283974523a7a2.jpg" },
];

const POSTS = [
  {
    id: 1,
    image: "/1cdf26f02ac15b8e045c4f71f8e9eb35.jpg",
    model: { name: "Marian Marshall", avatar: "/6e8b6ac845a3bcca51cd2cf7510629cd.jpg" },
    likes: 803,
    hearts: 87,
    comments: 2,
    productName: "Leaf Design Dress",
    productDesc: "Louis Vuitton Monogram Sarah Wallet & Minibag",
  },
  {
    id: 2,
    image: "/e35227df10e6b20d181eb266cd2d5494.jpg",
    model: { name: "Marian Marshall", avatar: "/cd874011732a64a2053111a871f9a54b.jpg" },
    likes: 803,
    hearts: 87,
    comments: 2,
    productName: "Summer Breeze Outfit",
    productDesc: "Louis Vuitton Monogram Sarah Wallet & Minibag",
  }
];

const ACCOUNTS = [
  { id: 1, name: "Marian Marshall", avatar: "/ff89d5c512df44cee698cfae18f50285.jpg", rating: 5, score: 803 },
  { id: 2, name: "Marian Marshall", avatar: "/b06934370616d1730c2283974523a7a2.jpg", rating: 5, score: 745 },
  { id: 3, name: "Marian Marshall", avatar: "/b4e328ebc1ecac6084e38d2db3d15b8c.jpg", rating: 4, score: 690 },
  { id: 4, name: "Marian Marshall", avatar: "/b06934370616d1730c2283974523a7a2.jpg", rating: 4, score: 612 },
];

function NavIcon({ item, active, onClick }) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      aria-label={item.id}
      className={`relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
        active ? "bg-[#7161FF] shadow-lg shadow-[#7161FF]/30" : "bg-[#F0EFFD] hover:bg-[#e4e1fb]"
      }`}
    >
      <Icon
        size={26}
        strokeWidth={1.8}
        className={active ? "text-white" : "text-[#828796]"}
      />
      {item.badge ? (
        <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#F0EFFD] bg-white text-[13px] font-semibold text-red-500">
          {item.badge}
        </span>
      ) : null}
    </button>
  );
}

function LeftRail({ active, setActive }) {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:items-center lg:gap-4 lg:py-8 lg:w-[162px] lg:shrink-0 bg-white lg:sticky lg:top-0 lg:h-screen lg:rounded-r-[35px] lg:shadow-[0_0_40px_rgba(0,0,0,0.05)]">
      <div className="mb-6 flex flex-col items-center gap-1">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-2xl font-bold text-white shadow-md">
          O
        </div>
        <span className="text-[11px] font-bold tracking-[0.2em] text-[#0C0D10] mt-2">OUTFIT</span>
      </div>
      <nav className="flex flex-col gap-5">
        {NAV_ITEMS.map((item) => (
          <NavIcon key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
        ))}
      </nav>
    </aside>
  );
}

function BottomNav({ active, setActive }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#F0EFFD] bg-white/95 px-2 py-2 backdrop-blur lg:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
      {NAV_ITEMS.map((item) => (
        <NavIcon key={item.id} item={item} active={active === item.id} onClick={() => setActive(item.id)} />
      ))}
    </nav>
  );
}

function Stories({ activeStory, setActiveStory }) {
  return (
    <div className="flex gap-4 overflow-x-auto px-1 pb-4 pt-1 no-scrollbar">
      {STORIES.map((s) => (
        <button
          key={s.id}
          onClick={() => setActiveStory(s.id)}
          className="group relative shrink-0 focus:outline-none"
        >
          <div
            className={`h-[120px] w-[100px] overflow-hidden rounded-[20px] bg-gray-200 ring-2 ring-offset-2 transition ${
              activeStory === s.id ? "ring-[#7161FF]" : "ring-transparent"
            }`}
          >
            {s.isAdd ? (
              <div className="flex h-full w-full items-center justify-center bg-[#F2F2F2] text-4xl font-serif text-[#bdbdbd] opacity-50">
                O
              </div>
            ) : (
              <img src={s.thumb} alt={s.name} className="h-full w-full object-cover" />
            )}
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
            {s.isAdd ? (
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-white shadow-md">
                <Plus size={20} className="text-[#7161FF]" />
              </span>
            ) : (
              <img
                src={s.avatar}
                alt={s.name}
                className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-md"
              />
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

function PostCard({ post, following, onToggleFollow, liked, onToggleLike, heartCount }) {
  return (
    <article className="w-full max-w-[400px] mx-auto lg:mx-0 bg-white rounded-[32px] overflow-hidden shadow-sm pb-4 mb-8">
      <div className="relative h-[480px] w-full bg-gray-100 group">
        <img src={post.image} alt={post.productName} className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />

        <button
          type="button"
          onClick={onToggleFollow}
          className={`absolute right-4 top-4 flex items-center gap-1 rounded-full border px-4 py-1.5 text-[12px] font-bold transition z-10 ${
            following
              ? "border-[#7161FF] bg-[#7161FF] text-white"
              : "border-transparent bg-white/20 text-white backdrop-blur-md hover:bg-white/30"
          }`}
        >
          {following ? <Check size={14} /> : <Plus size={14} />}
          {following ? "Following" : "Follow"}
        </button>

        <div className="absolute bottom-24 right-4 flex flex-col items-center gap-5 z-10">
          <button type="button" onClick={onToggleLike} className="flex flex-col items-center gap-1 focus:outline-none">
            <Heart
              size={26}
              className={liked ? "fill-[#FF9910] text-[#FF9910]" : "text-white"}
              strokeWidth={1.8}
            />
            <span className="text-[12px] font-bold text-white drop-shadow">{heartCount}</span>
          </button>
          <button type="button" className="flex flex-col items-center gap-1 focus:outline-none">
            <MessageCircle size={24} className="text-white" strokeWidth={1.8} />
            <span className="text-[12px] font-bold text-white drop-shadow">{post.comments}</span>
          </button>
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-10">
           <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-white/30 backdrop-blur-sm rounded cursor-pointer"></div>
             <div className="w-6 h-6 bg-white/30 backdrop-blur-sm rounded cursor-pointer"></div>
             <div className="w-6 h-6 bg-white/80 backdrop-blur-sm rounded cursor-pointer"></div>
             <span className="text-[12px] font-bold text-white drop-shadow-md ml-1">{post.likes}</span>
           </div>
           
           <button type="button" className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2AA8EA] to-[#AF50FD] px-5 py-2.5 text-[13px] font-bold text-white shadow-lg active:scale-95 transition">
             <ShoppingBag size={14} />
             Details
           </button>
        </div>
      </div>

      <div className="px-6 mt-6 flex justify-between items-start">
        <div className="flex items-center gap-3">
          <img src={post.model.avatar} alt={post.model.name} className="h-12 w-12 rounded-full border border-gray-100 object-cover" />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[15px] font-bold text-[#0C0D10]">{post.model.name}</span>
              <svg className="w-4 h-4 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg>
            </div>
            <p className="text-[12px] font-semibold text-[#828796]">2 min ago</p>
          </div>
        </div>
      </div>

      <div className="px-6 mt-4">
        <h3 className="text-[15px] font-bold text-[#0C0D10] leading-snug">{post.productDesc}</h3>
      </div>
    </article>
  );
}

function Stars({ count }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          className={i < count ? "fill-[#FF9910] text-[#FF9910]" : "text-[#E6E7EA]"}
        />
      ))}
    </span>
  );
}

function RightPanel({ query, setQuery, tab, setTab, filteredCount }) {
  const list = useMemo(() => {
    const sorted = [...ACCOUNTS];
    if (tab === "outfit") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.score - a.score);
    return sorted;
  }, [tab]);

  const top3 = list.slice(0, 3);
  const podiumOrder = top3.length === 3 ? [top3[1], top3[0], top3[2]] : top3;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(17,17,17,0.03)] border border-gray-50">
        
        <div className="relative mb-6">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#828796]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search here..."
            className="w-full rounded-full bg-[#FAFAFA] py-3 pl-11 pr-4 text-[14px] text-[#0C0D10] placeholder:text-[#B7B7B7] outline-none"
          />
        </div>

        <div className="flex gap-2 bg-[#FAFAFA] p-1.5 rounded-full">
          <button
            type="button"
            onClick={() => setTab("outfit")}
            className={`flex-1 rounded-full py-2.5 text-[13px] font-bold transition ${
              tab === "outfit" ? "bg-gradient-to-r from-[#2AA8EA] to-[#AF50FD] text-white shadow-md" : "text-[#828796] hover:text-gray-800"
            }`}
          >
            Top outfit
          </button>
          <button
            type="button"
            onClick={() => setTab("account")}
            className={`flex-1 rounded-full py-2.5 text-[13px] font-bold transition ${
              tab === "account" ? "bg-gradient-to-r from-[#2AA8EA] to-[#AF50FD] text-white shadow-md" : "text-[#828796] hover:text-gray-800"
            }`}
          >
            Top Account
          </button>
        </div>

        {podiumOrder.length === 3 ? (
          <div className="mt-8 flex items-end justify-center gap-4 relative">
            <h1 className="absolute top-0 text-[70px] font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#2AA8EA] to-[#AF50FD] leading-none z-0 opacity-20">1</h1>
            <PodiumAvatar account={podiumOrder[0]} rank={2} size={64} />
            <div className="relative z-10 -mb-2">
              <PodiumAvatar account={podiumOrder[1]} rank={1} size={88} crown />
            </div>
            <PodiumAvatar account={podiumOrder[2]} rank={3} size={64} />
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-[0_10px_30px_rgba(17,17,17,0.03)] border border-gray-50">
        {list.map((acc, i) => (
          <div key={acc.id} className="flex items-center gap-3 rounded-full bg-[#FAFAFA] p-2 pr-4 transition hover:bg-gray-100 cursor-pointer">
            <img src={acc.avatar} alt={acc.name} className="h-11 w-11 rounded-full object-cover border border-white shadow-sm" />
            <div className="flex-1">
              <p className="text-[13px] font-bold text-[#0C0D10]">{acc.name}</p>
              <Stars count={acc.rating} />
            </div>
            <span className="flex items-center gap-1 text-[12px] font-bold text-[#FF9910]">
              <Star size={12} className="fill-[#FF9910]" />
              {acc.score}
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-[11px] font-bold text-white shadow-sm ml-1">
              {i + 1}
            </span>
          </div>
        ))}
      </div>

      <button type="button" className="w-full mt-2 bg-gradient-to-r from-[#2AA8EA] to-[#AF50FD] text-white font-bold py-4 rounded-full shadow-lg hover:opacity-90 active:scale-95 transition duration-300 text-[15px] tracking-wide">
        Your Rank
      </button>

    </div>
  );
}

function PodiumAvatar({ account, rank, size, crown }) {
  return (
    <div className="flex flex-col items-center gap-2 z-10 relative">
      <div className="relative">
        <img
          src={account.avatar}
          alt={account.name}
          style={{ height: size, width: size }}
          className={`rounded-full object-cover shadow-lg ${crown ? 'border-[4px] border-[#AF50FD]' : 'border-[3px] border-white'}`}
        />
        <span className="absolute -bottom-1 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-white shadow-md border-2 border-white">
          <Plus size={12} strokeWidth={3} />
        </span>
      </div>
      <p className="text-[12px] font-bold text-[#0C0D10] mt-1">{account.name.split(" ")[0]}</p>
    </div>
  );
}

export default function Page() {
  const [activeNav, setActiveNav] = useState("home");
  const [activeStory, setActiveStory] = useState(1);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("account");
  const [panelOpen, setPanelOpen] = useState(false);
  const [following, setFollowing] = useState({});
  const [liked, setLiked] = useState({});

  const filteredPosts = useMemo(() => {
    if (!query.trim()) return POSTS;
    const q = query.trim().toLowerCase();
    return POSTS.filter(
      (p) =>
        p.productName.toLowerCase().includes(q) ||
        p.productDesc.toLowerCase().includes(q) ||
        p.model.name.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleFollow = (id) =>
    setFollowing((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleLike = (id) =>
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));

  const heartCountFor = (post) => post.hearts + (liked[post.id] ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans">
      <div className="mx-auto flex max-w-[1500px]">
        
        <LeftRail active={activeNav} setActive={setActiveNav} />

        <main className="flex-1 px-4 pb-28 pt-8 lg:px-10 lg:pb-12 h-screen overflow-y-auto no-scrollbar">
          
          <Stories activeStory={activeStory} setActiveStory={setActiveStory} />

          <div className="mt-8 flex flex-col items-center lg:items-start">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                following={!!following[post.id]}
                onToggleFollow={() => toggleFollow(post.id)}
                liked={!!liked[post.id]}
                onToggleLike={() => toggleLike(post.id)}
                heartCount={heartCountFor(post)}
              />
            ))}
            {filteredPosts.length === 0 ? (
              <p className="py-20 text-center text-[#828796] font-semibold">
                No outfits match “{query}”.
              </p>
            ) : null}
          </div>

        </main>

        <aside className="hidden w-[380px] shrink-0 py-8 pr-6 xl:block h-screen overflow-y-auto no-scrollbar">
          <RightPanel query={query} setQuery={setQuery} tab={tab} setTab={setTab} filteredCount={filteredPosts.length} />
        </aside>
      </div>

      <button
        type="button"
        onClick={() => setPanelOpen(true)}
        className="fixed bottom-20 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] text-white shadow-lg xl:hidden active:scale-95 transition"
      >
        <Trophy size={22} />
      </button>

      {panelOpen ? (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/40 backdrop-blur-sm xl:hidden transition-all">
          <div className="h-full w-[88%] max-w-[380px] overflow-y-auto bg-[#FAFAFA] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[18px] font-bold text-[#0C0D10]">Leaderboard</span>
              <button type="button" onClick={() => setPanelOpen(false)} className="bg-white p-2 rounded-full shadow-sm hover:bg-gray-50">
                <X size={20} className="text-[#828796]" />
              </button>
            </div>
            <RightPanel query={query} setQuery={setQuery} tab={tab} setTab={setTab} filteredCount={filteredPosts.length} />
          </div>
        </div>
      ) : null}

      <BottomNav active={activeNav} setActive={setActiveNav} />
    </div>
  );
}