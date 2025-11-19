"use client";
import Image from "next/image";

export default function UniversityExplorer() {
  return (
    <div className="w-full flex flex-col items-center bg-white text-gray-800 py-20 px-4">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-semibold">
          University <span className="text-blue-600 font-bold">Explorer</span>
        </h1>
        <p className="text-[20px] text-gray-600 mt-3">
          Prepare & track your CUET preparation
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-20 w-full">
        {/* ---------------- LEFT SIDE LIST ---------------- */}
        <div className="space-y-8 text-[18px] max-w-lg">
          {[
            {
              color: "bg-blue-500",
              text: "Find all CUET participating universities at one place",
            },
            {
              color: "bg-purple-500",
              text: "Search among universities & save them to favorites",
            },
            {
              color: "bg-yellow-500",
              text: "Check university courses along with eligibility, fee, previous year cut offs and admission status.",
            },
            {
              color: "bg-green-500",
              text: "Check university details like amenities and view university campus photographs.",
            },
            {
              color: "bg-orange-500",
              text: "Save your favourite university for CUET application",
            },
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              {/* 4-dot square icon */}
              <div className="grid grid-cols-2 gap-[3px] mt-1">
                <span className={`w-2 h-2 rounded-sm ${item.color}`}></span>
                <span className={`w-2 h-2 rounded-sm ${item.color}`}></span>
                <span className={`w-2 h-2 rounded-sm ${item.color}`}></span>
                <span className={`w-2 h-2 rounded-sm ${item.color}`}></span>
              </div>

              <p className="leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ---------------- RIGHT MOBILE MOCKUPS ---------------- */}
        <div className="relative flex items-end gap-10">
          {/* Left Mockup */}
          <div className="relative w-[250px] h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image
              src="https://images.unsplash.com/photo-1611967564293-9cc64a2fd3dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vYmlsZSUyMHRyYWRpbmd8ZW58MHx8MHx8fDA%3D"
              alt="University Explorer UI 1"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Mockup */}
          <div className="relative w-[200px] h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <Image
              src="https://plus.unsplash.com/premium_photo-1661963936485-aa1830b655a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5pdmVyc2l0eSUyMGV4cGxvcmV8ZW58MHx8MHx8fDA%3D"
              alt="University Explorer UI 2"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
