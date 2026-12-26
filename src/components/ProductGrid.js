import ProductCard from "./ProductCard";

const columnStyles = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-3 lg:grid-cols-4",
};

export default function ProductGrid({ products, columns = 4, priority = false }) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-4 gap-y-10 min-[420px]:grid-cols-2 sm:gap-x-6 sm:gap-y-12 ${
        columnStyles[columns] || columnStyles[4]
      }`}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          priority={priority && index < 4}
        />
      ))}
    </div>
  );
}
