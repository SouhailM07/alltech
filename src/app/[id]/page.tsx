import { Tag } from "@/components/molecules/ProductCard/ProductCard";
import Navbar from "@/components/organisms/Navbar/Navbar";
import NewsLetter from "@/components/organisms/NewsLetter/NewsLetter";
import Testimonials from "@/components/organisms/Testimonials/Testimonials";
import {
  hotDeals,
  arrivals,
  blackFriday,
  discounts,
} from "@/data/products.data";
import Image from "next/image";

export default function ProductCard({ params }) {
  const { id } = params;
  let productName = id.split("%20").join(" ");
  let products = [...hotDeals, ...arrivals, ...blackFriday, ...discounts];
  let productData = products.find((e) => e.title == productName);
  return (
    <>
      <Navbar />
      <main className="px-[2rem]">
        <section className=" py-[2rem] min-h-screen  mx-auto  place-items-center grid grid-cols-2">
          <article className="h-full w-full p-[2rem]">
            <Tag type={productData?.sellType || "hot"} />
            <Image
              src={productData?.cover || ""}
              alt="Gamepad"
              className="w-full aspect-square object-cover rounded-2xl "
            />
          </article>
          {/* Right - Text */}
          <section className="text-white text-sm  space-y-[2rem] w-full  h-full p-[2rem]">
            <div className="inline-block! py-1 capitalize border-gray-400 px-[1rem]  border-b bg-neutral-800 rounded-full">
              {productData?.category}
            </div>
            <div className="space-y-2">
              <h1 className="text-[2rem] capitalize">{productData?.title}</h1>
              <h2 className="text-[1.2rem] font-bold space-x-3">
                {productData?.discounted ? (
                  <>
                    <span className="text-neutral-400 line-through text-sm">
                      {" "}
                      ${productData?.price}
                    </span>
                    <span>${productData?.discounted}</span>
                  </>
                ) : (
                  <span> ${productData?.price}</span>
                )}
              </h2>
            </div>
            <ul className="space-y-3 text-xs text-gray-300">
              {productData?.description.split(".").map((e, i) => (
                <li key={i}>{e}.</li>
              ))}
            </ul>

            {/* Button */}
            <button className="w-full py-3 bg-gradient-to-b from-neutral-700 via-neutral-600 to-neutral-500 border-b border-gray-300 rounded-full shadow-md font-semibold">
              Buy Now — ${productData?.price}
            </button>
          </section>
        </section>
        <Testimonials />
        <NewsLetter />
      </main>
    </>
  );
}
