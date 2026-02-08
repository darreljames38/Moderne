import { Link } from "wouter";
import type { Product } from "@shared/schema";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link href={`/products/${product.id}`}>
        <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 rounded-sm">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          
          {/* Quick Add Overlay - Optional aesthetic touch */}
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden md:block">
            <div className="w-full bg-white/90 backdrop-blur text-center py-3 text-sm font-medium text-black uppercase tracking-wide">
              Quick View
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-gray-900 group-hover:underline decoration-1 underline-offset-4">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">{product.category}</p>
          </div>
          <p className="text-sm font-medium text-gray-900">
            {formatCurrency(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
