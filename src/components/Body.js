import { useState, useEffect, useContext } from "react";
import RestaurantCard, { withVegLabel } from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { reslist } from "../utils/mockData";
import { RESTAURANT_URL } from "../utils/constants";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const onlineStatus = useOnlineStatus();
  const VegRestaurantCard = withVegLabel(RestaurantCard);

  const { loggedInUser, setUserName } = useContext(UserContext);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(RESTAURANT_URL);
    const json = await data.json();
    const restaurants =
      json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setRestaurants(restaurants);
    setFilteredRestaurants(restaurants);
  };

  if (onlineStatus === false) {
    return (
      <h1>
        Looks like you are offline. Please check your internet connection.
      </h1>
    );
  }

  return (
    <div className="body">
      <div className="flex m-4">
        <div>
          <input
            type="text"
            className="border border-2 border-r-2"
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
            }}
          />
          <button
            className="mx-8 px-4 bg-green-200 rounded-lg"
            onClick={() => {
              const filteredRes = restaurants.filter((res) =>
                res?.info?.name
                  .toLowerCase()
                  .includes(searchValue.toLowerCase())
              );
              setFilteredRestaurants(filteredRes);
            }}
          >
            Search
          </button>
        </div>
        <div className="mx-16 px-4 bg-green-200 rounded-lg">
          <button
            onClick={() => {
              const topRatedRestaurants = restaurants.filter((resData) => {
                return resData.info.avgRating > 4.5;
              });
              setFilteredRestaurants(topRatedRestaurants);
            }}
          >
            Top Rated Restaurants
          </button>
        </div>
        <input
          type="text"
          className="border border-2 border-r-2"
          value={loggedInUser}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
      </div>
      <div className="flex flex-wrap">
        {filteredRestaurants.length === 0 ? (
          <Shimmer />
        ) : (
          filteredRestaurants.map((resData) => (
            <Link to={"/restaurants/" + resData.info.id} key={resData.info.id}>
              {resData.info.veg ? (
                <VegRestaurantCard resData={resData} />
              ) : (
                <RestaurantCard resData={resData} />
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Body;
