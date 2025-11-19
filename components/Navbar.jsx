export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex items-center justify-evenly gap-[500px] bg-white shadow-md">
      {/* Logo */}
      <div className="flex flex-col items-center leading-tight">
        <span className="text-3xl font-semibold text-blue-500 tracking-wide">
          what
        </span>
        <span className="text-3xl font-semibold text-black -mt-1 tracking-wide">
          nxt
        </span>
      </div>

      {/* Button */}
      <button className="bg-[#0F1320] text-white px-5 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition">
        Download App
      </button>
    </nav>
  );
}
