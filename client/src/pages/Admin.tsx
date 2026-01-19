import { useState } from "react";
import { Link } from "wouter";
import { Plus, Edit, Trash2, Menu } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState<"products" | "categories">("products");
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    categoryId: "",
  });

  const handleAddProduct = () => {
    if (formData.name && formData.price && formData.stock) {
      const newProduct: Product = {
        id: Date.now(),
        name: formData.name,
        price: Number(formData.price),
        stock: Number(formData.stock),
        categoryId: Number(formData.categoryId),
      };
      setProducts([...products, newProduct]);
      setFormData({ name: "", price: "", stock: "", categoryId: "" });
      setShowForm(false);
    }
  };

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "block" : "hidden"} md:block w-64 bg-card border-r border-border`}>
        <div className="p-6">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer mb-8">
              <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center">
                <span className="text-background font-bold text-lg">✨</span>
              </div>
              <h1 className="text-xl font-semibold">Admin</h1>
            </div>
          </Link>

          <nav className="space-y-2">
            <button
              onClick={() => {
                setActiveTab("products");
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded transition ${
                activeTab === "products"
                  ? "bg-foreground text-background"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Produits
            </button>
            <button
              onClick={() => {
                setActiveTab("categories");
                setSidebarOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded transition ${
                activeTab === "categories"
                  ? "bg-foreground text-background"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Catégories
            </button>
            <Link href="/" className="w-full text-left px-4 py-2 rounded text-foreground hover:bg-muted transition block">
              Retour au site
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="border-b border-border bg-card sticky top-0 z-40">
          <div className="flex items-center justify-between p-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-foreground hover:text-muted-foreground"
            >
              <Menu size={24} />
            </button>
            <h2 className="text-2xl font-bold text-foreground">
              {activeTab === "products" ? "Gestion des Produits" : "Gestion des Catégories"}
            </h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 btn-primary"
            >
              <Plus size={20} />
              <span className="hidden md:inline">Ajouter</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {activeTab === "products" && (
            <div>
              {/* Add Product Form */}
              {showForm && (
                <div className="bg-card border border-border rounded-lg p-6 mb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Ajouter un produit</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Nom</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                        placeholder="Nom du produit"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Prix (€)</label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                          placeholder="0.00"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Stock</label>
                        <input
                          type="number"
                          value={formData.stock}
                          onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                          className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Catégorie</label>
                        <select
                          value={formData.categoryId}
                          onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                          className="w-full px-4 py-2 border border-border rounded bg-background text-foreground"
                        >
                          <option value="">Sélectionner</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={handleAddProduct} className="btn-primary">
                        Ajouter
                      </button>
                      <button onClick={() => setShowForm(false)} className="btn-secondary">
                        Annuler
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Products Table */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nom</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Prix</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Stock</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                          Aucun produit
                        </td>
                      </tr>
                    ) : (
                      products.map((product) => (
                        <tr key={product.id} className="border-b border-border hover:bg-muted transition">
                          <td className="px-6 py-4 text-foreground">{product.name}</td>
                          <td className="px-6 py-4 text-foreground">€{product.price.toFixed(2)}</td>
                          <td className="px-6 py-4 text-foreground">{product.stock}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <button className="p-2 hover:bg-muted rounded transition text-foreground">
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="p-2 hover:bg-red-100 rounded transition text-red-600"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div>
              <p className="text-muted-foreground">Gestion des catégories - À venir</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
