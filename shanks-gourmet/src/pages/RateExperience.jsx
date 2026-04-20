import { useState } from "react";
import { Star, Plus, X } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function StarRating({ count, onChange }) {
  const [hovered, setHovered] = useState(0);

  return (
    <div className="flex gap-2 mt-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
            star <= (hovered || count) ? "bg-yellow-100" : "bg-gray-100"
          }`}
        >
          <Star
            size={22}
            className={
              star <= (hovered || count)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }
          />
        </button>
      ))}
    </div>
  );
}

export default function RateExperience() {
  const [foodRating, setFoodRating] = useState(4);
  const [deliveryRating, setDeliveryRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [photos, setPhotos] = useState([]);
  const navigate = useNavigate();

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPhotos([...photos, ...urls]);
  };

  const removePhoto = (index) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    // Handle submit logic here
    navigate("/");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Rate Your Experience
        </h1>

        {/* Main Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-6">
          {/* Restaurant Info */}
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&fit=crop"
              alt="Burger Palace"
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <p className="font-bold text-gray-800">Burger Palace</p>
              <p className="text-xs text-gray-400 mt-1">
                Order #12345 • Delivered on June 15, 2023
              </p>
            </div>
          </div>

          {/* Rate the Food */}
          <div className="mb-6">
            <p className="font-semibold text-gray-800">Rate the food</p>
            <StarRating count={foodRating} onChange={setFoodRating} />
          </div>

          {/* Rate the Delivery */}
          <div className="mb-6">
            <p className="font-semibold text-gray-800">Rate the delivery</p>
            <StarRating count={deliveryRating} onChange={setDeliveryRating} />
          </div>

          {/* Feedback */}
          <div className="mb-6">
            <p className="font-semibold text-gray-800 mb-2">
              Share your feedback
            </p>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us what you liked or didn't like about your order..."
              className="w-full h-28 bg-gray-50 border border-gray-100 rounded-xl p-3 text-sm text-gray-600 outline-none resize-none focus:border-blue-300 placeholder:text-gray-300"
            />
          </div>

          {/* Add Photos */}
          <div>
            <p className="font-semibold text-gray-800 mb-3">
              Add photos{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </p>

            <div className="flex gap-3 flex-wrap">
              {/* Uploaded Photos */}
              {photos.map((photo, index) => (
                <div key={index} className="relative w-20 h-20">
                  <img
                    src={photo}
                    alt="upload"
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <button
                    onClick={() => removePhoto(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}

              {/* Upload Button */}
              <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center cursor-pointer hover:border-blue-400 transition-colors">
                <Plus size={22} className="text-gray-400" />
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 rounded-2xl transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleSubmit}
            className="flex-2 w-2/3 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-2xl transition-colors"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}
