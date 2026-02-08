import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
              MODERNE.
            </Link>
            <p className="text-sm leading-6 text-gray-600 max-w-sm">
              Timeless essentials for the modern wardrobe. Designed with purpose, crafted with care.
            </p>
            <div className="flex space-x-6">
              {/* Social icons placeholder */}
              <div className="h-6 w-6 bg-gray-200 rounded-full" />
              <div className="h-6 w-6 bg-gray-200 rounded-full" />
              <div className="h-6 w-6 bg-gray-200 rounded-full" />
            </div>
          </div>
          
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Shop</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">New Arrivals</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Best Sellers</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Accessories</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Sale</a></li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Support</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Shipping</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Returns</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Size Guide</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Contact Us</a></li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">About</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Sustainability</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Press</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Careers</a></li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-gray-900">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Privacy</a></li>
                  <li><a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900">Terms</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-gray-500">&copy; 2025 Moderne Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
