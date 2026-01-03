import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
  const { resData } = props;

  const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } =
    resData?.info;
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
      </div>
    </div>
  );
};

export default RestaurantCard;
