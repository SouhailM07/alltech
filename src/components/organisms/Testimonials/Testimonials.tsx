import Image from "next/image";
import { IoIosStar } from "react-icons/io";
import avt1 from "/public/6IwDEvyEz7aIpbO3RHe6eiLaqKw.jpg";

const testimonials = [
  {
    name: "Gabriel",
    image: "/avatars/gabriel.jpg", // place images in public/avatars
    rating: 5,
    title: "Totally Worth It!",
    text: "The website was easy to navigate, the checkout process smooth, and delivery was faster than expected. The product quality exceeded my expectations. Highly recommend!",
  },
  {
    name: "Anya",
    image: "/avatars/anya.jpg",
    rating: 5,
    title: "Didn’t Regret it.",
    text: "Navigating the site was straightforward, the transaction concluded seamlessly, and the shipment arrived sooner than anticipated. Strongly endorsed!",
  },
  {
    name: "Luke",
    image: "/avatars/luke.jpg",
    rating: 5,
    title: "Loving It!",
    text: "Navigation through the site was intuitive, and the shipment arrived quicker than anticipated. The product standard surpassed my forecasts. Strongly endorse!",
  },
  {
    name: "Esther",
    image: "/avatars/esther.jpg",
    rating: 5,
    title: "My Go To Everytime.",
    text: "Navigating the site was a breeze, transactions seamless, and the delivery outpaced our projection. Highly endorse!",
  },
  {
    name: "Ava",
    image: "/avatars/ava.jpg",
    rating: 5,
    title: "Swift Delivery, OMG!",
    text: "The purchase completion was seamless, delivery faster than anticipated, and the quality surpassed my expectations. Can’t recommend it enough!",
  },
  {
    name: "Kim",
    image: "/avatars/kim.jpg",
    rating: 5,
    title: "I Get Everything From Here",
    text: "The transaction was seamless, delivery arrived quicker than anticipated, and the product performance surpassed my anticipation. Strongly endorse!",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-neutral-900 py-16 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-200 mb-12">
        Customer Reviews
      </h2>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <li
            key={i}
            className="bg-neutral-800 rounded-xl p-6 text-gray-300 shadow hover:shadow-lg transition"
          >
            {/* Top section: avatar + name + stars */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Image
                  src={avt1}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="rounded-full aspect-square"
                />
                <span className="font-semibold text-white">{t.name}</span>
              </div>

              <div className="flex text-white gap-1 text-lg">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <IoIosStar key={idx} />
                ))}
              </div>
            </div>

            {/* Review content */}
            <h3 className="text-lg font-semibold text-white mb-2">{t.title}</h3>
            <p className="text-sm leading-relaxed">{t.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
