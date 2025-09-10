export default function NewsLetter() {
  return (
    <section className=" text-center pb-16  md:px-6 ">
      {/* Badge */}
      <div className="inline-block mb-6 py-2 border-gray-400 px-[1rem] border bg-neutral-800 rounded-full">
        <span className=" text-gray-200 text-sm font-medium px-4 py-1 rounded-full">
          Newsletter
        </span>
      </div>

      {/* Heading */}
      <h2 className="bg-gradient-to-r from-white via-neutral-300 to-neutral-800 bg-clip-text text-transparent text-2xl md:text-5xl font-bold  mb-4 leading-snug">
        Stay Updated on Latest
        <br />
        Product Releases
      </h2>

      <p className="text-gray-400 max-w-xl md:text-lg mx-auto mb-8 font-bold">
        Never miss a beat and stay update with <br className="max-md:hidden" />{" "}
        new product arrivals and promotions
      </p>

      {/* Input + Button */}
      <form className="max-md:text-sm flex flex-row items-center justify-center gap-2 md:gap-4  md:max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Email Address"
          className="flex-1 font-medium rounded-full px-6 py-3 w-full bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
        <button
          type="submit"
          className="px-4 md:px-6 py-3  rounded-full bg-neutral-600 text-white font-medium hover:bg-gray-600 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
