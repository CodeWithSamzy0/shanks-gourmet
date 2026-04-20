import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import { Filter } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { ArrowDownNarrowWide } from "lucide-react";

export default function RestaurantList() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 mt-6">
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Restaurants in New York
          </h1>
          <p className="text-gray-400 text-sm">246 restaurants available</p>
        </div>

        {/* Filters */}
        <div className="mt-4 flex gap-3 flex-wrap bg-white p-3 rounded-xl shadow-sm">
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2">
            <Filter size={16} />
            Filters
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2">
            Cuisine <ChevronDown size={16} />
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2">
            Price Range <ChevronDown size={16} />
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2">
            Rating <ChevronDown size={16} />
          </button>
          <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm flex items-center gap-2">
            Delivery Time <ChevronDown size={16} />
          </button>
        </div>

        {/* Sort */}
        <div className="flex justify-end mt-4">
          <button className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm flex items-center gap-2">
            <ArrowDownNarrowWide size={16} />
            Sort: Recommended <ChevronDown size={16} />
          </button>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6">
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
        </div>
      </div>
    </div>
  );
}
