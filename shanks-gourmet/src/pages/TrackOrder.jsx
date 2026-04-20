import { CheckCircle, Circle, Phone, MessageSquare } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const statusSteps = [
  {
    id: 1,
    title: "Order Accepted",
    time: "6:05 PM",
    description: "Your order has been accepted by Burger Palace",
    done: true,
  },
  {
    id: 2,
    title: "Preparing Your Order",
    time: "6:10 PM",
    description: "The restaurant is preparing your food",
    done: true,
  },
  {
    id: 3,
    title: "Order Out for Delivery",
    time: "6:25 PM",
    description: "Your order is on the way with Michael",
    done: false,
    active: true,
  },
  {
    id: 4,
    title: "Delivered",
    time: "Estimated: 6:45 PM",
    description: "",
    done: false,
  },
];

const orderItems = [
  { name: "Classic Cheeseburger", quantity: 2, price: 17.98 },
  { name: "French Fries", quantity: 1, price: 3.99 },
  { name: "Chocolate Milkshake", quantity: 1, price: 4.99 },
];

export default function TrackOrder() {
  const navigate = useNavigate();

  const subtotal = 26.96;
  const deliveryFee = 2.99;
  const tax = 2.7;
  const tip = 4.0;
  const total = subtotal + deliveryFee + tax + tip;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Page Title */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Track Order #12345
          </h1>
          <span className="text-sm text-gray-400">
            Estimated delivery: 6:45 PM
          </span>
        </div>

        {/* Order Status Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-gray-800">Order Status</h2>
            <span className="text-sm font-semibold text-blue-500">
              On the way
            </span>
          </div>

          {/* Timeline */}
          <div className="space-y-0">
            {statusSteps.map((step, index) => (
              <div key={step.id} className="flex gap-3">
                {/* Icon & Line */}
                <div className="flex flex-col items-center">
                  <div className="mt-1">
                    {step.done ? (
                      <CheckCircle
                        size={22}
                        className="text-green-500 fill-green-500 stroke-white"
                      />
                    ) : step.active ? (
                      <div className="w-5 h-5 rounded-full border-4 border-blue-500 bg-white" />
                    ) : (
                      <Circle size={22} className="text-gray-300" />
                    )}
                  </div>
                  {/* Vertical line */}
                  {index < statusSteps.length - 1 && (
                    <div
                      className={`w-0.5 h-10 mt-1 ${step.done ? "bg-green-400" : "bg-gray-200"}`}
                    />
                  )}
                </div>

                {/* Text */}
                <div className="pb-4">
                  <p
                    className={`text-sm font-semibold ${step.done || step.active ? "text-gray-800" : "text-gray-400"}`}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{step.time}</p>
                  {step.description && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Route Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-800 mb-3">Delivery Route</h2>

          {/* Map Placeholder */}
          <div className="w-full h-44 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 text-sm mb-3">
            Interactive Map View
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">Estimated arrival in</p>
              <p className="text-base font-bold text-gray-800">20 minutes</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Distance</p>
              <p className="text-base font-bold text-gray-800">2.4 miles</p>
            </div>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-800 mb-3">Order Details</h2>

          <div className="space-y-2 mb-3">
            {orderItems.map((item) => (
              <div
                key={item.name}
                className="flex justify-between text-sm text-gray-500"
              >
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span>${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Tip</span>
              <span>${tip.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-800 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Delivery Partner Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-800 mb-3">Delivery Partner</h2>

          <div className="flex items-center gap-3 mb-4">
            {/* Avatar */}
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop"
              alt="Michael Johnson"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-gray-800">Michael Johnson</p>
              <p className="text-xs text-gray-400">Rider ID: RD5678</p>
              <div className="flex items-center gap-1 mt-1">
                {[1, 2, 3, 4].map((s) => (
                  <span key={s} className="text-yellow-400 text-sm">
                    ★
                  </span>
                ))}
                <span className="text-yellow-300 text-sm">★</span>
                <span className="text-xs text-gray-400 ml-1">
                  4.9 (120 deliveries)
                </span>
              </div>
            </div>
          </div>

          {/* Call & Message Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl text-sm font-semibold transition-colors">
              <Phone size={16} /> Call
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl text-sm font-semibold transition-colors">
              <MessageSquare size={16} /> Message
            </button>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <p className="text-xs text-gray-400 mb-1">Delivery to:</p>
          <p className="text-sm font-bold text-gray-800">
            123 Main Street, Apt 4B
          </p>
          <p className="text-sm text-gray-500">New York, NY 10001</p>
          <p className="text-xs text-gray-400 mt-1">
            Leave at door. Please knock.
          </p>
        </div>
      </div>
    </div>
  );
}
