export default function Popular({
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
      {/* Image */}
      <div className="relative">
        {image ? (
          <img src={image} alt={name} className="w-full h-36 object-cover" />
        ) : (
          <div className="w-full h-36 bg-gray-200 flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        )}

        {freeDelivery && (
          <span className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            Free Delivery
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-800 text-sm">{name}</h3>
          <span className="text-xs font-semibold text-gray-700">{rating}</span>
        </div>

        <p className="text-xs text-gray-400 mt-1">{tags}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-400">{time}</span>
          <span className="text-xs text-gray-400">{minOrder}</span>
        </div>
      </div>
    </div>
  );
}
