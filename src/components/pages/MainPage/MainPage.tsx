import BlackFriday from "@/components/organisms/BlackFriday/BlackFriday";
import Footer from "@/components/organisms/Footer/Footer";
import Hero from "@/components/organisms/Hero/Hero";
import Navbar from "@/components/organisms/Navbar/Navbar";
import NewsLetter from "@/components/organisms/NewsLetter/NewsLetter";
import Testimonials from "@/components/organisms/Testimonials/Testimonials";

export default function MainPage() {
  return (
    <>
      <div className="text-white bg-my-main min-h-screen">
        <Navbar />
        <Hero />
        <BlackFriday />
        <Testimonials />
        <NewsLetter />
      </div>
      <Footer />
    </>
  );
}
