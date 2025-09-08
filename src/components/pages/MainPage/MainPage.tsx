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
import gamePadCover from "/public/6ZEeWmqH9cS37oJjcqtJy1wio.jpg";
import product2 from "/public/xbiHeFVsvZXuJkr6gD9G8l4BVlQ.jpg";
import product3 from "/public/aEuYQFP9V2vEAqGAemUiUo69Uc.jpg";
import { ProductCardProps } from "@/components/molecules/ProductCard/ProductCard";
import { BsStars } from "react-icons/bs";

export default function MainPage() {
  let productSections: ProductsSectionsProps[] = [
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>Hot Deals</h1>
          <GiFlamer className="text-orange-400" />
        </div>
      ),
      products: cards,
      seeMoreLink: "#",
    },
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>Discounts</h1>
          <BsStars className="text-white" />
        </div>
      ),
      products: cards,
      seeMoreLink: "#",
    },
    {
      title: (
        <div className="text-[1.6rem] font-medium flex items-center gap-2">
          <h1>New Arrival</h1>
        </div>
      ),
      products: cards,
      seeMoreLink: "#",
    },
  ];
  return (
    <div className="text-white">
      <Navbar />
      <Hero />
      <BlackFriday />
      <div className="px-[2rem] space-y-[2rem] mt-[4rem]">
        <ul className="space-y-[4rem]">
          {productSections.map((e, i) => (
            <ProductsSection key={i} {...e} />
          ))}
        </ul>
        <Testimonials />
        <NewsLetter />
      </div>
      <Footer />
    </div>
  );
}

let cards: ProductCardProps[] = [
  {
    title: "game pad",
    cover: product2,
    price: 1000,
    sellType: "hot",
    category: "Accessories",
    description: "Description 1",
  },
  {
    title: "game pad",
    cover: gamePadCover,
    price: 1000,
    sellType: "hot",
    category: "Accessories",
    description: "Description 1",
  },
  {
    title: "game pad",
    cover: product3,
    price: 1000,
    sellType: "hot",
    category: "Accessories",
    description: "Description 1",
  },
];
