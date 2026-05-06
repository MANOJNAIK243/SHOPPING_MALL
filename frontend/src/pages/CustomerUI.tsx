import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  shopName: string;
  image: string;
}

export default function CustomerUI() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Mock Data
    setProducts([
      { id: 1, name: "Wireless Headphones", price: 99.99, shopName: "Tech Haven", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
      { id: 2, name: "Classic Sneakers", price: 79.99, shopName: "Fashion Nova", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
      { id: 3, name: "Smart Watch", price: 199.99, shopName: "Tech Haven", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80" },
      { id: 4, name: "Leather Jacket", price: 249.99, shopName: "Fashion Nova", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80" },
    ]);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Explore Products</h1>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md shadow hover:bg-primary/90 transition-colors flex items-center space-x-2">
          <span>Cart</span>
          <span className="bg-primary-foreground text-primary text-xs font-bold px-2 py-0.5 rounded-full">3</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow group">
            <div className="h-48 overflow-hidden bg-muted">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{product.shopName}</p>
              <h3 className="text-lg font-semibold text-foreground line-clamp-1">{product.name}</h3>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xl font-bold text-foreground">${product.price.toFixed(2)}</span>
                <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
