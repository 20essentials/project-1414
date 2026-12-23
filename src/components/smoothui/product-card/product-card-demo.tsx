"use client";

import ProductCard, {
  type ProductCardProps,
} from "@/components/smoothui/product-card";
import { productCardItems } from "@/components/smoothui/product-card/default-data";

export interface ProductCardDemoProps {
  products?: ProductCardProps[];
}

export function ProductCardDemo({
  products = productCardItems,
}: ProductCardDemoProps) {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-4 p-6">
      {products.map((product) => (
        <ProductCard key={product.title} {...product} />
      ))}
    </div>
  );
}
