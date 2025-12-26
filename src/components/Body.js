import { useState } from "react";
import RestaurantCard from "./RestaurantCard";
import { reslist } from "../utils/mockData";

const Body = () => {

    const [filteredRestaurants, setFilteredRestaurants] = useState(reslist);

    return (
        <div className="body">
            <div className="res-filter">
                <button onClick={() => {
                    const topRatedRestaurants = filteredRestaurants.filter((resData)=>{
                        return resData.info.avgRating > 4.5;
                    });
                    setFilteredRestaurants(topRatedRestaurants);
                }}>Top Rated Restaurants</button>
            </div>
            <div className="restaurant-container">
                {filteredRestaurants.map((resData) => (
                    <RestaurantCard key={resData.info.id} resData={resData} />
                ))}
            </div>
        </div>
    )
}

export default Body;
