import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";
import UserContext from "../utils/UserContext";

// class based component
class About extends Component {
  constructor(props) {
    super(props);
    console.log("About constructor");
  }

  componentDidMount() {
    console.log("About componentDidMount");
  }

  render() {
    console.log("About render");
    return (
      <div className="m-4 p-4">
        <h1 className="font-black text-[24px]">About</h1>
        <UserContext.Consumer>
          {({ loggedInUser }) => <h2 className="font-bold">{loggedInUser}</h2>}
        </UserContext.Consumer>
        <h2>This is Namaste React series</h2>
        {/* <User name="John Doe (function)" location="Canada (function)" /> */}
        <UserClass name="First" location="Canada (class)" />
        <UserClass name="Second" location="US (class)" />
      </div>
    );
  }
}

// functional component
// const About = () => {
//   return (
//     <div>
//       <h1>About</h1>
//       <h2>This is Namaste React series</h2>
//       <User name="John Doe (function)" location="Canada (function)" />
//       <UserClass name="John Doe (class)" location="Canada (class)" />
//     </div>
//   );
// };

export default About;
