import BlackFriday from "@/components/organisms/BlackFriday/BlackFriday";
import Footer from "@/components/organisms/Footer/Footer";
import Hero from "@/components/organisms/Hero/Hero";
import Navbar from "@/components/organisms/Navbar/Navbar";
import NewsLetter from "@/components/organisms/NewsLetter/NewsLetter";
import ProductsSection, {
  ProductsSectionsProps,
} from "@/components/organisms/ProductsSection/ProductsSection";
import Testimonials from "@/components/organisms/Testimonials/Testimonials";
import { GiFlamer } from "react-icons/gi";
import { BsStars } from "react-icons/bs";
import {
  arrivals,
  blackFriday,
  discounts,
  hotDeals,
} from "@/data/products.data";

export default function MainPage() {
  let productSections: ProductsSectionsProps[] = [
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>Hot Deals</h1>
          <GiFlamer className="text-orange-400" />
        </div>
      ),
      products: hotDeals,
      seeMoreLink: "#",
    },
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>Discounts</h1>
          <BsStars className="text-white" />
        </div>
      ),
      products: discounts,
      seeMoreLink: "#",
    },
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>New Arrival</h1>
        </div>
      ),
      products: arrivals,
      seeMoreLink: "#",
    },
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>Black Friday</h1>
        </div>
      ),
      products: blackFriday,
      seeMoreLink: "#",
    },
  ];
  return (
    <>
      {/* <Navbar /> */}
      {/* <Hero /> */}
      {/* <BlackFriday /> */}
      {/* <div className="px-[2rem] space-y-[2rem] mt-[4rem]">
        <ul className="space-y-[4rem]">
          {productSections.map((e, i) => (
            <ProductsSection key={i} {...e} />
          ))}
        </ul> */}
      {/* <Testimonials /> */}
      {/* <NewsLetter /> */}
      {/* </div> */}
    </>
  );
}
