import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full py-20 overflow-hidden bg-white">
      {/* ==== BACKGROUND WRAPPER ==== */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-full h-[520px] mt-20 rounded-[40px] bg-white relative overflow-hidden">
          {/* big blur blue */}
          <div className="absolute left-[50%] top-[90%] -translate-x-1/2 w-[600px] h-[400px] bg-[#33BDF8] opacity-40 blur-[150px]" />

          {/* purple blur */}
          <div className="absolute left-[10%] top-[75%] w-[400px] h-[300px] bg-[#6943FF] opacity-60 blur-[120px]" />

          {/* sky-blue blur */}
          <div className="absolute right-[10%] top-[70%] w-[350px] h-[300px] bg-[#5FA8FF] opacity-60 blur-[100px]" />

          {/* gradient blur mix */}
          <div className="absolute left-[20%] top-[50%] w-[500px] h-[350px] bg-gradient-to-br from-[#6943FF] via-[#5FA8FF] to-[#6FE5FF] opacity-40 blur-[120px]" />
        </div>
      </div>

      {/* ==== FOREGROUND CONTENT ==== */}
      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <p className="text-sm tracking-widest text-purple-500 font-medium">
            BETTER LEARNING FUTURE WITH US
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Your <span className="text-blue-600">One-Stop</span> Solution for
            all Streams
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold">
            To crack <span className="text-purple-600">CUET</span>{" "}
            <span className="bg-yellow-300 px-2 py-1 rounded-md">after +2</span>
          </h2>

          <p className="text-gray-600 max-w-md">
            A platform where students can connect through community, prepare for
            CUET exam, and explore colleges for admission.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 w-fit shadow">
            Download App →
          </button>
        </div>

        {/* Right Circular Image */}
        <div className="relative w-[300px] md:w-[380px] h-[300px] md:h-[380px] mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl">
          <Image
            src="/images/home_image.jpg"
            alt="student"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
