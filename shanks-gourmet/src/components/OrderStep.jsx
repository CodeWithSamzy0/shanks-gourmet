export default function OrderStep({ title, time, desc, active, done, last }) {
  return (
    <div className="flex gap-3">
      {/* Left side (circle + line) */}
      <div className="flex flex-col items-center">
        {/* Circle */}
        <div
          className={`w-5 h-5 rounded-full flex items-center justify-center
          ${done ? "bg-green-500" : active ? "bg-blue-500" : "bg-gray-300"}`}
        >
          {done && <span className="text-white text-xs">✓</span>}
        </div>

        {/* Line (hide if last item) */}
        {!last && <div className="w-[2px] h-10 bg-gray-300"></div>}
      </div>

      {/* Content */}
      <div>
        <h4 className="font-medium text-sm">{title}</h4>
        <p className="text-xs text-gray-400">{time}</p>
        {desc && <p className="text-xs text-gray-500">{desc}</p>}
      </div>
    </div>
  );
}
