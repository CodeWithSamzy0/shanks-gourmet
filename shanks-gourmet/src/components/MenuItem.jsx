import { Plus } from "lucide-react";

export default function MenuItem({ name, desc, price, image }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
      {/* Text */}
      <div className="flex-1">
        <p className="font-bold text-gray-800 text-sm">{name}</p>
        <p className="text-xs text-gray-400 mt-1">{desc}</p>
        <p className="text-sm font-semibold text-gray-800 mt-2">${price}</p>
      </div>

      {/* Image + Add to Cart */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <img
          src={`${image}?w=100&fit=crop`}
          alt={name}
          className="w-20 h-20 rounded-xl object-cover"
        />
        <button className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
          Add to cart
        </button>
      </div>
    </div>
  );
}
