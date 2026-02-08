import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductList() {
  const { data: products, isLoading, error } = useProducts();
  const [location] = useLocation();

  // Simple query param parsing for demo
  const params = new URLSearchParams(location.split('?')[1]);
  const categoryFilter = params.get('category');

  const filteredProducts = categoryFilter 
    ? products?.filter(p => p.category.toLowerCase().includes(categoryFilter.toLowerCase()))
    : products;

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif mb-4">Something went wrong</h2>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h1 className="text-4xl font-serif">{categoryFilter ? categoryFilter : "All Products"}</h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Discover our latest collection of thoughtfully designed essentials.
              Crafted with premium materials for enduring style.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="text-sm text-muted-foreground">
              {filteredProducts?.length || 0} Products
            </span>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <>
            {filteredProducts && filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 border rounded-lg border-dashed">
                <p className="text-muted-foreground">No products found in this category.</p>
                <Button className="mt-4" variant="outline" onClick={() => window.location.href = '/products'}>
                  Clear Filters
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
