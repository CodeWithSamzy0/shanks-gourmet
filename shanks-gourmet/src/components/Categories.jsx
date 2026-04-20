const categories = [
  { name: "Pizza", emoji: "🍕", bg: "bg-red-100" },
  { name: "Burgers", emoji: "🍔", bg: "bg-orange-100" },
  { name: "Sushi", emoji: "🍱", bg: "bg-pink-100" },
  { name: "Salads", emoji: "🥗", bg: "bg-green-100" },
  { name: "Desserts", emoji: "🍰", bg: "bg-rose-100" },
  { name: "Drinks", emoji: "🥤", bg: "bg-purple-100" },
];

export default function Categories() {
  return (
    <div className="px-4 mt-6 max-w-4xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Categories</h2>
        <button className="text-sm text-blue-500 font-medium flex items-center gap-1">
          See all <span>›</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="grid grid-cols-6 gap-2 overflow-x-auto pb-2 scrollbar-hide sm:flex-nowrap">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="flex flex-col items-center gap-2 cursor-pointer"
          >
            {/* Icon Circle */}
            <div
              className={`w-14 h-14 rounded-full ${cat.bg} flex items-center justify-center text-2xl hover:scale-110 transition-transform`}
            >
              {cat.emoji}
            </div>
            {/* Label */}
            <span className="text-xs text-gray-600 font-medium">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
