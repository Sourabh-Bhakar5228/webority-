"use client";
import Image from "next/image";

export default function WhatnxtPrep() {
  return (
    <div className="w-full bg-white flex flex-col items-center py-20 px-4 text-gray-800">
      {/* ---------------- TOP SECTION ---------------- */}
      <div className="relative flex flex-col items-center mb-20">
        {/* Planet Icon */}
        <div className="absolute -left-24 -top-6 opacity-80">
          <Image
            src="https://cdn-icons-png.flaticon.com/128/3336/3336008.png" // <-- add your planet icon here
            width={110}
            height={110}
            alt="planet"
          />
        </div>

        {/* Title */}
        <h1 className="text-5xl font-semibold text-center tracking-tight">
          whatnxt{" "}
          <span className="relative text-blue-600 font-bold">
            Prep
            <span className="absolute left-0 -bottom-[6px] w-full h-[6px] bg-yellow-300"></span>
          </span>
        </h1>

        <p className="text-[22px] mt-4 text-gray-600 text-center">
          Prepare & track your CUET preparation
        </p>
      </div>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-20">
        {/* ---------------- LEFT SIDE ---------------- */}
        <div className="flex flex-col items-center gap-8">
          {/* CUET Days Box */}
          <div className="bg-gradient-to-r from-[#ffbc96] to-[#ff8bb1] text-white font-semibold text-xl px-8 py-3 rounded-2xl shadow-lg tracking-wide">
            84 DAYS Left For CUET 2024!
          </div>

          {/* Subject Card */}
          <div
            className="w-[370px] bg-white rounded-2xl p-6 border border-[#e5e9ff]"
            style={{ boxShadow: "0px 0px 35px #e3ecff" }}
          >
            {/* Heading */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[17px] font-bold">YOUR CUET SUBJECTS</h3>
              <span className="text-blue-600 bg-blue-100 px-3 py-1 rounded-full text-sm font-semibold">
                68% Completed
              </span>
            </div>

            {/* Subjects */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                {
                  subject: "English",
                  chapters: "8 Chapters",
                  tag: "Holidays",
                  progress: 52,
                  color: "#b991ff",
                },
                {
                  subject: "Physics",
                  chapters: "12 Chapters",
                  tag: "Mechanics",
                  progress: 76,
                  color: "#73b4ff",
                },
                {
                  subject: "Geography",
                  chapters: "5 Chapters",
                  tag: "Gujarat",
                  progress: 29,
                  color: "#ffd26e",
                },
                {
                  subject: "Political Science",
                  chapters: "10 Chapters",
                  tag: "Punjab",
                  progress: 60,
                  color: "#9be18c",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-[#f7f9ff] border border-[#e6ebff] p-3 rounded-xl"
                >
                  <div className="font-semibold flex justify-between">
                    <span>{item.subject}</span>
                    <span className="text-[12px] bg-blue-100 text-blue-600 rounded px-2 py-[1px]">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-[12px] mt-1 opacity-70">{item.chapters}</p>

                  <div className="w-full h-2 bg-gray-200 rounded-full mt-2">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.progress}%`,
                        backgroundColor: item.color,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mock + PYQ Cards */}
          <div className="flex gap-6">
            <div className="bg-[#3a2fbf] text-white px-6 py-5 rounded-2xl w-40 shadow-xl">
              <p className="text-lg font-semibold flex items-center gap-2">
                📘 Mock Tests
              </p>
              <div className="mt-2 w-full h-2 bg-white/30 rounded-full">
                <div className="h-2 bg-[#2aff88] w-[40%] rounded-full"></div>
              </div>
              <p className="text-[12px] mt-1 opacity-80">21/54 Tests</p>
            </div>

            <div className="bg-[#2348c0] text-white px-6 py-5 rounded-2xl w-40 shadow-xl">
              <p className="text-lg font-semibold flex items-center gap-2">
                📘 PYQ
              </p>
              <div className="mt-2 w-full h-2 bg-white/30 rounded-full">
                <div className="h-2 bg-[#2aff88] w-[60%] rounded-full"></div>
              </div>
              <p className="text-[12px] mt-1 opacity-80">14/20 Tests</p>
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT SIDE ---------------- */}
        <div className="space-y-8 text-[20px] font-medium">
          {/* Lines */}
          {[
            {
              color: "bg-blue-500",
              text: (
                <>
                  Choose your{" "}
                  <span className="text-blue-600 font-semibold">
                    CUET Subjects
                  </span>{" "}
                  with medium
                </>
              ),
            },
            {
              color: "bg-purple-500",
              text: (
                <>
                  Find all your CUET subjects, chapters & topics{" "}
                  <span className="text-blue-600 font-semibold">
                    at one place
                  </span>
                </>
              ),
            },
            {
              color: "bg-yellow-500",
              text: (
                <>
                  Practice with{" "}
                  <span className="text-blue-600 font-semibold">
                    free previous year papers
                  </span>
                </>
              ),
            },
            {
              color: "bg-green-500",
              text: (
                <>
                  Mark chapter-wise completion &{" "}
                  <span className="text-blue-600 font-semibold">
                    track your progress
                  </span>
                </>
              ),
            },
          ].map((item, index) => (
            <div key={index}>
              <p className="flex items-center gap-5">
                {/* 4-Square Icon */}
                <span className="grid grid-cols-2 gap-[3px]">
                  <span className={`w-3 h-3 rounded-sm ${item.color}`}></span>
                  <span className={`w-3 h-3 rounded-sm ${item.color}`}></span>
                  <span className={`w-3 h-3 rounded-sm ${item.color}`}></span>
                  <span className={`w-3 h-3 rounded-sm ${item.color}`}></span>
                </span>

                {item.text}
              </p>

              {/* Divider Line */}
              <div className="w-full h-[1px] bg-gray-200 mt-5"></div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      <div className="mt-20 text-center">
        <p className="text-[22px] text-gray-600">
          All India Mock test & more premium features
        </p>
        <p className="text-blue-600 text-xl font-semibold mt-1">COMING SOON!</p>
      </div>
    </div>
  );
}
