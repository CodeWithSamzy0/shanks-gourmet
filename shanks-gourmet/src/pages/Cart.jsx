import { useState } from "react";
import { Trash2, Minus, Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const initialItems = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    price: 8.99,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&fit=crop",
  },
  {
    id: 2,
    name: "French Fries",
    price: 3.99,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=100&fit=crop",
  },
  {
    id: 3,
    name: "Chocolate Milkshake",
    price: 4.99,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=100&fit=crop",
  },
];

const tipOptions = ["10%", "15%", "20%", "Other"];

export default function Cart() {
  const [items, setItems] = useState(initialItems);
  const [selectedTip, setSelectedTip] = useState("15%");
  const [instructions, setInstructions] = useState("");
  const navigate = useNavigate();

  // Increase quantity
  const increase = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Decrease quantity
  const decrease = (id) => {
    setItems(
      items.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  // Remove item
  const remove = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Calculations
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = 2.99;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h1>

        {/* Items Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          {/* Restaurant Name */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">
              Items from Burger Palace
            </h2>
            <button className="text-sm text-blue-500 font-medium">
              Add more items
            </button>
          </div>

          {/* Item List */}
          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-3">
                {/* Food Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />

                {/* Name & Price */}
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">
                    {item.name}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    ${item.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrease(item.id)}
                    className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-semibold w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increase(item.id)}
                    className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                {/* Item Total */}
                <p className="text-sm font-semibold text-gray-800 w-14 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                {/* Delete */}
                <button
                  onClick={() => remove(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Delivery Instructions */}
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Delivery Instructions
            </p>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Add any special instructions for delivery..."
              className="w-full text-sm text-gray-500 bg-gray-50 rounded-xl p-3 outline-none resize-none h-20 border border-gray-100"
            />
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-800 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Tip Selector */}
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Add a tip
            </p>
            <div className="grid grid-cols-4 gap-2">
              {tipOptions.map((tip) => (
                <button
                  key={tip}
                  onClick={() => setSelectedTip(tip)}
                  className={`py-2 rounded-xl text-sm font-medium transition-colors ${
                    selectedTip === tip
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Proceed to Checkout Button */}
        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-2xl transition-colors"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
