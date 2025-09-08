import Image, { StaticImageData } from "next/image";
import Link from "next/link";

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
    <Link href="#" className="w-[22rem] overflow-hidden inline-block! ">
      <div className=" w-full overflow-hidden rounded-3xl ">
        {/* add small badge for  sell type -> to title to*/}
        <Image
          src={props.cover}
          alt="product cover "
          className="hover:scale-105 h-[20rem] object-cover duration-200"
        />
      </div>
      <div className="flexBetween mt-3 mb-2">
        <h1 className="text-[1.2rem] font-medium capitalize">{props.title}</h1>
        <div className="font-medium text-[1.4rem]">
          {props.discounted ? (
            <div>
              <span>{props.price}</span> <span>{props.discounted}</span>{" "}
            </div>
          ) : (
            <span>${props.price}</span>
          )}
        </div>
      </div>
      <p className="text-neutral-400 font-medium">{props.category}</p>
    </Link>
  );
}
