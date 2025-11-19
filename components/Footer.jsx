import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden">
      {/* BACKGROUND WRAPPER */}
      <div className="absolute inset-0">
        {/* main white → blue gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-white to-[#A2D1FD]" />

        {/* blurred leaf shape */}
        <div className="absolute -left-1/2 -top-[120%] w-[1200px] h-[1200px] bg-white opacity-10 blur-[180px] rotate-[140deg]" />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 flex flex-col items-center pt-20 pb-10 text-center">
        <h2 className="text-3xl font-semibold text-gray-900 max-w-xl">
          Start your CUET Preparation Today
        </h2>

        <p className="mt-2 text-lg font-semibold text-blue-600">
          DOWNLOAD APP NOW!
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <Image
            src="https://www.logo.wine/a/logo/Google_Play/Google_Play-Logo.wine.svg"
            width={150}
            height={50}
            alt="Google Play"
          />
          <Image
            src="https://www.logo.wine/a/logo/App_Store_(iOS)/App_Store_(iOS)-Badge-Logo.wine.svg"
            width={150}
            height={50}
            alt="App Store"
          />
        </div>

        <p className="mt-12 text-gray-600 text-sm">
          EDUSPHERE TECHNOLOGIES LLP ©2024. All Rights Reserved.
        </p>

        <div className="flex justify-center gap-8 mt-4 text-gray-700 text-sm">
          <a href="#" className="hover:text-blue-600">
            Terms & Conditions
          </a>
          <a href="#" className="hover:text-blue-600">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-blue-600">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
