
const products = [
  {
    id: 1,
    name: "Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
  },
  {
    id: 3,
    name: "Camera",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
  },
  {
    id: 4,
    name: "Shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
  },
  {
    id: 5,
    name: "Sunglasses",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
  },
];

const InfiniteProductCarousel = () => {
  return (
    <div className="w-full overflow-hidden py-6">
      <div className="flex w-max animate-scroll-left gap-6 hover:[animation-play-state:paused]">
        {[...products, ...products].map((product, index) => (
          <div
            key={index}
            className="w-52 shrink-0 overflow-hidden rounded-2xl bg-white shadow-md"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover"
            />
            <h3 className="p-3 text-center font-semibold">
              {product.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteProductCarousel;
