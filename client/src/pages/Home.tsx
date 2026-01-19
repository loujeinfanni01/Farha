import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Search, ShoppingCart } from "lucide-react";

interface Category {
  id: number;
  name: string;
  slug: string;
  image: string | null;
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const { data: categoriesData, isLoading } = trpc.categories.list.useQuery();

  useEffect(() => {
    if (categoriesData) {
      setCategories(categoriesData);
    }
  }, [categoriesData]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="container flex items-center justify-between py-6">
          <Link href="/">
            <h1 className="text-xl font-semibold text-foreground cursor-pointer">Strass & Accessoires</h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/category/jewelry" className="text-foreground hover:text-muted-foreground transition">
              Jewelry
            </Link>
            <Link href="/category/bags" className="text-foreground hover:text-muted-foreground transition">
              Bags
            </Link>
            <Link href="/category/strass" className="text-foreground hover:text-muted-foreground transition">
              Strass
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-muted px-4 py-2 rounded-none">
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent text-foreground placeholder-muted-foreground outline-none text-sm"
              />
              <Search size={16} className="text-muted-foreground" />
            </div>
            <Link href="/cart" className="flex items-center gap-1 text-foreground hover:text-muted-foreground transition">
              <span className="text-sm">Cart</span>
              <span className="text-sm">1</span>
            </Link>
          </div>
        </div>
      </header>

     {/* Hero Section with Image */}
      <section className="relative h-[500px] md:h-[600px] bg-[#e8dfd5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#e8dfd5] via-transparent to-transparent z-10" />
        
        {/* Luxury jewelry model image - right side */}
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-3/5 bg-gradient-to-l from-white to-transparent">
          <div className="absolute inset-0 flex items-center justify-end pr-8 md:pr-16">
            <div className="w-full h-full bg-cover bg-center" 
                 style={{backgroundImage: "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=80')"}} />
          </div>
        </div>
        
        <div className="relative z-20 h-full flex items-center">
          <div className="container">
            <div className="max-w-lg">
              <h2 className="text-5xl md:text-7xl font-serif font-light text-foreground mb-8 leading-tight">
                Luxury<br/>Accessories
              </h2>
              <Link href="/shop" className="inline-block px-8 py-3 border border-foreground text-foreground text-sm hover:bg-foreground hover:text-background transition-all duration-300">
                Discover now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {isLoading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="relative h-64 md:h-80 bg-muted animate-pulse" />
              ))
            ) : (
              categories.slice(0, 3).map((category, idx) => (
                <Link key={category.id} href={`/category/${category.slug}`}>
                  <div className="relative h-64 md:h-80 bg-gradient-to-br from-muted to-border overflow-hidden group cursor-pointer">
                    {/* Background Image Placeholder */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-background/20" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 flex items-end justify-center pb-8">
                      <h3 className="text-3xl md:text-4xl font-light text-background text-center">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-4">About</h4>
              <p className="text-muted-foreground text-sm">
                Strass & Accessoires - Your destination for luxury jewelry and accessories.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/category/jewelry">Jewelry</Link></li>
                <li><Link href="/category/bags">Bags</Link></li>
                <li><Link href="/category/strass">Strass</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#contact">Contact</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#shipping">Shipping</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#privacy">Privacy</a></li>
                <li><a href="#terms">Terms</a></li>
                <li><a href="#cookies">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
            <p>&copy; 2024 Strass & Accessoires. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
