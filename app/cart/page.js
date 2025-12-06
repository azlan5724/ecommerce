"use client";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const [checkout, setCheckout] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛍️ Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between border-b py-2"
              >
                {item.name} - ${item.price}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-semibold">Total: ${total}</p>
          <button
            onClick={() => setCheckout(true)}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
          >
            Checkout
          </button>
          <button
            onClick={clearCart}
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        </>
      )}

      {/* Checkout Form */}
      {checkout && (
        <form className="mt-6 space-y-4 border p-4 rounded">
          <h2 className="text-xl font-bold">Checkout</h2>
          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 w-full"
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full"
            required
          />
          <input
            type="text"
            placeholder="Address"
            className="border p-2 w-full"
            required
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Place Order
          </button>
        </form>
      )}
    </div>
  );
}