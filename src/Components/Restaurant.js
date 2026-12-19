import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRestaurants } from "../store/slices/restaurantSlice.js";
import RestaurantCard from "./RestaurantCard.js";
import Shimmer from "./Shimmer.js";

export default function Restaurant() {
  const dispatch = useDispatch();
  const { list: restData, loading, error } = useSelector(
    (state) => state.restaurants,
  );

  useEffect(() => {
    if (restData.length === 0 && !loading && !error) {
      dispatch(fetchRestaurants());
    }
  }, [restData.length, loading, error, dispatch]);

  if (loading || (restData.length === 0 && !error)) {
    return <Shimmer></Shimmer>;
  }

  if (error) {
    return (
      <div className="max-w-[80%] container mx-auto mt-20 text-red-600 text-lg font-medium">
        Failed to load restaurants: {error}
      </div>
    );
  }

  return (
    <div className="max-w-[80%] container mx-auto  mt-20">
      <div className="text-2xl font-semibold text-[#02060CEB] mb-8">
        Restaurants with online food delivery
      </div>
      <div className="flex flex-wrap gap-8">
        {restData?.map((restInfo) => (
          <RestaurantCard
            key={restInfo.info.id}
            restInfo={restInfo}
          ></RestaurantCard>
        ))}
      </div>
    </div>
  );
}

// https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=55473&catalog_qa=undefined&submitAction=ENTER
// https://www.swiggy.com/city/kanpur/chinese-wok-metro-station-spm-hospital-rest686194
// https://www.swiggy.com/city/kanpur/new-chappan-bhog-vikas-nagar-rest278476
