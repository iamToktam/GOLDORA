import ProductCard from "./ProductCard";

const columnStyles = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-3 lg:grid-cols-4",
};

const sizesByColumns = {
  3: "(max-width: 767px) 50vw, 33vw",
  4: "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw",
};

export default function ProductGrid({ products, columns = 4, priority = false }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 ${
        columnStyles[columns] || columnStyles[4]
      }`}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          priority={priority && index < 4}
          sizes={sizesByColumns[columns] || sizesByColumns[4]}
        />
      ))}
    </div>
  );
}
