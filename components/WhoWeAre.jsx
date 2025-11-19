import Image from "next/image";

export default function WhoWeAre() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Images */}
        <div className="flex items-center gap-4">
          <div className="flex gap-4">
            <Image
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=60"
              width={180}
              height={250}
              alt="students"
              className="rounded-3xl w-44 h-60 object-cover shadow"
            />

            {/* Middle Image shifted upward + bigger */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1714397546752-a34ec8d22142?w=600&auto=format&fit=crop&q=60"
              width={200}
              height={280}
              alt="group"
              className="rounded-3xl w-48 h-72 object-cover shadow translate-y-[-20px]"
            />

            <Image
              src="https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=600&auto=format&fit=crop&q=60"
              width={180}
              height={250}
              alt="girl"
              className="rounded-3xl w-44 h-60 object-cover shadow"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center space-y-5">
          <h2 className="text-4xl font-extrabold">
            <span className="text-blue-600">Who</span> we are?
          </h2>

          <p className="text-lg font-semibold text-gray-700">
            Feeling lost on your path to college? Whatnxt is here!
          </p>

          <p className="text-gray-600 leading-relaxed">
            Welcome to whatnxt, the best place to get help passing the Common
            University Entrance Exam (CUET) and starting your academic career.
            <br />
            <br />
            We make CUET prep a breeze, connect you with a supportive community,
            and unlock a world of educational resources.
          </p>

          <a href="#" className="text-blue-600 font-medium hover:text-blue-700">
            Start your CUET preparation journey today!
          </a>
        </div>
      </div>
    </section>
  );
}
