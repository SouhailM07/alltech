import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import "./styles.css";
import { GiFlamer } from "react-icons/gi";

export interface ProductCardProps {
  title: string;
  cover: StaticImageData;
  price: number;
  discounted?: number;
  sellType: "hot" | "discounted" | "new" | "black friday";
  category: string;
  description: string;
  imgs?: string[];
}

export default function ProductCard(props: ProductCardProps) {
  return (
    <Link
      href={`/${props.title}`}
      className="w-full overflow-hidden inline-block! "
    >
      <div className=" w-full overflow-hidden group rounded-3xl ">
        <Tag type={props.sellType} />
        <Image
          src={props.cover}
          alt="product cover "
          // h-[20rem]
          className=" w-full aspect-square object-cover group-hover:scale-105 duration-200 "
        />
      </div>
      <div className="flexBetween mt-3 mb-2">
        <h1 className="text-[1.2rem] font-medium capitalize">{props.title}</h1>
        <div className="font-medium text-[1.3rem]">
          {props.discounted ? (
            <div className="flex gap-4 items-center">
              <span className="text-[1rem] text-gray-500 line-through">
                ${props.price}
              </span>{" "}
              <span>${props.discounted}</span>{" "}
            </div>
          ) : (
            <span>${props.price}</span>
          )}
        </div>
      </div>
      <p className="text-neutral-400 font-medium capitalize">
        {props.category}
      </p>
    </Link>
  );
}

export const Tag = ({
  type,
  className,
}: {
  type: ProductCardProps["sellType"];
  className?: string;
}) => {
  const renderItem = () => {
    switch (type) {
      case "black friday":
        return <>Black Friday Arrival</>;
        return;
      case "discounted":
        return <> Discount✨</>;
      case "hot":
        return (
          <span className="flex items-center gap-2">
            <span>Hot Deals</span>
            <GiFlamer className="text-orange-400" />
          </span>
        );
      case "new":
        return <>New Arrival</>;
    }
  };
  return (
    <div
      data-framer-name="Tag"
      className={` group-hover:scale-105 duration-200 product-tag z-[2] absolute px-3 py-2 font-medium text-sm m-[1rem] ${className}`}
    >
      <div
        className="product-tag-inner"
        data-framer-component-type="RichTextContainer"
      >
        <p
          className="framer-text framer-styles-preset-m4bz46"
          data-styles-preset="DxF_QY53B"
        >
          {renderItem()}
        </p>
      </div>
    </div>
  );
};
