import Image from "next/image";

export default function Testimonial() {
  const items = [
    {
      name: "Alisha Micheal",
      role: "Graphic Designer",
      img: "https://plus.unsplash.com/premium_photo-1661583680930-0463ce702aa1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGNvcnBvcmF0ZSUyMGVtcGxveWVlc3xlbnwwfHwwfHx8MA%3D%3D", // ⬅ upload & replace
      text: `“You made it so simple. My new site is so much faster and easier to work with than my old site.”`,
    },
    {
      name: "Curtis Rhodes",
      role: "Digital Marketer",
      img: "https://plus.unsplash.com/premium_photo-1661758881581-cb47df1c3ce9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGNvcnBvcmF0ZSUyMGVtcGxveWVlc3xlbnwwfHwwfHx8MA%3D%3D", // ⬅ upload & replace
      text: `“Simply the best. Better than all the rest. I'd recommend this product to beginners and advanced users.”`,
    },
    {
      name: "Lucas Mann",
      role: "student",
      img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3R1ZGVudHxlbnwwfHwwfHx8MA%3D%3D", // ⬅ upload & replace
      text: `“Must have book for all, who want to be Product Designer or Interaction Designer.”`,
    },
  ];

  return (
    <section className="w-full py-20 bg-white">
      <h2 className="text-center text-3xl font-semibold text-gray-900">
        What <span className="text-blue-600">people say</span> about us
      </h2>

      <p className="text-center text-gray-500 mt-3 max-w-xl mx-auto text-lg leading-relaxed">
        With lots of unique blocks, you can easily build a page without coding.
        Build your next landing page.
      </p>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {items.map((t, i) => (
          <div
            key={i}
            className="bg-gray-50 rounded-2xl p-10 shadow-sm text-center"
          >
            {/* Avatar */}
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden shadow-sm relative">
              <Image src={t.img} alt="user" fill className="object-cover" />
            </div>

            {/* Name */}
            <h3 className="mt-5 text-2xl text-blue-600 font-[Caveat] font-bold">
              {t.name}
            </h3>

            <p className="text-gray-500 text-sm -mt-1">{t.role}</p>

            {/* Stars */}
            <div className="flex justify-center text-yellow-400 text-lg mt-2">
              ★★★★★
            </div>

            {/* Text */}
            <p className="mt-5 text-gray-600 text-sm italic leading-relaxed">
              {t.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
