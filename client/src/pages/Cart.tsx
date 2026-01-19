import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Trash2, Search } from "lucide-react";

interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  productName: string;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedItems = localStorage.getItem("cartItems");
    if (savedItems) {
      setCartItems(JSON.parse(savedItems));
    }
  }, []);

  const formatPrice = (price: number) => {
    return (price / 100).toFixed(2);
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      const updated = cartItems.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      );
      setCartItems(updated);
      localStorage.setItem("cartItems", JSON.stringify(updated));
    }
  };

  const removeItem = (itemId: number) => {
    const updated = cartItems.filter(item => item.id !== itemId);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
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
              <span className="text-sm">{cartItems.length}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-12">
        <h1 className="text-4xl md:text-5xl font-light text-foreground mb-12">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Link href="/shop" className="inline-block px-6 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="md:col-span-2">
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="border border-border p-6 flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-light text-foreground mb-2">{item.productName}</h3>
                      <p className="text-muted-foreground text-sm">€{formatPrice(item.price)}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 border border-border text-foreground hover:bg-muted transition"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 border border-border text-foreground hover:bg-muted transition"
                        >
                          +
                        </button>
                      </div>

                      <p className="w-24 text-right font-light">€{formatPrice(item.price * item.quantity)}</p>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="md:col-span-1">
              <div className="border border-border p-6 sticky top-24">
                <h2 className="text-2xl font-light text-foreground mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Subtotal</span>
                    <span>€{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between font-light text-foreground">
                    <span>Total</span>
                    <span>€{formatPrice(total)}</span>
                  </div>
                </div>

                <button className="w-full px-6 py-3 bg-foreground text-background hover:shadow-lg transition mb-4">
                  Checkout
                </button>

                <Link href="/shop" className="block text-center text-muted-foreground hover:text-foreground transition text-sm">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
