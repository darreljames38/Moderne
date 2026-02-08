import { useCart } from "@/hooks/use-cart";
import { formatCurrency } from "@/lib/utils";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={toggleCart}>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-1">
          <SheetTitle className="flex items-center text-xl font-serif">
            Shopping Cart <span className="ml-2 text-sm font-sans text-muted-foreground font-normal">({items.length} items)</span>
          </SheetTitle>
        </SheetHeader>
        
        <Separator className="my-4 mr-6" />

        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center space-y-4 pr-6 pb-20">
            <div className="rounded-full bg-muted p-6">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium">Your cart is empty</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Looks like you haven't added anything yet.
              </p>
            </div>
            <Button onClick={toggleCart} variant="outline" className="mt-4">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 pr-6">
              <ul className="divide-y divide-border">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li 
                      key={`${item.id}-${item.selectedSize}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex py-6"
                    >
                      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="ml-4 flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium text-foreground">
                            <h3>
                              <a href={`/products/${item.id}`}>{item.name}</a>
                            </h3>
                            <p className="ml-4">{formatCurrency(item.price * item.quantity)}</p>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground uppercase">{item.selectedSize} | {item.category}</p>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm">
                          <div className="flex items-center border rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                              className="p-1 hover:bg-muted rounded-l-md transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 font-medium min-w-[1.5rem] text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                              className="p-1 hover:bg-muted rounded-r-md transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.selectedSize)}
                            className="font-medium text-muted-foreground hover:text-destructive transition-colors text-xs uppercase tracking-wide"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </ScrollArea>

            <div className="border-t pr-6 pt-6 pb-6 bg-background space-y-4">
              <div className="flex justify-between text-base font-medium text-foreground">
                <p>Subtotal</p>
                <p>{formatCurrency(total())}</p>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <Button className="w-full h-12 text-base" size="lg">
                Checkout
              </Button>
              <div className="mt-6 flex justify-center text-center text-sm text-muted-foreground">
                <p>
                  or{" "}
                  <button
                    type="button"
                    className="font-medium text-primary hover:text-primary/80 hover:underline"
                    onClick={toggleCart}
                  >
                    Continue Shopping
                    <span aria-hidden="true"> &rarr;</span>
                  </button>
                </p>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
