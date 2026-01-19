import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Search, ChevronLeft } from "lucide-react";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  image: string | null;
  images: string | null;
  categoryId: number;
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  const { data: productData, isLoading } = trpc.products.getBySlug.useQuery(slug || "");

  useEffect(() => {
    if (productData) {
      setProduct(productData);
    }
  }, [productData]);

  const formatPrice = (price: number) => {
    return (price / 100).toFixed(2);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-muted h-96 animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-muted w-3/4 animate-pulse" />
              <div className="h-6 bg-muted w-1/2 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12">
          <p className="text-muted-foreground">Product not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background z-50">
        <div className="container flex items-center justify-between py-6">
          <Link href="/">
            <h1 className="text-xl font-semibold text-foreground cursor-pointer">Strass & Accessoires</h1>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-foreground hover:text-muted-foreground transition">
              Shop
            </Link>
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
        {/* Breadcrumb */}
        <Link href="/shop" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition mb-8">
          <ChevronLeft size={16} />
          <span>Back to shop</span>
        </Link>

        {/* Product Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-gradient-to-br from-muted to-border h-96 md:h-full flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <p>Product Image</p>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl md:text-5xl font-light text-foreground mb-6">{product.name}</h1>

            {/* Price */}
            <div className="mb-8">
              <p className="text-3xl font-light text-foreground">€{formatPrice(product.price)}</p>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-8">
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Stock Status */}
            <div className="mb-8">
              <p className={`text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-4">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border border-border text-foreground hover:bg-muted transition"
                >
                  −
                </button>
                <span className="text-lg font-light">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border border-border text-foreground hover:bg-muted transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              disabled={product.stock === 0}
              className="w-full px-6 py-3 bg-foreground text-background hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed mb-8"
            >
              Add to Cart
            </button>

            {/* Additional Info */}
            <div className="border-t border-border pt-8 space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">Shipping</h3>
                <p className="text-muted-foreground text-sm">Free shipping on orders over €50</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Returns</h3>
                <p className="text-muted-foreground text-sm">Free returns within 30 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
