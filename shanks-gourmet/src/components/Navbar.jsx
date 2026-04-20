import { ShoppingCart, User, MapPin, Search } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white sticky top-0 z-50 shadow-sm gap-3">
      {/* Logo */}
      <div className="text-xl font-bold whitespace-nowrap">
        <span className="text-blue-500">Shanks</span>
        <span className="text-red-400"> Gourmet</span>
      </div>

      {/* Location */}
      <div className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 rounded-full px-3 py-1 whitespace-nowrap">
        <MapPin size={14} className="text-red-500" />
        <span className="font-medium">New York, NY</span>
      </div>

      {/* Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-3 py-2 flex-1 gap-2">
        <Search size={16} className="text-gray-400 shrink-0" />
        <input
          type="text"
          placeholder="Search restaurants, cuisines, discounts"
          className="bg-transparent text-sm text-gray-500 outline-none w-full placeholder:text-gray-400"
        />
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4 text-gray-600">
        <div className="relative">
          <ShoppingCart size={20} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            2
          </span>
        </div>
        <User size={20} />
      </div>
    </nav>
  );
}
