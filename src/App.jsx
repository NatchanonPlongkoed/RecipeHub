import { useState } from "react"

const recipes = [
  { id: 1, img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80", title: "THANG NOODLE",      time: "20 mins", serving: 4, badge: "Popular",     badgeColor: "bg-red-500" },
  { id: 2, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", title: "MANGO STICKY RICE", time: "25 mins", serving: 4, badge: "Trending",    badgeColor: "bg-orange-400" },
  { id: 3, img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80", title: "CORN SPICY SALAD",  time: "15 mins", serving: 2, badge: "New",         badgeColor: "bg-green-500" },
  { id: 4, img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&q=80",    title: "PAD THAI SHRIMP",   time: "30 mins", serving: 3, badge: "Popular",     badgeColor: "bg-red-500" },
  { id: 5, img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&q=80", title: "GREEN CURRY",       time: "40 mins", serving: 4, badge: "Chef's Pick", badgeColor: "bg-yellow-500" },
]

function RecipeCard({ img, title, time, serving, badge, badgeColor, index }) {
  const [liked, setLiked] = useState(false)
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 300)
  }

  return (
    <div
      className={`animate-fadeUp card-${index} bg-white rounded-2xl shadow-md overflow-hidden
        hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 cursor-pointer group
        ${clicked ? "scale-95" : "scale-100"}`}
      onClick={handleClick}
    >
      {/* รูปภาพ */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        <span className={`absolute top-2 left-2 ${badgeColor} text-white text-[10px] font-bold px-2 py-1 rounded`}>
          {badge}
        </span>

        {/* Like button */}
        <button
          className="absolute top-2 right-2 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center
            opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-90"
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
        >
          <span className={`text-sm transition-all duration-200 ${liked ? "scale-125" : "scale-100"}`}>
            {liked ? "❤️" : "🤍"}
          </span>
        </button>

        {/* Title overlay on hover */}
        <div className="absolute bottom-2 left-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-white text-xs font-semibold drop-shadow">{time} · {serving} servings</p>
        </div>
      </div>

      {/* เนื้อหา */}
      <div className="p-4">
        <h2 className="font-bold text-sm text-gray-800 group-hover:text-red-600 transition-colors duration-200">
          {title}
        </h2>
        <div className="flex gap-3 mt-2 text-xs text-gray-400">
          <span>⏱ {time}</span>
          <span>👥 {serving} servings</span>
        </div>
        <hr className="my-3 border-gray-100" />
        <button className="w-full bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs
          font-semibold px-4 py-2 rounded-full transition-all duration-200 group-hover:shadow-md group-hover:shadow-red-200">
          View Recipe →
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [search, setSearch] = useState("")

  const filtered = recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="bg-[#f5efe6] min-h-screen">

      {/* Header */}
      <div className="px-6 md:px-10 pt-14 pb-6">
        <p className="text-red-600 text-xs font-bold tracking-[0.2em] uppercase animate-fadeUp">
          Recommended
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mt-1 animate-fadeUp card-1">
          RECOMMENDED
        </h1>
        <p className="text-4xl italic text-gray-700 animate-fadeUp card-2">
          Recipes
        </p>

        {/* Search bar */}
        <div className="mt-6 relative max-w-sm animate-fadeUp card-3">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 bg-white text-sm
              focus:outline-none focus:ring-2 focus:ring-red-300 transition-all duration-200"
          />
        </div>
      </div>

      {/* Cards */}
      <div className="px-6 md:px-10">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No recipes found 😢</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
            {filtered.map((r, i) => (
              <RecipeCard key={r.id} {...r} index={i + 1} />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-12">
        <button className="border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white
          active:scale-95 px-8 py-2.5 rounded-full text-sm font-semibold tracking-widest uppercase
          transition-all duration-300">
          See All Recipes
        </button>
      </div>

    </div>
  )
}