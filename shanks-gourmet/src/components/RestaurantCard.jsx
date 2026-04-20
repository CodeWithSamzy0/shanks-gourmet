import { Star, Clock } from "lucide-react";

export default function RestaurantCard({
  name,
  tags,
  rating,
  time,
  minOrder,
  freeDelivery,
  image,
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow">
      {/* Image Container */}
      <div className="relative">
        {/* 
          TO ADD YOUR IMAGE:
          Option 1 - Use a local image:
            - Put your image inside src/assets/ folder (e.g. burger.jpg)
            - Import it at the top: import burgerImg from '../assets/burger.jpg'
            - Pass it as a prop: <RestaurantCard image={burgerImg} ... />

          Option 2 - Use a URL (Unsplash free stock photos):
            - Pass the URL directly as the image prop
            - Example: image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"

          Option 3 - Use a placeholder while building:
            - Leave image empty, the gray placeholder below will show
        */}
        {image ? (
          <img src={image} alt={name} className="w-full h-36 object-cover" />
        ) : (
          /* Placeholder shown when no image is passed */
          <div className="w-full h-36 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        )}

        {/* Free Delivery Badge — only shows if freeDelivery prop is true */}
        {freeDelivery && (
          <span className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Free Delivery
          </span>
        )}
      </div>

      {/* Card Info */}
      <div className="p-3">
        {/* Name & Rating */}
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-800 text-sm">{name}</h3>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star size={13} fill="currentColor" />
            <span className="text-xs font-semibold text-gray-700">
              {rating}
            </span>
          </div>
        </div>

        {/* Tags */}
        <p className="text-xs text-gray-400 mt-1">{tags}</p>

        {/* Time & Min Order */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 text-gray-400">
            <Clock size={12} />
            <span className="text-xs">{time}</span>
          </div>
          <span className="text-xs text-gray-400">{minOrder}</span>
        </div>
      </div>
    </div>
  );
}
