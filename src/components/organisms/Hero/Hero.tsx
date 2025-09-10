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
    <section className="md:[height:calc(100vh_-_3.4rem)] flex  items-end justify-center overflow-hidden">
      <HeroCarousel />
      <article className="absolute max-lg:justify-center font-medium flex w-full  max-md:h-full md:p-[4rem] p-[1rem] ">
        {/* transparent bottom */}
        <div className=" w-full h-[14rem] absolute inset-0 self-end bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        {/*  */}
        <div className="w-[30rem]  max-md:text-center  max-md:self-end space-y-[1.6rem]">
          <h1 className="text-[2.8rem] max-md:text-[1.8rem] leading-[3rem]">
            All tech products. <br /> One place.
          </h1>
          <h2 className="md:text-[1.2rem] text-[#919191]">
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
      className="self-center max-md:self-start"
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
            <Image alt="Img" src={e} className="max-md:h-full object-cover " />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
