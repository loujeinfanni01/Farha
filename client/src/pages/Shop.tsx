import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Search, ShoppingCart } from "lucide-react";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  stock: number;
  image: string | null;
  categoryId: number;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });

  const { data: productsData, isLoading } = trpc.products.list.useQuery();
  const { data: categoriesData } = trpc.categories.list.useQuery();

  useEffect(() => {
    if (productsData) {
      setProducts(productsData);
      setFilteredProducts(productsData);
    }
  }, [productsData]);

  useEffect(() => {
    let filtered = products;

    if (selectedCategory) {
      filtered = filtered.filter(p => p.categoryId === selectedCategory);
    }

    filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    setFilteredProducts(filtered);
  }, [selectedCategory, priceRange, products]);

  const formatPrice = (price: number) => {
    return (price / 100).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="container flex items-center justify-between py-6">
          <Link href="/">
            <h1 className="text-xl font-semibold text-foreground cursor-pointer">Strass & Accessoires</h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-foreground hover:text-muted-foreground transition font-medium">
              Shop
            </Link>
            <a href="#" className="text-foreground hover:text-muted-foreground transition">
              Jewelry
            </a>
            <a href="#" className="text-foreground hover:text-muted-foreground transition">
              Bags
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-muted px-4 py-2">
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

      <div className="container py-12">
        <h1 className="text-4xl md:text-5xl font-light text-foreground mb-12">Shop</h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Sidebar Filters */}
          <div className="md:col-span-1">
            <div className="space-y-8">
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Filter</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`block text-sm transition ${
                      selectedCategory === null
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    All Products
                  </button>
                  {categoriesData?.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`block text-sm transition ${
                        selectedCategory === category.id
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Price</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-muted-foreground">Min: €{formatPrice(priceRange.min)}</label>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Max: €{formatPrice(priceRange.max)}</label>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-4">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-muted h-80 animate-pulse" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <Link key={product.id} href={`/product/${product.slug}`}>
                    <div className="group cursor-pointer">
                      <div className="bg-gradient-to-br from-muted to-border h-80 mb-4 overflow-hidden relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-background/0 flex items-end justify-center pb-4">
                          <div className="text-center">
                            <h4 className="font-light text-background text-lg">{product.name}</h4>
                            <p className="text-background text-sm">€{formatPrice(product.price)}</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
