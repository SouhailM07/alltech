import Image from "next/image";
import { IoIosStar } from "react-icons/io";
import avt1 from "/public/HLilb7Suc7wiZ7lhjekvgpPzBo.png";
import avt2 from "/public/WOsOThRM97wd3vsObpKIdYip6E.jpg";
import avt3 from "/public/K6cUNifhQFa6qEX3kqNwfqMkiY.jpg";
import avt4 from "/public/a6V9t9YFzI29cz5gMQRbfWgjVS4.jpg";
import avt5 from "/public/6IwDEvyEz7aIpbO3RHe6eiLaqKw.jpg";
import avt6 from "/public/7jUT9jzB9CAIAUgaLss8Hersw.jpg";

const testimonials = [
  {
    name: "Gabriel",
    image: avt1,
    rating: 5,
    title: "Totally Worth It!",
    text: "The website was easy to navigate, the checkout process smooth, and delivery was faster than expected. The product quality exceeded my expectations. Highly recommend!",
  },
  {
    name: "Anya",
    image: avt2,
    rating: 5,
    title: "Didn’t Regret it.",
    text: "Navigating the site was straightforward, the transaction concluded seamlessly, and the shipment arrived sooner than anticipated. Strongly endorsed!",
  },
  {
    name: "Luke",
    image: avt3,
    rating: 5,
    title: "Loving It!",
    text: "Navigation through the site was intuitive, and the shipment arrived quicker than anticipated. The product standard surpassed my forecasts. Strongly endorse!",
  },
  {
    name: "Esther",
    image: avt4,
    rating: 5,
    title: "My Go To Everytime.",
    text: "Navigating the site was a breeze, transactions seamless, and the delivery outpaced our projection. Highly endorse!",
  },
  {
    name: "Ava",
    image: avt5,
    rating: 5,
    title: "Swift Delivery, OMG!",
    text: "The purchase completion was seamless, delivery faster than anticipated, and the quality surpassed my expectations. Can’t recommend it enough!",
  },
  {
    name: "Kim",
    image: avt6,
    rating: 5,
    title: "I Get Everything From Here",
    text: "The transaction was seamless, delivery arrived quicker than anticipated, and the product performance surpassed my anticipation. Strongly endorse!",
  },
];

export default function Testimonials() {
  return (
    <section className=" py-16 ">
      <h2 className="bg-gradient-to-r from-white via-neutral-300 bg-clip-text text-3xl md:text-4xl font-bold text-transparent text-center  mb-12">
        Customer Reviews
      </h2>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <li
            key={i}
            className="bg-neutral-800 rounded-xl p-4 sm:p-6 text-gray-300 shadow hover:shadow-lg transition"
          >
            {/* Top section: avatar + name + stars */}
            <div className="flex  items-center justify-between mb-[2rem]">
              <div className="flex items-center gap-4">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={58}
                  height={58}
                  className="rounded-full object-cover object-center aspect-square"
                />
                <span className="text-[1.2rem] sm:text-[1.4rem] font-semibold text-white">
                  {t.name}
                </span>
              </div>

              <div className="flex text-white gap-1 sm:text-lg">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <IoIosStar key={idx} />
                ))}
              </div>
            </div>

            {/* Review content */}
            <h3 className="sm:text-lg font-semibold text-white mb-2">
              {t.title}
            </h3>
            <p className="text-sm leading-relaxed">{t.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
