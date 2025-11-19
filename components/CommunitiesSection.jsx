import Image from "next/image";

export default function CommunitiesSection() {
  return (
    <div className="relative w-full overflow-hidden bg-white py-20 px-4 flex flex-col items-center text-gray-800 h-[700px]">
      {/* ---------------------- Figma Background ---------------------- */}
      {/* Purple Blur (Ellipse 2359) */}
      <div
        className="absolute w-[347px] h-[347px] bg-[#C5B1F7] blur-[154px]"
        style={{ left: "1217px", top: "-117px" }}
      ></div>

      {/* Blue Blur (Ellipse 2358) */}
      <div
        className="absolute w-[407px] h-[407px] bg-[#5FA8FF] blur-[438px]"
        style={{ left: "-144px", top: "414px" }}
      ></div>

      {/* ---------------------- Foreground Content ---------------------- */}
      <h1 className="text-4xl md:text-5xl font-semibold text-center leading-tight z-10">
        Connect, Share & Grow With <br />
        <span className="text-blue-600 font-bold">Diverse Communities</span>
      </h1>

      <p className="text-gray-600 text-center mt-4 text-lg max-w-2xl z-10">
        Download whatnxt App to connect with diverse communities and prepare for
        your CUET Exam!
      </p>

      {/* Store Buttons */}
      <div className="flex gap-6  z-10">
        <Image
          src="https://www.logo.wine/a/logo/Google_Play/Google_Play-Logo.wine.svg"
          width={180}
          height={55}
          alt="Google Play"
        />
        <Image
          src="https://www.logo.wine/a/logo/App_Store_(iOS)/App_Store_(iOS)-Badge-Logo.wine.svg"
          width={180}
          height={55}
          alt="App Store"
        />
      </div>

      {/* Phones */}
      <div className="flex items-end justify-center gap-10 mt-16 flex-wrap z-10">
        <div className="relative w-[240px] h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
          <Image
            src="https://plus.unsplash.com/premium_photo-1683980578016-a1f980719ec2?w=600"
            alt="Community UI 1"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative w-[260px] h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
          <Image
            src="https://images.unsplash.com/photo-1644143153646-f36282dfb953?w=600"
            alt="Community UI 2"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative w-[240px] h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
          <Image
            src="https://images.unsplash.com/photo-1633431871820-ca72e0da2e2b?w=600"
            alt="Community UI 3"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
