import { useState } from "react";
import { Star, Clock, Minus, Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import MenuItem from "../components/MenuItem";
import { useNavigate } from "react-router-dom";

const menuSections = [
  {
    title: "Popular Items",
    items: [
      {
        name: "Classic Cheeseburger",
        desc: "Beef patty with cheddar cheese, lettuce, tomato, and special sauce",
        price: "8.99",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      },
      {
        name: "Double Bacon Burger",
        desc: "Two beef patties with bacon, cheese, and BBQ sauce",
        price: "12.99",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      },
    ],
  },
  {
    title: "Burgers",
    items: [
      {
        name: "Veggie Burger",
        desc: "Plant-based patty with avocado, lettuce, and vegan mayo",
        price: "9.99",
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360",
      },
      {
        name: "Spicy Chicken Burger",
        desc: "Crispy chicken with jalapeños, pepper jack cheese, and spicy sauce",
        price: "10.99",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
      },
    ],
  },
  {
    title: "Sides",
    items: [
      {
        name: "French Fries",
        desc: "Crispy golden fries with sea salt",
        price: "3.99",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
      },
      {
        name: "Onion Rings",
        desc: "Beer-battered onion rings with dipping sauce",
        price: "4.99",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d",
      },
    ],
  },
];

const initialOrder = [
  { id: 1, name: "Classic Cheeseburger", price: 8.99, quantity: 2 },
  { id: 2, name: "French Fries", price: 3.99, quantity: 1 },
];

export default function RestaurantDetails() {
  const [activeTab, setActiveTab] = useState("Popular Items");
  const [orderItems, setOrderItems] = useState(initialOrder);
  const navigate = useNavigate();

  const increase = (id) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decrease = (id) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = 2.99;
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto">
        {/* Hero Image */}
        <div className="h-56">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&fit=crop"
            alt="Restaurant"
            className="w-full h-full object-cover rounded-b-2xl"
          />
        </div>

        <div className="px-4 mt-4">
          {/* Info Card — overlaps hero */}
          <div className="bg-white rounded-2xl shadow-md p-4 -mt-16 relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-bold text-lg text-gray-800">
                  Burger Palace
                </h2>
                {/* Rating Row */}
                <div className="flex items-center gap-2 mt-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-semibold text-gray-700">
                    4.7
                  </span>
                  <span className="text-xs text-green-500 font-medium">
                    (324)
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-400">
                    American, Burgers
                  </span>
                  <span className="text-gray-300">•</span>
                  <Clock size={12} className="text-gray-400" />
                  <span className="text-xs text-gray-400">25 min</span>
                </div>
              </div>
              <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium">
                Info
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              The best burgers in town with fresh ingredients and homemade
              sauces.
            </p>
          </div>

          {/* Tab Bar */}
          <div className="bg-white rounded-xl p-3 mt-4 flex gap-6 text-sm shadow-sm overflow-x-auto scrollbar-hide">
            {["Popular Items", "Burgers", "Sides"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-semibold whitespace-nowrap pb-1 transition-colors ${
                  activeTab === tab
                    ? "text-blue-500 border-b-2 border-blue-500"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Menu Sections */}
          {menuSections.map((section) => (
            <div key={section.title}>
              <h3 className="mt-6 mb-3 font-bold text-gray-800">
                {section.title}
              </h3>
              <div className="space-y-3">
                {section.items.map((item) => (
                  <MenuItem
                    key={item.name}
                    name={item.name}
                    desc={item.desc}
                    price={item.price}
                    image={item.image}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Your Order Card */}
          <div className="bg-white rounded-2xl p-4 mt-6 mb-6 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Your Order</h3>

            <div className="space-y-3">
              {orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decrease(item.id)}
                      className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increase(item.id)}
                      className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <hr className="my-3" />

            <div className="space-y-1 text-sm text-gray-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-800 pt-1">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/cart")}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl mt-4 font-semibold transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
