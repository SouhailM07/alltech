export default function NewsLetter() {
  return (
    <section className=" text-center py-16 px-6">
      {/* Badge */}
      <div className="inline-block mb-6">
        <span className="bg-neutral-800 text-gray-200 text-sm font-medium px-4 py-1 rounded-full">
          Newsletter
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-5xl font-bold text-white mb-4 leading-snug">
        <span className="text-white">Stay </span>
        <span className="text-gray-200">Updated on Latest</span>
        <br />
        <span className="text-white">Product Releases</span>
      </h2>

      {/* Sub text */}
      <p className="text-gray-400 max-w-xl text-lg mx-auto mb-8 font-bold">
        Never miss a beat and stay update with <br /> new product arrivals and
        promotions
      </p>

      {/* Input + Button */}
      <form className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Email Address"
          className="flex-1 rounded-full px-6 py-3 bg-neutral-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
        <button
          type="submit"
          className="px-6 py-3 rounded-full bg-gray-700 text-white font-medium hover:bg-gray-600 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
