import { CDN_URL } from "../utils/constants"

const RestaurantCard = (props) => {
    const { resData } = props;

    const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } = resData?.info;
    return (
        <div className="restaurant-card">
            <div className="restaurant-image">
                <img src={CDN_URL + cloudinaryImageId } alt="restaurant-image" />
            </div>
            <div className="res-card-body">
                <h3>{name}</h3>
                <h4>{cuisines.join(", ")}</h4>
                <h4>{avgRating}</h4>
                <h4>{costForTwo}</h4>
            </div>
        </div>
    )
}

export default RestaurantCard;