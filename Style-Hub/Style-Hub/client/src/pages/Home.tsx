import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { data: products, isLoading } = useProducts();

  // Mock featured product logic
  const featuredProducts = products ? products.slice(0, 4) : [];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        {/* Unsplash image: Fashion model in minimalist setting */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
            alt="New Collection"
            className="h-full w-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative h-full flex items-center justify-center text-center">
          <div className="max-w-3xl px-4 space-y-6">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block text-white/90 text-sm font-medium tracking-[0.2em] uppercase"
            >
              Spring / Summer 2025
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight"
            >
              Essential <br/> Elegance
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <Link href="/products">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 h-14 px-8 text-base">
                  Shop Collection
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">
          <div className="relative group overflow-hidden cursor-pointer h-full">
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
              alt="Women"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Link href="/products?category=Women">
                <Button variant="outline" className="bg-white/90 border-none hover:bg-white text-lg px-8 py-6 h-auto">
                  Women
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="grid grid-rows-2 gap-4 h-full">
            <div className="relative group overflow-hidden cursor-pointer">
              <img 
                src="https://pixabay.com/get/gd6af481d80ee4cb86554ff665f303fcff260a62d42a8599c7b091f1953f7a4c2f8c2834cf29d3a63efe6234c021f49f9f7139afa56327876524223ed4fb32eca_1280.jpg"
                alt="Men"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Link href="/products?category=Men">
                  <Button variant="outline" className="bg-white/90 border-none hover:bg-white text-lg px-8 py-6 h-auto">
                    Men
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative group overflow-hidden cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1524041255072-7da0525d6b34?q=80&w=1000&auto=format&fit=crop"
                alt="Accessories"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Link href="/products?category=Accessories">
                  <Button variant="outline" className="bg-white/90 border-none hover:bg-white text-lg px-8 py-6 h-auto">
                    Accessories
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-serif">New Arrivals</h2>
            <p className="mt-2 text-muted-foreground">The latest pieces to elevate your wardrobe.</p>
          </div>
          <Link href="/products">
            <span className="hidden sm:flex items-center text-sm font-medium hover:underline cursor-pointer">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </span>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-sm" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-muted py-24">
        <div className="px-4 text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-serif mb-4">Join the List</h2>
          <p className="text-muted-foreground mb-8">
            Sign up for early access to new collections and exclusive offers.
          </p>
          <form className="flex gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 bg-background border rounded-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <Button type="submit" size="lg">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
