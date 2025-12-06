"use client";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Home() {
  const {addToCart} = useCart();
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛒 Product Store</h1>

      {/* Filter */}
      <select
        className="border p-2 mb-4"
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Sportswear</option>
        <option>Accessories</option>
      </select>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >
            <h2 className="font-semibold">{product.name}</h2>
            <p className="text-gray-600">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}