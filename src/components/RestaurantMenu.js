import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const menu = useRestaurantMenu(resId);

  if (menu === null) {
    return <Shimmer />;
  }

  const { name, cuisines, costForTwoMessage } = menu.cards[2].card.card.info;
  const { itemCards } =
    menu.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card;

  return (
    <div className="p-4 m-4">
      <h1 className="font-black text-[24px]">{name}</h1>
      <p>
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      <h2 className="font-black text-[24px] mt-2">Menu</h2>
      <ul className="list-disc mx-8">
        {itemCards.map((menuItem) => (
          <li key={menuItem.card.info.id}>
            {menuItem.card.info.name} - Rs. {menuItem.card.info.price / 100}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
