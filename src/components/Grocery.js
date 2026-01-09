import { useContext } from "react";
import UserContext from "../utils/UserContext";

const Grocery = () => {
  const { loggedInUser } = useContext(UserContext);

  return (
    <div className="m-4 p-4">
      <h1 className="font-black text-[24px]">
        This is a grocery tab. This will be having all the grocery related
        components and nested components.
      </h1>
      <h2 className="font-bold">{loggedInUser}</h2>
    </div>
  );
};

export default Grocery;
