import { useState } from "react";
import { Check, Home } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const steps = ["Delivery", "Payment", "Review"];

const orderItems = [
  { name: "Classic Cheeseburger", quantity: 2, price: 17.98 },
  { name: "French Fries", quantity: 1, price: 3.99 },
  { name: "Chocolate Milkshake", quantity: 1, price: 4.99 },
];

export default function Checkout() {
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("wallet");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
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
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h1>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => {
            const stepNum = index;
            const isCompleted = currentStep > stepNum;
            const isActive = currentStep === stepNum;

            return (
              <div key={step} className="flex items-center flex-1">
                {/* Circle */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                      isCompleted
                        ? "bg-blue-500 text-white"
                        : isActive
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {isCompleted ? <Check size={16} /> : stepNum + 1}
                  </div>
                  <span
                    className={`text-xs mt-1 font-medium ${
                      isActive || isCompleted
                        ? "text-blue-500"
                        : "text-gray-400"
                    }`}
                  >
                    {step}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 mb-4 ${
                      currentStep > stepNum ? "bg-blue-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Payment Method Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h2 className="font-bold text-gray-800 mb-4">Payment Method</h2>

          <div className="space-y-3">
            {/* Wallet */}
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="wallet"
                  checked={paymentMethod === "wallet"}
                  onChange={() => setPaymentMethod("wallet")}
                  className="accent-blue-500 w-4 h-4"
                />
                <span className="text-sm font-medium text-gray-700">
                  Wallet Balance
                </span>
              </div>
              <span className="text-sm font-bold text-green-500">$45.20</span>
            </label>

            {/* Credit/Debit Card */}
            <div>
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="accent-blue-500 w-4 h-4"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Credit/Debit Card
                  </span>
                </div>
                {/* Card brand placeholders */}
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-gray-200 rounded" />
                  <div className="w-8 h-5 bg-gray-200 rounded" />
                  <div className="w-8 h-5 bg-gray-200 rounded" />
                </div>
              </label>

              {/* Card Form — only shows when card is selected */}
              {paymentMethod === "card" && (
                <div className="mt-3 grid grid-cols-2 gap-3 pl-7">
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.number}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, number: e.target.value })
                    }
                    className="col-span-2 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400"
                  />
                  <input
                    type="text"
                    placeholder="Name on Card"
                    value={cardDetails.name}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, name: e.target.value })
                    }
                    className="col-span-2 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400"
                  />
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, expiry: e.target.value })
                    }
                    className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={cardDetails.cvv}
                    onChange={(e) =>
                      setCardDetails({ ...cardDetails, cvv: e.target.value })
                    }
                    className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              )}
            </div>

            {/* Paystack */}
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="paystack"
                  checked={paymentMethod === "paystack"}
                  onChange={() => setPaymentMethod("paystack")}
                  className="accent-blue-500 w-4 h-4"
                />
                <span className="text-sm font-medium text-gray-700">
                  Paystack
                </span>
              </div>
              <div className="w-16 h-5 bg-gray-200 rounded" />
            </label>

            {/* Flutterwave */}
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="flutterwave"
                  checked={paymentMethod === "flutterwave"}
                  onChange={() => setPaymentMethod("flutterwave")}
                  className="accent-blue-500 w-4 h-4"
                />
                <span className="text-sm font-medium text-gray-700">
                  Flutterwave
                </span>
              </div>
              <div className="w-16 h-5 bg-gray-200 rounded" />
            </label>
          </div>
        </div>

        {/* Delivery Address Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-800">Delivery Address</h2>
            <button className="text-sm text-blue-500 font-medium">
              Change
            </button>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
              <Home size={16} className="text-gray-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-700">Home</p>
              <p className="text-xs text-gray-400 mt-0.5">
                123 Main Street, Apt 4B, New York, NY 10001
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-gray-800">Order Summary</h2>
              <p className=" font-bold text-xs  mt-0.5">
                Burger Palace <br />
              </p>
              <h1 className=" text-sm text-gray-400">
                {" "}
                {orderItems.length} items{" "}
              </h1>
            </div>
            <button className="text-sm text-blue-500 font-medium">Edit</button>
          </div>

          {/* Items */}
          <div className="space-y-1 mb-3">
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

          {/* Divider */}
          <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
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
            <div className="flex justify-between text-gray-500">
              <span>Tip</span>
              <span>${tip.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-800 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Tip Total */}

        {/* Continue Button */}
        <button
          onClick={() => setCurrentStep(2)}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
