import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } =
    resData?.info;
  const { loggedInUser } = useContext(UserContext);

  return (
    <div className="w-[250px] m-4 p-4 rounded-lg bg-gray-100 hover:bg-gray-300">
      <div className="w-[215px]">
        <img
          className="rounded-lg"
          src={CDN_URL + cloudinaryImageId}
          alt="restaurant-image"
        />
      </div>
      <div className="mt-4">
        <h3 className="font-bold">{name}</h3>
        <h4>{cuisines.join(", ")}</h4>
        <h4>{avgRating} stars</h4>
        <h4>{costForTwo}</h4>
        <h4>{loggedInUser}</h4>
      </div>
    </div>
  );
};

// Higher order component
export const withVegLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-white text-green-500 m-2 p-2 rounded-lg border-2 border-green-500">
          Veg
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
