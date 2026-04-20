import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import RestaurantCard from "../components/RestaurantCard";
import Popular from "../components/Popular";

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <Hero />
        <Categories />

        {/* Featured Section */}
        <div className="px-4 mt-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              Featured Restaurants
            </h2>
            <Link
              to="/restaurants"
              className="text-sm text-blue-500 font-medium"
            >
              See all ›
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            <RestaurantCard
              name="Burger Palace"
              tags="American, Burgers"
              rating={4.7}
              time="25 min"
              minOrder="$10 min"
              freeDelivery={true}
              image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&fit=crop"
            />
            <RestaurantCard
              name="Pizza Heaven"
              tags="Italian, Pizza"
              rating={4.5}
              time="30 min"
              minOrder="$15 min"
              freeDelivery={false}
              image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&fit=crop"
            />
            <RestaurantCard
              name="Sushi Master"
              tags="Japanese, Sushi"
              rating={4.8}
              time="35 min"
              minOrder="$20 min"
              freeDelivery={true}
              image="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&fit=crop"
            />
            <RestaurantCard
              name="Green Salad"
              tags="Healthy, Salads"
              rating={4.3}
              time="20 min"
              minOrder="$12 min"
              freeDelivery={false}
              image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&fit=crop"
            />
          </div>
        </div>

        {/* Popular Section */}
        <div className="px-4 mt-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              Popular Near You
            </h2>
            <Link
              to="/restaurants"
              className="text-sm text-blue-500 font-medium"
            >
              See all ›
            </Link>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-4">
            <Popular
              name="Burger Palace"
              tags="American, Burgers"
              rating={4.7}
              time="25 min"
              minOrder="$10 min"
              freeDelivery={true}
              image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&fit=crop"
            />
            <Popular
              name="Pizza Heaven"
              tags="Italian, Pizza"
              rating={4.5}
              time="30 min"
              minOrder="$15 min"
              freeDelivery={false}
              image="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&fit=crop"
            />
            <Popular
              name="Sushi Master"
              tags="Japanese, Sushi"
              rating={4.8}
              time="35 min"
              minOrder="$20 min"
              freeDelivery={true}
              image="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&fit=crop"
            />
            <Popular
              name="Green Salad"
              tags="Healthy, Salads"
              rating={4.3}
              time="20 min"
              minOrder="$12 min"
              freeDelivery={false}
              image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&fit=crop"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
