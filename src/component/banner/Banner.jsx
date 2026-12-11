
import InfiniteProductCarousel from "../InfiniteProduct/InfiniteProductCarousel";

const Banner = () => {
  return (
    <section className="bg-gray-50 px-6 py-8 my-7">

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
