import Image from "next/image";

export default function CuetCommunitySection() {
  return (
    <section className="w-full bg-white">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Images */}
        <div className="grid grid-cols-1">
          <div className="relative w-full h-[580px]">
            <Image
              src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGNvbGxlZ2UlMjBzdHVkZW50fGVufDB8fDB8fHww"
              alt="Students studying together"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="bg-[#0D1B2A] text-white flex flex-col justify-center p-10 space-y-6">
          <h3 className="text-sm text-purple-300 tracking-wider font-semibold">
            BRIGHT COMMUNITIES
          </h3>

          <h2 className="text-3xl font-bold leading-snug">
            Join CUET aspirant community to <br /> stay up-to-date
          </h2>

          {/* ---- GRID BOXES ---- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* CARD 01 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex gap-6 items-start">
              <p className="text-3xl font-bold text-gray-300">01</p>
              <div className="border-l border-gray-500 pl-4">
                <p className="text-gray-200">
                  Join your favourite community channel for updates, mutual
                  learning & growth.
                </p>
              </div>
            </div>

            {/* CARD 02 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex gap-6 items-start">
              <p className="text-3xl font-bold text-gray-300">02</p>
              <div className="border-l border-gray-500 pl-4">
                <p className="text-gray-200">
                  Interact & share information through community threads.
                </p>
              </div>
            </div>

            {/* CARD 03 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex gap-6 items-start">
              <p className="text-3xl font-bold text-gray-300">03</p>
              <div className="border-l border-gray-500 pl-4">
                <p className="text-gray-200">
                  Send one-to-one message to fellow learners & help each other
                  in CUET preparation.
                </p>
              </div>
            </div>

            {/* CARD 04 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl flex gap-6 items-start">
              <p className="text-3xl font-bold text-gray-300">04</p>
              <div className="border-l border-gray-500 pl-4">
                <p className="text-gray-200">
                  Receive timely updates on CUET admissions & relevant news,
                  ensuring you're always up-to-date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
        <div className="relative w-full h-[250px]">
          <Image
            src="https://plus.unsplash.com/premium_photo-1691844988214-a1ec03082354?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fGNvbGxlZ2UlMjBzdHVkZW50fGVufDB8fDB8fHww"
            alt="Student on phone"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative w-full h-[250px]">
          <Image
            src="https://images.unsplash.com/photo-1549057446-9f5c6ac91a04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fGNvbGxlZ2UlMjBzdHVkZW50fGVufDB8fDB8fHww"
            alt="Student writing"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative w-full h-[250px]">
          <Image
            src="https://plus.unsplash.com/premium_photo-1691849271949-cb30187a80c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzd8fGNvbGxlZ2UlMjBzdHVkZW50fGVufDB8fDB8fHww"
            alt="Friends smiling"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
