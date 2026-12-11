
import InfiniteProductCarousel from "../InfiniteProduct/InfiniteProductCarousel";

const Banner = () => {
  return (
    <section className="min-h-screen bg-gray-50 px-6 py-16 md:mt-[-165px]">

      <div className="mx-auto max-w-6xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Discover Amazing Products
        </h1>

        <p className="mt-4 text-gray-500">
          Explore our latest collection.
        </p>
      </div>

      <div className="mt-12">
        <InfiniteProductCarousel />
      </div>

    </section>
  );
};

export default Banner;
