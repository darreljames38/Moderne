import { useProduct } from "@/hooks/use-products";
import { useCart } from "@/hooks/use-cart";
import { formatCurrency, cn } from "@/lib/utils";
import { useRoute } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = parseInt(params?.id || "0");
  const { data: product, isLoading, error } = useProduct(id);
  const { addItem } = useCart();
  const { toast } = useToast();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif">Product not found</h2>
        <Button className="mt-4" onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        variant: "destructive",
      });
      return;
    }
    
    addItem(product, selectedSize);
    toast({
      title: "Added to cart",
      description: `${product.name} - ${selectedSize}`,
    });
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          
          {/* Image Gallery */}
          <div className="product-image-gallery space-y-4">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* Placeholder additional images since schema only has one */}
              <div className="aspect-[3/4] bg-gray-50 rounded-sm" />
              <div className="aspect-[3/4] bg-gray-50 rounded-sm" />
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-0 sm:mt-16 sm:px-0 lg:mt-0">
            <div className="sticky top-24">
              <h1 className="text-3xl font-serif tracking-tight text-foreground sm:text-4xl">
                {product.name}
              </h1>
              <div className="mt-3">
                <p className="text-2xl font-medium tracking-tight text-foreground">
                  {formatCurrency(product.price)}
                </p>
              </div>

              <div className="mt-6">
                <h3 className="sr-only">Description</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">Size</h3>
                  <a href="#" className="text-sm font-medium text-primary hover:underline">
                    Size guide
                  </a>
                </div>

                <div className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "flex items-center justify-center rounded-sm border py-3 text-sm font-medium uppercase sm:flex-1 cursor-pointer focus:outline-none transition-all duration-200",
                        selectedSize === size
                          ? "border-black bg-black text-white ring-1 ring-black"
                          : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 h-14 text-base"
                  onClick={handleAddToCart}
                >
                  Add to Bag
                </Button>
                <Button size="lg" variant="outline" className="h-14 w-14 p-0">
                  <span className="sr-only">Favorite</span>
                  <svg
                    className="h-6 w-6 text-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </Button>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Truck className="mr-3 h-5 w-5 text-foreground" />
                  <span>Free shipping on orders over $200</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <ShieldCheck className="mr-3 h-5 w-5 text-foreground" />
                  <span>2-year warranty on all products</span>
                </div>
              </div>
              
              <div className="mt-10 border-t pt-10">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="details">
                    <AccordionTrigger className="text-base font-medium">Details & Care</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      <ul className="list-disc pl-5 space-y-1">
                        <li>100% Organic Cotton</li>
                        <li>Machine wash cold, tumble dry low</li>
                        <li>Made in Portugal</li>
                        <li>Regular fit</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="shipping">
                    <AccordionTrigger className="text-base font-medium">Shipping & Returns</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      Standard shipping takes 3-5 business days. Returns are accepted within 30 days of purchase.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
