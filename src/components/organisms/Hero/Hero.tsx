"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

//
import Image from "next/image";
import img1 from "/public/0UN1VByQhGCrUTOqrztcjeuoU.jpg";
import img2 from "/public/QyXIOhvNecIrpFhleif5OsLk7Zw.jpg";
import img3 from "/public/zEUXSTEIA359qKqH5DIF5S2SEc.jpg";

export default function Hero() {
  return (
    <section className="[height:calc(100vh_-_3.4rem)] flex  items-end justify-center overflow-hidden">
      <HeroCarousel />
      <article className="absolute font-medium flex w-full  p-[4rem]">
        {/* transparent bottom */}
        <div className=" w-full h-[14rem] absolute inset-0 self-end bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        {/*  */}
        <div className="w-[30rem] space-y-[1.6rem]">
          <h1 className="text-[2.8rem] leading-[3rem]">
            All tech products. <br /> One place.
          </h1>
          <h2 className="text-[1.2rem] text-[#919191]">
            Shop all gadget related to making your work life easy. 70% cash back
            guarantee!
          </h2>
        </div>
      </article>
    </section>
  );
}

const HeroCarousel = () => {
  let slides = [img1, img2, img3];
  return (
    <Carousel
      className="self-center"
      plugins={[
        Autoplay({
          delay: 3000,
        }),
      ]}
      opts={{
        align: "start",
        loop: true,
      }}
    >
      <CarouselContent>
        {slides.map((e, i) => (
          <CarouselItem key={i}>
            <Image alt="Img" src={e} className=" object-cover " />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
