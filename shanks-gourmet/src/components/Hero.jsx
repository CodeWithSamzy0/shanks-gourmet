export default function Hero() {
  return (
    <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-400 p-6 text-white">
      <h1 className="text-2xl font-bold leading-snug max-w-[70%]">
        Delicious food delivered to your door
      </h1>

      <p className="text-sm mt-2 text-blue-100 max-w-[75%] leading-relaxed">
        Order from the best local restaurants with easy, on-demand delivery.
      </p>

      {/* Button */}
      <button className="mt-5 bg-white text-blue-600 font-semibold text-sm px-5 py-2 rounded-full hover:bg-blue-50 transition-colors">
        Order Now
      </button>
    </div>
  );
}
