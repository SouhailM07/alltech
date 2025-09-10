import Link from "next/link";
import { RiArrowRightSLine } from "react-icons/ri";

import ProductCard, {
  ProductCardProps,
} from "@/components/molecules/ProductCard/ProductCard";

export interface ProductsSectionsProps {
  title: React.ReactElement | string;
  seeMoreLink: string;
  products: ProductCardProps[];
}

export default function ProductsSection({
  title,
  seeMoreLink,
  products,
}: ProductsSectionsProps) {
  return (
    <section className="space-y-[2rem]">
      <article className="flex items-center gap-[2rem] max-md:justify-between">
        {title}
        <Link
          href={seeMoreLink}
          className="text-gray-300 flex text-[1.1rem] items-center gap-2"
        >
          <span className="  font-medium">See all</span>{" "}
          <RiArrowRightSLine className="text-[2rem]" />
        </Link>
      </article>
      <ul className="grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 place-items-center gap-[2.4rem]">
        {products.map((card, index) => (
          <ProductCard {...card} key={index} />
        ))}
      </ul>
    </section>
  );
}
