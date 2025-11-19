import Image from "next/image";

export default function WhatWeOffer() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold">
          <span className="text-blue-600">What</span> We Offer
        </h2>

        <p className="text-gray-600 mt-2">
          Our key features for student's success
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {/* Card 1 */}
          <div className="bg-gray-50 rounded-2xl py-10 px-6 shadow-sm hover:shadow-md transition">
            <div className="mx-auto mb-6">
              <div className="bg-yellow-100 rounded-2xl w-20 h-20 mx-auto flex items-center justify-center">
                <Image
                  src="https://cdn-icons-png.flaticon.com/128/19029/19029128.png"
                  alt="book"
                  width={50}
                  height={50}
                  className="w-10 h-10"
                />
              </div>
            </div>

            <h3 className="text-xl font-semibold text-[#1b1c1e]">
              CUET Preparation
            </h3>

            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              Select your CUET subjects, view chapters & topics, prepare through
              previous year questions and track your subject-wise progress.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gray-50 rounded-2xl py-10 px-6 shadow-sm hover:shadow-md transition">
            <div className="mx-auto mb-6">
              <div className="bg-purple-100 rounded-2xl w-20 h-20 mx-auto flex items-center justify-center">
                <Image
                  src="https://cdn-icons-png.flaticon.com/128/1041/1041916.png"
                  alt="community"
                  width={50}
                  height={50}
                  className="w-10 h-10"
                />
              </div>
            </div>

            <h3 className="text-xl font-semibold text-[#1b1c1e]">
              Bright Communities
            </h3>

            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              Join a thriving community of academics, mentors, and students
              passionate about learning, expanding knowledge, and supporting
              each other.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gray-50 rounded-2xl py-10 px-6 shadow-sm hover:shadow-md transition">
            <div className="mx-auto mb-6">
              <div className="bg-red-100 rounded-2xl w-20 h-20 mx-auto flex items-center justify-center">
                <Image
                  src="https://cdn-icons-png.flaticon.com/128/8577/8577716.png"
                  alt="college"
                  width={50}
                  height={50}
                  className="w-10 h-10"
                />
              </div>
            </div>

            <h3 className="text-xl font-semibold text-[#1b1c1e]">
              College Exploration
            </h3>

            <p className="text-gray-600 text-sm mt-3 leading-relaxed">
              Explore institutions offering admission through CUET. Learn about
              courses, fee structures, cutoff trends, and make informed academic
              decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
